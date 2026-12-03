import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const AddanaccountHolderRequestSchema = Schema.Struct({
  claims: Schema.Struct({ email: Schema.String }).annotate({
    jsonSchemaExamples: [{ email: 'USER-EMAIL' }],
  }),
}).annotate({ jsonSchemaExamples: [{ claims: { email: 'USER-EMAIL' } }] })

export type AddanaccountHolderRequest = Schema.Schema.Type<typeof AddanaccountHolderRequestSchema>

export const ChangeInvoiceRequestSchema = Schema.Struct({
  observation: Schema.String,
  paymentLink: Schema.String,
  status: Schema.String,
}).annotate({
  jsonSchemaExamples: [
    { observation: 'string (optional)', paymentLink: 'string (URL) (optional)', status: 'string' },
  ],
})

export type ChangeInvoiceRequest = Schema.Schema.Type<typeof ChangeInvoiceRequestSchema>

export const ChangecreditlimitofanAccountRequestSchema = Schema.Struct({
  value: Schema.Number.check(Schema.isInt32()),
}).annotate({ jsonSchemaExamples: [{ value: 10000 }] })

export type ChangecreditlimitofanAccountRequest = Schema.Schema.Type<
  typeof ChangecreditlimitofanAccountRequestSchema
>

export const ChangetoleranceofanaccountRequestSchema = Schema.Struct({
  value: Schema.Number,
}).annotate({ jsonSchemaExamples: [{ value: 0.2 }] })

export type ChangetoleranceofanaccountRequest = Schema.Schema.Type<
  typeof ChangetoleranceofanaccountRequestSchema
>

export const ClaimsSchema = Schema.Struct({ email: Schema.String }).annotate({
  jsonSchemaExamples: [{ email: 'USER-EMAIL' }],
})

export type Claims = Schema.Schema.Type<typeof ClaimsSchema>

export const CloseanAccountRequestSchema = Schema.Struct({
  document: Schema.String,
  documentType: Schema.String,
  email: Schema.String,
}).annotate({
  jsonSchemaExamples: [
    { document: 'number', documentType: 'CPF ou CNPJ ou Other', email: 'email' },
  ],
})

export type CloseanAccountRequest = Schema.Schema.Type<typeof CloseanAccountRequestSchema>

export const CreateaPreAuthorizationRequestSchema = Schema.Struct({
  expirationDate: Schema.String,
  installments: Schema.String,
  settle: Schema.Boolean,
  value: Schema.String,
}).annotate({
  jsonSchemaExamples: [
    {
      expirationDate: 'date in ISO8601 (UTC) dateformat (optional default is 1(one) day)',
      installments: 'integer (optional default is 1)',
      settle: false,
      value: 'decimal (required)',
    },
  ],
})

export type CreateaPreAuthorizationRequest = Schema.Schema.Type<
  typeof CreateaPreAuthorizationRequestSchema
>

export const CreateaPreAuthorizationUsingidRequestSchema = Schema.Struct({
  expirationDate: Schema.String,
  installments: Schema.String,
  settle: Schema.Boolean,
  value: Schema.String,
}).annotate({
  jsonSchemaExamples: [
    {
      expirationDate: 'date in ISO8601 (UTC) dateformat (optional default is 1(one) day)',
      installments: 'integer (optional default is 1)',
      settle: false,
      value: 'decimal (required)',
    },
  ],
})

export type CreateaPreAuthorizationUsingidRequest = Schema.Schema.Type<
  typeof CreateaPreAuthorizationUsingidRequestSchema
>

export const CreateorUpdateSettlementRequestSchema = Schema.Struct({
  value: Schema.String,
}).annotate({ jsonSchemaExamples: [{ value: 'decimal (required)' }] })

export type CreateorUpdateSettlementRequest = Schema.Schema.Type<
  typeof CreateorUpdateSettlementRequestSchema
>

export const CreateorchangestoreconfigurationRequestSchema = Schema.Struct({
  automaticCheckingAccountCreationEnabled: Schema.Boolean,
  dailyInterestRate: Schema.String,
  defaultCreditValue: Schema.String,
  invoicePostponementLimit: Schema.String,
  maxPostponementDays: Schema.String,
  maxPreAuthorizationGrowthRate: Schema.String,
  myCreditsEnabled: Schema.Boolean,
  postponementEnabled: Schema.Boolean,
  taxRate: Schema.String,
  toleranceEnabled: Schema.Boolean,
}).annotate({
  jsonSchemaExamples: [
    {
      automaticCheckingAccountCreationEnabled: false,
      dailyInterestRate: 'number(percent 0.1=10%) (float)',
      defaultCreditValue: 'number (decimal)',
      invoicePostponementLimit: 'number (int)',
      maxPostponementDays: 'number (int',
      maxPreAuthorizationGrowthRate: 'number (percent 0.1=10%) (float)',
      myCreditsEnabled: false,
      postponementEnabled: false,
      taxRate: 'number(percent 0.1=10%) (float)',
      toleranceEnabled: false,
    },
  ],
})

export type CreateorchangestoreconfigurationRequest = Schema.Schema.Type<
  typeof CreateorchangestoreconfigurationRequestSchema
>

export const DatumSchema = Schema.Struct({
  checkingAccountId: Schema.String,
  createdAt: Schema.String,
  description: Schema.String,
  dueDate: Schema.String,
  id: Schema.String,
  observation: Schema.NullOr(Schema.String),
  originalDueDate: Schema.String,
  paymentLink: Schema.NullOr(Schema.String),
  status: Schema.String,
  updatedAt: Schema.String,
  value: Schema.Number,
}).annotate({
  jsonSchemaExamples: [
    {
      checkingAccountId: '14443385797_CPF',
      createdAt: '2017-06-19T01:53:54',
      description: 'Invoice from debit of 100M. Installment 1/1',
      dueDate: '2017-07-27T05:58:24',
      id: 'ce02c68b2b584d5ba15a63bc485d43f1',
      observation: '',
      originalDueDate: '2017-07-27T05:58:24',
      paymentLink: '',
      status: 'Paid',
      updatedAt: '2017-06-27T05:58:24',
      value: 100,
    },
  ],
})

export type Datum = Schema.Schema.Type<typeof DatumSchema>

export const Datum1Schema = Schema.Struct({
  checkingAccountId: Schema.String,
  createdAt: Schema.String,
  description: Schema.String,
  dueDate: Schema.String,
  id: Schema.String,
  observation: Schema.String,
  originalDueDate: Schema.String,
  paymentLink: Schema.String,
  status: Schema.String,
  updatedAt: Schema.String,
  value: Schema.Number,
}).annotate({
  jsonSchemaExamples: [
    {
      checkingAccountId: '12345677811_CPF',
      createdAt: '2017-07-06T01:57:58',
      description: 'Invoice from debit of 240.0M. Installment 1/1',
      dueDate: '2017-08-05T01:57:58',
      id: 'f9a056cb63f5417fb900ed5128bc1b15',
      observation: '',
      originalDueDate: '2017-08-05T01:57:58',
      paymentLink: '',
      status: 'Opened',
      updatedAt: '2017-07-06T01:57:58',
      value: 240,
    },
  ],
})

export type Datum1 = Schema.Schema.Type<typeof Datum1Schema>

export const Datum2Schema = Schema.Struct({
  account: Schema.String,
  balance: Schema.Number,
  creditLimit: Schema.Number,
  description: Schema.String,
  document: Schema.String,
  documentType: Schema.String,
  email: Schema.String,
  lastUpdate: Schema.String,
}).annotate({
  jsonSchemaExamples: [
    {
      account: 'ambienteqa',
      balance: 220,
      creditLimit: 240,
      description: '',
      document: '12345677811',
      documentType: 'CPF',
      email: 'test@test.com',
      lastUpdate: '2017-07-06T01:57:39.4317119Z',
    },
  ],
})

export type Datum2 = Schema.Schema.Type<typeof Datum2Schema>

export const DecreasebalanceofanaccountRequestSchema = Schema.Struct({
  value: Schema.String,
}).annotate({ jsonSchemaExamples: [{ value: '-number' }] })

export type DecreasebalanceofanaccountRequest = Schema.Schema.Type<
  typeof DecreasebalanceofanaccountRequestSchema
>

export const GetaccountSchema = Schema.Struct({
  account: Schema.String,
  balance: Schema.Number,
  creditLimit: Schema.Number,
  description: Schema.String,
  email: Schema.String,
  lastUpdate: Schema.String,
}).annotate({
  jsonSchemaExamples: [
    {
      account: 'ambienteqa',
      balance: 220,
      creditLimit: 240,
      description: '',
      email: 'test@test.com',
      lastUpdate: '2017-07-06T01:57:39.4317119Z',
    },
  ],
})

export type Getaccount = Schema.Schema.Type<typeof GetaccountSchema>

export const GetinvoicesfromacheckingaccountSchema = Schema.Struct({
  data: Schema.Array(
    Schema.Struct({
      checkingAccountId: Schema.String,
      createdAt: Schema.String,
      description: Schema.String,
      dueDate: Schema.String,
      id: Schema.String,
      observation: Schema.String,
      originalDueDate: Schema.String,
      paymentLink: Schema.String,
      status: Schema.String,
      updatedAt: Schema.String,
      value: Schema.Number,
    }).annotate({
      jsonSchemaExamples: [
        {
          checkingAccountId: '12345677811_CPF',
          createdAt: '2017-07-06T01:57:58',
          description: 'Invoice from debit of 240.0M. Installment 1/1',
          dueDate: '2017-08-05T01:57:58',
          id: 'f9a056cb63f5417fb900ed5128bc1b15',
          observation: '',
          originalDueDate: '2017-08-05T01:57:58',
          paymentLink: '',
          status: 'Opened',
          updatedAt: '2017-07-06T01:57:58',
          value: 240,
        },
      ],
    }),
  ).annotate({ description: '' }),
  summary: Schema.Struct({
    count: Schema.Number.check(Schema.isInt32()),
    total: Schema.Number,
  }).annotate({ jsonSchemaExamples: [{ count: 5, total: 500 }] }),
}).annotate({
  jsonSchemaExamples: [
    {
      data: [
        {
          checkingAccountId: '12345677811_CPF',
          createdAt: '2017-07-06T01:57:58',
          description: 'Invoice from debit of 240.0M. Installment 1/1',
          dueDate: '2017-08-05T01:57:58',
          id: 'f9a056cb63f5417fb900ed5128bc1b15',
          observation: '',
          originalDueDate: '2017-08-05T01:57:58',
          paymentLink: '',
          status: 'Opened',
          updatedAt: '2017-07-06T01:57:58',
          value: 240,
        },
        {
          checkingAccountId: '12345677811_CPF',
          createdAt: '2017-07-06T01:57:58',
          description: 'Invoice from debit of 240.0M. Installment 1/1',
          dueDate: '2017-08-05T01:57:58',
          id: 'ae45d73bfe534325bc6cfef3521d675c',
          observation: '',
          originalDueDate: '2017-08-05T01:57:58',
          paymentLink: '',
          status: 'Opened',
          updatedAt: '2017-07-06T01:57:58',
          value: 240,
        },
        {
          checkingAccountId: '12345677811_CPF',
          createdAt: '2017-07-06T01:45:40',
          description: 'Invoice from debit of 240.0M. Installment 1/1',
          dueDate: '2017-08-05T01:57:58',
          id: '8b984881a6934a06b65ab679c3b6641b',
          observation: '',
          originalDueDate: '2017-08-05T01:57:58',
          paymentLink: '',
          status: 'Opened',
          updatedAt: '2017-07-06T01:57:58',
          value: 20,
        },
        {
          checkingAccountId: '12345677811_CPF',
          createdAt: '2017-07-06T01:44:49',
          description: 'Invoice from debit of 240.0M. Installment 1/1',
          dueDate: '2017-08-05T01:44:51',
          id: 'c19d55551ac84e2d84c5b60f53c77daa',
          observation: '',
          originalDueDate: '2017-08-05T01:44:51',
          paymentLink: '',
          status: 'Opened',
          updatedAt: '2017-07-06T01:44:52',
          value: 20,
        },
        {
          checkingAccountId: '12345677811_CPF',
          createdAt: '2017-07-06T01:40:02',
          description: 'Invoice from debit of 240.0M. Installment 1/1',
          dueDate: '2017-08-05T01:40:03',
          id: 'b588919ac65a4bc58bc1b87957ca136a',
          observation: '',
          originalDueDate: '2017-08-05T01:40:03',
          paymentLink: '',
          status: 'Opened',
          updatedAt: '2017-07-06T01:40:03',
          value: 240,
        },
        {
          checkingAccountId: '12345677811_CPF',
          createdAt: '2017-07-06T01:39:17',
          description: 'Invoice from debit of 240.0M. Installment 1/1',
          dueDate: '2017-08-05T01:39:19',
          id: 'fabb9ae209cb4c50ac048ab72363d488',
          observation: '',
          originalDueDate: '2017-08-05T01:39:19',
          paymentLink: '',
          status: 'Opened',
          updatedAt: '2017-07-06T01:39:20',
          value: 20,
        },
        {
          checkingAccountId: '12345677811_CPF',
          createdAt: '2017-07-06T01:38:15',
          description: 'Invoice from debit of 240.0M. Installment 1/1',
          dueDate: '2017-08-05T01:38:17',
          id: 'bc4e409f1490495b8dc351e2f93ac766',
          observation: '',
          originalDueDate: '2017-08-05T01:38:17',
          paymentLink: '',
          status: 'Opened',
          updatedAt: '2017-07-06T01:38:18',
          value: 20,
        },
        {
          checkingAccountId: '12345677811_CPF',
          createdAt: '2017-07-06T01:37:35',
          description: 'Invoice from debit of 240.0M. Installment 1/1',
          dueDate: '2017-08-05T01:37:38',
          id: 'b23eb606d9054e29a789745c1473d123',
          observation: '',
          originalDueDate: '2017-08-05T01:37:38',
          paymentLink: '',
          status: 'Opened',
          updatedAt: '2017-07-06T01:37:38',
          value: 20,
        },
        {
          checkingAccountId: '12345677811_CPF',
          createdAt: '2017-07-06T01:36:25',
          description: 'Invoice from debit of 240.0M. Installment 1/1',
          dueDate: '2017-08-05T01:36:29',
          id: '2f67b460ca0742118d5eadd7d3752480',
          observation: '',
          originalDueDate: '2017-08-05T01:36:29',
          paymentLink: '',
          status: 'Opened',
          updatedAt: '2017-07-06T01:36:30',
          value: 20,
        },
        {
          checkingAccountId: '12345677811_CPF',
          createdAt: '2017-07-06T01:35:18',
          description: 'Invoice from debit of 240.0M. Installment 1/1',
          dueDate: '2017-08-05T01:35:21',
          id: '36102b1baec74904a80dcc6baf8dd5e7',
          observation: '',
          originalDueDate: '2017-08-05T01:35:21',
          paymentLink: '',
          status: 'Opened',
          updatedAt: '2017-07-06T01:35:22',
          value: 20,
        },
        {
          checkingAccountId: '12345677811_CPF',
          createdAt: '2017-07-06T01:31:31',
          description: 'Invoice from debit of 240.0M. Installment 1/1',
          dueDate: '2017-08-05T01:31:32',
          id: '2166d1d0b35a4ece826fac580652348b',
          observation: '',
          originalDueDate: '2017-08-05T01:31:32',
          paymentLink: '',
          status: 'Opened',
          updatedAt: '2017-07-06T01:31:32',
          value: 240,
        },
        {
          checkingAccountId: '12345677811_CPF',
          createdAt: '2017-07-06T01:30:18',
          description: 'Invoice from debit of 240.0M. Installment 1/1',
          dueDate: '2017-08-05T01:30:20',
          id: '4d7ae513368a425db3c0c567fa2e9704',
          observation: '',
          originalDueDate: '2017-08-05T01:30:20',
          paymentLink: '',
          status: 'Opened',
          updatedAt: '2017-07-06T01:30:21',
          value: 20,
        },
        {
          checkingAccountId: '12345677811_CPF',
          createdAt: '2017-07-06T01:29:32',
          description: 'Invoice from debit of 240.0M. Installment 1/1',
          dueDate: '2017-08-05T01:29:34',
          id: '98332e38da024e269670bf6a5fce24ca',
          observation: '',
          originalDueDate: '2017-08-05T01:29:34',
          paymentLink: '',
          status: 'Opened',
          updatedAt: '2017-07-06T01:29:35',
          value: 20,
        },
        {
          checkingAccountId: '12345677811_CPF',
          createdAt: '2017-07-06T01:28:58',
          description: 'Invoice from debit of 240.0M. Installment 1/1',
          dueDate: '2017-08-05T01:29:00',
          id: 'f2caa32762f14961895f93ddd1eb66cb',
          observation: '',
          originalDueDate: '2017-08-05T01:29:00',
          paymentLink: '',
          status: 'Opened',
          updatedAt: '2017-07-06T01:29:01',
          value: 20,
        },
        {
          checkingAccountId: '12345677811_CPF',
          createdAt: '2017-07-06T01:19:14',
          description: 'Invoice from debit of 240.0M. Installment 1/1',
          dueDate: '2017-08-05T01:19:15',
          id: 'c44a7c0d2d944fe1bffc59b79ffdb214',
          observation: '',
          originalDueDate: '2017-08-05T01:19:15',
          paymentLink: '',
          status: 'Opened',
          updatedAt: '2017-07-06T01:19:15',
          value: 240,
        },
        {
          checkingAccountId: '12345677811_CPF',
          createdAt: '2017-07-06T01:18:25',
          description: 'Invoice from debit of 240.0M. Installment 1/1',
          dueDate: '2017-08-05T01:18:28',
          id: 'f5c4725b549e4e77bfbf69f9ec6b5f44',
          observation: '',
          originalDueDate: '2017-08-05T01:18:28',
          paymentLink: '',
          status: 'Opened',
          updatedAt: '2017-07-06T01:18:29',
          value: 20,
        },
        {
          checkingAccountId: '12345677811_CPF',
          createdAt: '2017-07-06T01:17:34',
          description: 'Invoice from debit of 240.0M. Installment 1/1',
          dueDate: '2017-08-05T01:17:37',
          id: '76054911732743e3b011a36fdf99ac9b',
          observation: '',
          originalDueDate: '2017-08-05T01:17:37',
          paymentLink: '',
          status: 'Opened',
          updatedAt: '2017-07-06T01:17:38',
          value: 20,
        },
        {
          checkingAccountId: '12345677811_CPF',
          createdAt: '2017-07-06T01:16:54',
          description: 'Invoice from debit of 240.0M. Installment 1/1',
          dueDate: '2017-08-05T01:16:57',
          id: 'd5d5bc644d9e4068bb108bcca420343b',
          observation: '',
          originalDueDate: '2017-08-05T01:16:57',
          paymentLink: '',
          status: 'Opened',
          updatedAt: '2017-07-06T01:16:58',
          value: 20,
        },
        {
          checkingAccountId: '12345677811_CPF',
          createdAt: '2017-07-06T01:16:14',
          description: 'Invoice from debit of 240.0M. Installment 1/1',
          dueDate: '2017-08-05T01:16:17',
          id: 'c8de1d1b4f144a8bbb339f2a1c873c7e',
          observation: '',
          originalDueDate: '2017-08-05T01:16:17',
          paymentLink: '',
          status: 'Opened',
          updatedAt: '2017-07-06T01:16:18',
          value: 20,
        },
        {
          checkingAccountId: '12345677811_CPF',
          createdAt: '2017-07-06T01:14:40',
          description: 'Invoice from debit of 240.0M. Installment 1/1',
          dueDate: '2017-08-05T01:14:43',
          id: 'a84cc2c91ee048c2bcf94b3214af31b2',
          observation: '',
          originalDueDate: '2017-08-05T01:14:43',
          paymentLink: '',
          status: 'Opened',
          updatedAt: '2017-07-06T01:14:43',
          value: 20,
        },
        {
          checkingAccountId: '12345677811_CPF',
          createdAt: '2017-07-06T01:13:22',
          description: 'Invoice from debit of 240.0M. Installment 1/1',
          dueDate: '2017-08-05T01:13:23',
          id: '3bf5ea95cb75465e80ea8c0f16cbc4d2',
          observation: '',
          originalDueDate: '2017-08-05T01:13:23',
          paymentLink: '',
          status: 'Opened',
          updatedAt: '2017-07-06T01:13:23',
          value: 240,
        },
      ],
      summary: { count: 194, total: 1740 },
    },
  ],
})

export type Getinvoicesfromacheckingaccount = Schema.Schema.Type<
  typeof GetinvoicesfromacheckingaccountSchema
>

export const IncreasebalanceofanaccountRequestSchema = Schema.Struct({
  value: Schema.String,
}).annotate({ jsonSchemaExamples: [{ value: 'number' }] })

export type IncreasebalanceofanaccountRequest = Schema.Schema.Type<
  typeof IncreasebalanceofanaccountRequestSchema
>

export const MarkaninvoiceasPaidRequestSchema = Schema.Struct({ value: Schema.String }).annotate({
  jsonSchemaExamples: [{ value: 'number (FULL invoice value [deprecated])' }],
})

export type MarkaninvoiceasPaidRequest = Schema.Schema.Type<typeof MarkaninvoiceasPaidRequestSchema>

export const OpenanAccountRequestSchema = Schema.Struct({
  creditLimit: Schema.String,
  description: Schema.String,
  document: Schema.String,
  documentType: Schema.String,
  email: Schema.String,
  tolerance: Schema.String,
}).annotate({
  jsonSchemaExamples: [
    {
      creditLimit: 'number',
      description: 'description',
      document: 'number',
      documentType: 'CPF ou CNPJ ou Other',
      email: 'email',
      tolerance: '1 is 100%',
    },
  ],
})

export type OpenanAccountRequest = Schema.Schema.Type<typeof OpenanAccountRequestSchema>

export const OpenorChangeAccountRequestSchema = Schema.Struct({
  creditLimit: Schema.String,
  email: Schema.String,
}).annotate({ jsonSchemaExamples: [{ creditLimit: 'number', email: 'email' }] })

export type OpenorChangeAccountRequest = Schema.Schema.Type<typeof OpenorChangeAccountRequestSchema>

export const PaidinvoicesSchema = Schema.Struct({
  data: Schema.Array(
    Schema.Struct({
      checkingAccountId: Schema.String,
      createdAt: Schema.String,
      description: Schema.String,
      dueDate: Schema.String,
      id: Schema.String,
      observation: Schema.NullOr(Schema.String),
      originalDueDate: Schema.String,
      paymentLink: Schema.NullOr(Schema.String),
      status: Schema.String,
      updatedAt: Schema.String,
      value: Schema.Number,
    }).annotate({
      jsonSchemaExamples: [
        {
          checkingAccountId: '14443385797_CPF',
          createdAt: '2017-06-19T01:53:54',
          description: 'Invoice from debit of 100M. Installment 1/1',
          dueDate: '2017-07-27T05:58:24',
          id: 'ce02c68b2b584d5ba15a63bc485d43f1',
          observation: '',
          originalDueDate: '2017-07-27T05:58:24',
          paymentLink: '',
          status: 'Paid',
          updatedAt: '2017-06-27T05:58:24',
          value: 100,
        },
      ],
    }),
  ).annotate({ description: '' }),
  summary: Schema.Struct({
    count: Schema.Number.check(Schema.isInt32()),
    total: Schema.Number,
  }).annotate({ jsonSchemaExamples: [{ count: 5, total: 500 }] }),
}).annotate({
  jsonSchemaExamples: [
    {
      data: [
        {
          checkingAccountId: '14443385797_CPF',
          createdAt: '2017-06-19T01:53:54',
          description: 'Invoice from debit of 100M. Installment 1/1',
          dueDate: '2017-07-27T05:58:24',
          id: 'ce02c68b2b584d5ba15a63bc485d43f1',
          observation: '',
          originalDueDate: '2017-07-27T05:58:24',
          paymentLink: '',
          status: 'Paid',
          updatedAt: '2017-06-27T05:58:24',
          value: 100,
        },
        {
          checkingAccountId: '06100326744_CPF',
          createdAt: '2017-04-27T01:48:27',
          description: 'Invoice from debit of 100M. Installment 1/1',
          dueDate: '2017-05-27T07:58:42',
          id: '11ff8f52407047c2966649c3484285bd',
          observation: '',
          originalDueDate: '',
          paymentLink: null,
          status: 'Paid',
          updatedAt: '2017-04-27T07:58:42',
          value: 100,
        },
        {
          checkingAccountId: '06100326744_CPF',
          createdAt: '2017-04-27T01:48:27',
          description: 'Invoice from debit of 100M. Installment 1/1',
          dueDate: '2017-05-27T07:58:30',
          id: '2828a856363a4f82b3f5c18b3ef09620',
          observation: '',
          originalDueDate: '',
          paymentLink: null,
          status: 'Paid',
          updatedAt: '2017-04-27T07:58:30',
          value: 100,
        },
        {
          checkingAccountId: '06100326744_CPF',
          createdAt: '2017-04-27T01:48:27',
          description: 'Invoice from debit of 100M. Installment 1/1',
          dueDate: '2017-05-27T07:58:52',
          id: '06c8f6160f7a4a50ae43c26a37fe1946',
          observation: '',
          originalDueDate: '',
          paymentLink: null,
          status: 'Paid',
          updatedAt: '2017-04-27T07:58:52',
          value: 100,
        },
        {
          checkingAccountId: '14443385797_CPF',
          createdAt: '2017-04-11T04:50:34',
          description: 'Invoice from debit of 100M. Installment 1/1',
          dueDate: '2017-05-11T05:26:07',
          id: '105e79997fbe452ba33ffa69b408f9bf',
          observation: null,
          originalDueDate: '',
          paymentLink: null,
          status: 'Paid',
          updatedAt: '2017-04-11T05:26:07',
          value: 100,
        },
      ],
      summary: { count: 5, total: 500 },
    },
  ],
})

export type Paidinvoices = Schema.Schema.Type<typeof PaidinvoicesSchema>

export const PartialorTotalRefundaSettlementRequestSchema = Schema.Struct({
  value: Schema.String,
}).annotate({ jsonSchemaExamples: [{ value: 'decimal (required)' }] })

export type PartialorTotalRefundaSettlementRequest = Schema.Schema.Type<
  typeof PartialorTotalRefundaSettlementRequestSchema
>

export const PostponeaninvoiceRequestSchema = Schema.Struct({ dueDays: Schema.String }).annotate({
  jsonSchemaExamples: [{ dueDays: 'number (integer)' }],
})

export type PostponeaninvoiceRequest = Schema.Schema.Type<typeof PostponeaninvoiceRequestSchema>

export const RetrievedinvoiceSchema = Schema.Struct({
  checkingAccountId: Schema.String,
  createdAt: Schema.String,
  description: Schema.String,
  dueDate: Schema.String,
  id: Schema.String,
  observation: Schema.String,
  originalDueDate: Schema.String,
  paymentLink: Schema.String,
  status: Schema.String,
  updatedAt: Schema.String,
  value: Schema.Number,
}).annotate({
  jsonSchemaExamples: [
    {
      checkingAccountId: '76655291437_CPF',
      createdAt: '2017-07-12T08:53:04',
      description: 'Invoice issued from a API call',
      dueDate: '2017-07-27T08:53:04',
      id: '029f4009-ac4b-4739-8644-50df050f34ca',
      observation: 'Some observation about the invoice',
      originalDueDate: '2017-07-27T08:53:04',
      paymentLink: 'http://foo.bar',
      status: 'Opened',
      updatedAt: '2017-07-12T08:53:04',
      value: 50,
    },
  ],
})

export type Retrievedinvoice = Schema.Schema.Type<typeof RetrievedinvoiceSchema>

export const SavestoreconfigSchema = Schema.Struct({
  dailyInterestRate: Schema.Number,
  invoicePostponementLimit: Schema.Number.check(Schema.isInt32()),
  taxRate: Schema.Number,
  tolerancePercent: Schema.Number,
}).annotate({
  jsonSchemaExamples: [
    { dailyInterestRate: 0.2, invoicePostponementLimit: 2, taxRate: 0.4, tolerancePercent: 0.35 },
  ],
})

export type Savestoreconfig = Schema.Schema.Type<typeof SavestoreconfigSchema>

export const SearchaccountsSchema = Schema.Struct({
  data: Schema.Array(
    Schema.Struct({
      account: Schema.String,
      balance: Schema.Number,
      creditLimit: Schema.Number,
      description: Schema.String,
      document: Schema.String,
      documentType: Schema.String,
      email: Schema.String,
      lastUpdate: Schema.String,
    }).annotate({
      jsonSchemaExamples: [
        {
          account: 'ambienteqa',
          balance: 220,
          creditLimit: 240,
          description: '',
          document: '12345677811',
          documentType: 'CPF',
          email: 'test@test.com',
          lastUpdate: '2017-07-06T01:57:39.4317119Z',
        },
      ],
    }),
  ).annotate({ description: '' }),
  summary: Schema.Struct({ count: Schema.Number.check(Schema.isInt32()) }).annotate({
    jsonSchemaExamples: [{ count: 39 }],
  }),
}).annotate({
  jsonSchemaExamples: [
    {
      data: [
        {
          account: 'ambienteqa',
          balance: 220,
          creditLimit: 240,
          description: '',
          document: '12345677811',
          documentType: 'CPF',
          email: 'test@test.com',
          lastUpdate: '2017-07-06T01:57:39.4317119Z',
        },
      ],
      summary: { count: 39 },
    },
  ],
})

export type Searchaccounts = Schema.Schema.Type<typeof SearchaccountsSchema>

export const SearchcheckingaccountsSchema = Schema.Struct({
  data: Schema.Array(
    Schema.Struct({
      account: Schema.String,
      balance: Schema.Number,
      creditLimit: Schema.Number,
      description: Schema.String,
      document: Schema.String,
      documentType: Schema.String,
      email: Schema.String,
      lastUpdate: Schema.String,
    }).annotate({
      jsonSchemaExamples: [
        {
          account: 'ambienteqa',
          balance: 220,
          creditLimit: 240,
          description: '',
          document: '12345677811',
          documentType: 'CPF',
          email: 'test@test.com',
          lastUpdate: '2017-07-06T01:57:39.4317119Z',
        },
      ],
    }),
  ).annotate({ description: '' }),
  summary: Schema.Struct({ count: Schema.Number.check(Schema.isInt32()) }).annotate({
    jsonSchemaExamples: [{ count: 39 }],
  }),
}).annotate({
  jsonSchemaExamples: [
    {
      data: [
        {
          account: 'ambienteqa',
          balance: 220,
          creditLimit: 240,
          description: '',
          document: '12345677811',
          documentType: 'CPF',
          email: 'test@test.com',
          lastUpdate: '2017-07-06T01:57:39.4317119Z',
        },
      ],
      summary: { count: 39 },
    },
  ],
})

export type Searchcheckingaccounts = Schema.Schema.Type<typeof SearchcheckingaccountsSchema>

export const StatementsSchema = Schema.Struct({
  currentBalance: Schema.Number,
  intervalBalance: Schema.Number,
  previousBalance: Schema.Number,
  statements: Schema.Array(
    Schema.Struct({
      date: Schema.String,
      description: Schema.String,
      value: Schema.Number,
    }).annotate({
      jsonSchemaExamples: [
        { date: '2017-07-03T16:47:19.4578611Z', description: 'Credited', value: 10000 },
      ],
    }),
  ).annotate({ description: '' }),
}).annotate({
  jsonSchemaExamples: [
    {
      currentBalance: 0,
      intervalBalance: 0,
      previousBalance: 0,
      statements: [
        { date: '2017-07-03T16:47:19.4578611Z', description: 'Credited', value: 10000 },
        { date: '2017-07-03T16:47:19.6678789Z', description: 'Credits emptied', value: -10000 },
        { date: '2017-07-03T16:47:20.118935Z', description: 'Credited', value: 10000 },
        { date: '2017-07-03T16:47:20.4899776Z', description: 'Credits emptied', value: -10000 },
        { date: '2017-07-03T16:52:00.9443838Z', description: 'Credited', value: 10000 },
        { date: '2017-07-03T16:52:01.2514187Z', description: 'Credits emptied', value: -10000 },
        { date: '2017-07-03T16:52:01.671466Z', description: 'Credited', value: 10000 },
        { date: '2017-07-03T16:52:01.9424961Z', description: 'Credits emptied', value: -10000 },
        { date: '2017-07-03T16:54:40.0782046Z', description: 'Credited', value: 10000 },
        { date: '2017-07-03T16:54:40.3252276Z', description: 'Credits emptied', value: -10000 },
        { date: '2017-07-03T16:54:40.6552638Z', description: 'Credited', value: 10000 },
        { date: '2017-07-03T16:54:40.8932962Z', description: 'Credits emptied', value: -10000 },
        { date: '2017-07-03T16:55:57.197841Z', description: 'Credited', value: 10000 },
        { date: '2017-07-03T16:55:57.5278732Z', description: 'Credits emptied', value: -10000 },
        { date: '2017-07-03T16:55:57.9019147Z', description: 'Credited', value: 10000 },
        { date: '2017-07-03T16:55:58.1179392Z', description: 'Credits emptied', value: -10000 },
        { date: '2017-07-03T16:57:11.8426054Z', description: 'Credited', value: 10000 },
        { date: '2017-07-03T16:57:13.8889672Z', description: 'Credits emptied', value: -10000 },
        { date: '2017-07-03T16:57:16.5197295Z', description: 'Credited', value: 10000 },
        { date: '2017-07-03T16:57:18.3509528Z', description: 'Credits emptied', value: -10000 },
        { date: '2017-07-03T16:57:18.7869726Z', description: 'Credited', value: 10000 },
        { date: '2017-07-03T16:57:19.0240035Z', description: 'Credits emptied', value: -10000 },
        { date: '2017-07-03T16:57:19.3770378Z', description: 'Credited', value: 10000 },
        { date: '2017-07-03T16:57:19.7050818Z', description: 'Credits emptied', value: -10000 },
        { date: '2017-07-03T17:07:15.8348399Z', description: 'Credited', value: 10000 },
        { date: '2017-07-03T17:07:16.1788809Z', description: 'Credits emptied', value: -10000 },
        { date: '2017-07-03T17:07:16.5469147Z', description: 'Credited', value: 10000 },
        { date: '2017-07-03T17:07:16.7959479Z', description: 'Credits emptied', value: -10000 },
        { date: '2017-07-03T17:09:33.0252059Z', description: 'Credited', value: 10000 },
        { date: '2017-07-03T17:09:33.5372179Z', description: 'Credits emptied', value: -10000 },
        { date: '2017-07-03T17:09:34.1453238Z', description: 'Credited', value: 10000 },
        { date: '2017-07-03T17:09:34.468359Z', description: 'Credits emptied', value: -10000 },
        { date: '2017-07-03T17:09:53.1504362Z', description: 'Credited', value: 10000 },
        { date: '2017-07-03T17:09:55.3629113Z', description: 'Credits emptied', value: -10000 },
        { date: '2017-07-03T17:09:58.6401036Z', description: 'Credited', value: 10000 },
        { date: '2017-07-03T17:10:00.782546Z', description: 'Credits emptied', value: -10000 },
        { date: '2017-07-03T18:49:22.3349339Z', description: 'Credited', value: 10000 },
        { date: '2017-07-03T18:49:22.6879717Z', description: 'Credits emptied', value: -10000 },
        { date: '2017-07-03T18:49:23.0600071Z', description: 'Credited', value: 10000 },
        { date: '2017-07-03T18:49:23.3570469Z', description: 'Credits emptied', value: -10000 },
        { date: '2017-07-03T18:57:01.460345Z', description: 'Credited', value: 10000 },
        { date: '2017-07-03T18:57:02.2444344Z', description: 'Credits emptied', value: -10000 },
        { date: '2017-07-03T18:57:02.6094762Z', description: 'Credited', value: 10000 },
        { date: '2017-07-03T18:57:03.0085156Z', description: 'Credits emptied', value: -10000 },
        { date: '2017-07-03T19:01:09.3831094Z', description: 'Credited', value: 10000 },
        { date: '2017-07-03T19:01:09.7391531Z', description: 'Credits emptied', value: -10000 },
        { date: '2017-07-03T19:01:10.3811954Z', description: 'Credited', value: 10000 },
        { date: '2017-07-03T19:01:13.7475991Z', description: 'Credits emptied', value: -10000 },
        { date: '2017-07-03T20:48:39.1243969Z', description: 'Credited', value: 10000 },
        { date: '2017-07-03T20:48:39.6534554Z', description: 'Credits emptied', value: -10000 },
        { date: '2017-07-03T20:48:39.976498Z', description: 'Credited', value: 10000 },
        { date: '2017-07-03T20:48:40.2195183Z', description: 'Credits emptied', value: -10000 },
        { date: '2017-07-03T21:43:36.8709735Z', description: 'Credited', value: 10000 },
        { date: '2017-07-03T21:43:39.3015912Z', description: 'Credits emptied', value: -10000 },
        { date: '2017-07-03T21:43:42.4497005Z', description: 'Credited', value: 10000 },
        { date: '2017-07-03T21:43:45.0294261Z', description: 'Credits emptied', value: -10000 },
        { date: '2017-07-03T21:52:42.0202602Z', description: 'Credited', value: 10000 },
        { date: '2017-07-03T21:52:44.2187306Z', description: 'Credits emptied', value: -10000 },
        { date: '2017-07-03T21:52:47.6370182Z', description: 'Credited', value: 10000 },
        { date: '2017-07-03T21:52:49.6223473Z', description: 'Credits emptied', value: -10000 },
        { date: '2017-07-03T22:00:43.7004457Z', description: 'Credited', value: 10000 },
        { date: '2017-07-03T22:00:45.8558835Z', description: 'Credits emptied', value: -10000 },
        { date: '2017-07-03T22:00:48.8719015Z', description: 'Credited', value: 10000 },
        { date: '2017-07-03T22:00:50.9332797Z', description: 'Credits emptied', value: -10000 },
        { date: '2017-07-03T22:06:14.2397182Z', description: 'Credited', value: 10000 },
        { date: '2017-07-03T22:06:14.8247757Z', description: 'Credits emptied', value: -10000 },
        { date: '2017-07-03T22:06:15.3018042Z', description: 'Credited', value: 10000 },
        { date: '2017-07-03T22:06:15.5878612Z', description: 'Credits emptied', value: -10000 },
        { date: '2017-07-03T22:13:11.2934159Z', description: 'Credited', value: 10000 },
        { date: '2017-07-03T22:13:11.6004563Z', description: 'Credits emptied', value: -10000 },
        { date: '2017-07-03T22:13:13.677688Z', description: 'Credited', value: 10000 },
        { date: '2017-07-03T22:13:13.9407125Z', description: 'Credits emptied', value: -10000 },
        { date: '2017-07-03T22:24:18.0640865Z', description: 'Credited', value: 10000 },
        { date: '2017-07-03T22:24:18.3391219Z', description: 'Credits emptied', value: -10000 },
        { date: '2017-07-03T22:24:18.7501665Z', description: 'Credited', value: 10000 },
        { date: '2017-07-03T22:24:19.0612052Z', description: 'Credits emptied', value: -10000 },
        { date: '2017-07-04T13:35:32.4265204Z', description: 'Credited', value: 10000 },
        { date: '2017-07-04T13:35:32.670556Z', description: 'Credits emptied', value: -10000 },
        { date: '2017-07-04T13:35:33.0035923Z', description: 'Credited', value: 10000 },
        { date: '2017-07-04T13:35:33.2296111Z', description: 'Credits emptied', value: -10000 },
        { date: '2017-07-04T13:43:18.0936755Z', description: 'Credited', value: 10000 },
        { date: '2017-07-04T13:43:18.5677311Z', description: 'Credits emptied', value: -10000 },
        { date: '2017-07-04T13:43:19.0377821Z', description: 'Credited', value: 10000 },
        { date: '2017-07-04T13:43:19.3078114Z', description: 'Credits emptied', value: -10000 },
        { date: '2017-07-04T13:46:24.2995291Z', description: 'Credited', value: 10000 },
        { date: '2017-07-04T13:46:24.5415575Z', description: 'Credits emptied', value: -10000 },
        { date: '2017-07-04T13:46:25.1666258Z', description: 'Credited', value: 10000 },
        { date: '2017-07-04T13:46:25.3926527Z', description: 'Credits emptied', value: -10000 },
        { date: '2017-07-04T15:10:11.6542275Z', description: 'Credited', value: 10000 },
        { date: '2017-07-04T15:10:25.101228Z', description: 'Credits emptied', value: -10000 },
        { date: '2017-07-04T15:10:46.4925416Z', description: 'Credited', value: 10000 },
        { date: '2017-07-04T15:10:53.5622728Z', description: 'Credits emptied', value: -10000 },
        { date: '2017-07-04T16:47:02.1152214Z', description: 'Credited', value: 10000 },
        { date: '2017-07-04T16:47:02.4332644Z', description: 'Credits emptied', value: -10000 },
        { date: '2017-07-04T16:47:02.9263133Z', description: 'Credited', value: 10000 },
        { date: '2017-07-04T16:47:03.2213519Z', description: 'Credits emptied', value: -10000 },
        { date: '2017-07-04T18:15:05.4888997Z', description: 'Credited', value: 10000 },
        { date: '2017-07-04T18:15:06.0669661Z', description: 'Credits emptied', value: -10000 },
        { date: '2017-07-04T18:15:06.6290272Z', description: 'Credited', value: 10000 },
        { date: '2017-07-04T18:15:07.0140703Z', description: 'Credits emptied', value: -10000 },
        { date: '2017-07-04T18:29:04.8128943Z', description: 'Credited', value: 10000 },
        { date: '2017-07-04T18:29:05.1829369Z', description: 'Credits emptied', value: -10000 },
        { date: '2017-07-04T18:29:05.7749947Z', description: 'Credited', value: 10000 },
        { date: '2017-07-04T18:29:06.0640335Z', description: 'Credits emptied', value: -10000 },
        { date: '2017-07-05T17:15:29.5981555Z', description: 'Credited', value: 10000 },
        { date: '2017-07-05T17:15:29.8481897Z', description: 'Credits emptied', value: -10000 },
        { date: '2017-07-05T17:15:30.2942391Z', description: 'Credited', value: 10000 },
        { date: '2017-07-05T17:15:30.5592684Z', description: 'Credits emptied', value: -10000 },
        { date: '2017-07-05T17:44:37.2988823Z', description: 'Credited', value: 10000 },
        { date: '2017-07-05T17:44:37.851942Z', description: 'Credits emptied', value: -10000 },
        { date: '2017-07-05T17:44:38.3920041Z', description: 'Credited', value: 10000 },
        { date: '2017-07-05T17:44:38.7030381Z', description: 'Credits emptied', value: -10000 },
        { date: '2017-07-05T20:09:37.3571808Z', description: 'Credited', value: 10000 },
        { date: '2017-07-05T20:09:37.72222Z', description: 'Credits emptied', value: -10000 },
        { date: '2017-07-05T20:09:38.0552519Z', description: 'Credited', value: 10000 },
        { date: '2017-07-05T20:09:38.2922837Z', description: 'Credits emptied', value: -10000 },
        { date: '2017-07-05T20:20:18.4320323Z', description: 'Credited', value: 10000 },
        { date: '2017-07-05T20:20:21.3519865Z', description: 'Credits emptied', value: -10000 },
        { date: '2017-07-05T20:20:24.16387Z', description: 'Credited', value: 10000 },
        { date: '2017-07-05T20:20:25.8389893Z', description: 'Credits emptied', value: -10000 },
        { date: '2017-07-05T20:22:52.2991989Z', description: 'Credited', value: 10000 },
        { date: '2017-07-05T20:22:52.5682339Z', description: 'Credits emptied', value: -10000 },
        { date: '2017-07-05T20:22:53.0962861Z', description: 'Credited', value: 10000 },
        { date: '2017-07-05T20:22:53.6013417Z', description: 'Credits emptied', value: -10000 },
        { date: '2017-07-05T20:24:44.309999Z', description: 'Credited', value: 10000 },
        { date: '2017-07-05T20:24:46.5064706Z', description: 'Credits emptied', value: -10000 },
        { date: '2017-07-05T20:24:49.6956032Z', description: 'Credited', value: 10000 },
        { date: '2017-07-05T20:24:51.4547805Z', description: 'Credits emptied', value: -10000 },
        { date: '2017-07-05T21:14:17.4331001Z', description: 'Credits emptied', value: 0 },
        { date: '2017-07-05T21:14:30.1921448Z', description: 'Credits emptied', value: 0 },
        { date: '2017-07-05T22:20:16.0386883Z', description: 'Credits emptied', value: 0 },
        { date: '2017-07-05T22:20:25.5770708Z', description: 'Credits emptied', value: 0 },
        { date: '2017-07-05T23:59:03.2527657Z', description: 'Credited', value: 10000 },
        { date: '2017-07-05T23:59:08.3266609Z', description: 'Credits emptied', value: -10000 },
        { date: '2017-07-05T23:59:16.9109105Z', description: 'Credited', value: 10000 },
        { date: '2017-07-05T23:59:22.5296797Z', description: 'Credits emptied', value: -10000 },
        { date: '2017-07-06T01:57:44.2482508Z', description: 'Credited', value: 10000 },
        { date: '2017-07-06T01:57:44.5012788Z', description: 'Credits emptied', value: -10000 },
        { date: '2017-07-06T01:57:45.2343532Z', description: 'Credited', value: 10000 },
        { date: '2017-07-06T01:57:45.5723968Z', description: 'Credits emptied', value: -10000 },
        { date: '2017-07-06T14:22:00.5618842Z', description: 'Credited', value: 10000 },
        { date: '2017-07-06T14:22:05.5812446Z', description: 'Credits emptied', value: -10000 },
        { date: '2017-07-06T14:22:13.7547136Z', description: 'Credited', value: 10000 },
        { date: '2017-07-06T14:22:16.3029568Z', description: 'Credited', value: 10000 },
        { date: '2017-07-06T14:22:17.7061162Z', description: 'Credits emptied', value: -20000 },
        { date: '2017-07-06T14:22:20.5444338Z', description: 'Credited', value: 10000 },
        { date: '2017-07-06T14:22:21.0144862Z', description: 'Credits emptied', value: -10000 },
        { date: '2017-07-06T14:32:59.6762693Z', description: 'Credited', value: 10000 },
        { date: '2017-07-06T14:33:07.7819136Z', description: 'Credited', value: 10000 },
        { date: '2017-07-06T14:33:08.2790261Z', description: 'Credits emptied', value: -20000 },
        { date: '2017-07-06T14:33:08.3789839Z', description: 'Credits emptied', value: 0 },
        { date: '2017-07-06T14:33:09.0970636Z', description: 'Credited', value: 10000 },
        { date: '2017-07-06T14:33:09.5591087Z', description: 'Credits emptied', value: -10000 },
        { date: '2017-07-06T14:33:20.0709176Z', description: 'Credited', value: 10000 },
        { date: '2017-07-06T14:33:27.9481914Z', description: 'Credits emptied', value: -10000 },
        { date: '2017-07-06T14:39:44.5993553Z', description: 'Credited', value: 10000 },
        { date: '2017-07-06T14:39:44.8493768Z', description: 'Credits emptied', value: -10000 },
        { date: '2017-07-06T14:39:45.4174464Z', description: 'Credited', value: 10000 },
        { date: '2017-07-06T14:39:45.8154911Z', description: 'Credits emptied', value: -10000 },
        { date: '2017-07-06T18:02:28.6075704Z', description: 'Credited', value: 10000 },
        { date: '2017-07-06T18:02:28.9126055Z', description: 'Credits emptied', value: -10000 },
        { date: '2017-07-06T18:02:29.361656Z', description: 'Credited', value: 10000 },
        { date: '2017-07-06T18:02:29.6296853Z', description: 'Credits emptied', value: -10000 },
        { date: '2017-07-06T18:14:48.6134384Z', description: 'Credited', value: 10000 },
        { date: '2017-07-06T18:14:48.937473Z', description: 'Credits emptied', value: -10000 },
        { date: '2017-07-06T18:14:51.6977841Z', description: 'Credited', value: 10000 },
        { date: '2017-07-06T18:14:52.0238222Z', description: 'Credits emptied', value: -10000 },
        { date: '2017-07-06T18:58:40.45117Z', description: 'Credited', value: 10000 },
        { date: '2017-07-06T18:58:40.7472093Z', description: 'Credits emptied', value: -10000 },
        { date: '2017-07-06T18:58:41.1442492Z', description: 'Credited', value: 10000 },
        { date: '2017-07-06T18:58:41.7183119Z', description: 'Credits emptied', value: -10000 },
        { date: '2017-07-06T20:10:20.391709Z', description: 'Credited', value: 10000 },
        { date: '2017-07-06T20:10:20.6657389Z', description: 'Credits emptied', value: -10000 },
        { date: '2017-07-06T20:10:21.3558225Z', description: 'Credited', value: 10000 },
        { date: '2017-07-06T20:10:21.6258492Z', description: 'Credits emptied', value: -10000 },
        { date: '2017-07-06T20:11:48.5505811Z', description: 'Credited', value: 10000 },
        { date: '2017-07-06T20:11:49.0886414Z', description: 'Credits emptied', value: -10000 },
        { date: '2017-07-06T20:11:49.797721Z', description: 'Credited', value: 10000 },
        { date: '2017-07-06T20:11:50.1477661Z', description: 'Credits emptied', value: -10000 },
        { date: '2017-07-07T02:33:28.0860427Z', description: 'Credited', value: 10000 },
        { date: '2017-07-07T02:33:28.4040771Z', description: 'Credits emptied', value: -10000 },
        { date: '2017-07-07T02:33:28.9461381Z', description: 'Credited', value: 10000 },
        { date: '2017-07-07T02:33:29.3731885Z', description: 'Credits emptied', value: -10000 },
        { date: '2017-07-07T03:19:29.0522439Z', description: 'Credited', value: 10000 },
        { date: '2017-07-07T03:19:29.3802781Z', description: 'Credits emptied', value: -10000 },
        { date: '2017-07-07T03:19:29.8033262Z', description: 'Credited', value: 10000 },
        { date: '2017-07-07T03:19:30.1083606Z', description: 'Credits emptied', value: -10000 },
        { date: '2017-07-09T16:38:32.0646398Z', description: 'Credited', value: 10000 },
        { date: '2017-07-09T16:38:38.5399737Z', description: 'Credits emptied', value: -10000 },
        { date: '2017-07-09T16:38:52.0400096Z', description: 'Credited', value: 10000 },
        { date: '2017-07-09T16:38:59.0326902Z', description: 'Credits emptied', value: -10000 },
        { date: '2017-07-09T16:46:39.5442819Z', description: 'Credited', value: 10000 },
        { date: '2017-07-09T16:46:39.8743121Z', description: 'Credits emptied', value: -10000 },
        { date: '2017-07-09T16:46:40.8354262Z', description: 'Credited', value: 10000 },
        { date: '2017-07-09T16:46:41.1404609Z', description: 'Credits emptied', value: -10000 },
        { date: '2017-07-09T16:53:23.68054Z', description: 'Credited', value: 10000 },
        { date: '2017-07-09T16:53:23.9735672Z', description: 'Credits emptied', value: -10000 },
        { date: '2017-07-09T16:53:24.4196165Z', description: 'Credited', value: 10000 },
        { date: '2017-07-09T16:53:24.7606614Z', description: 'Credits emptied', value: -10000 },
        { date: '2017-07-09T17:02:28.3755391Z', description: 'Credited', value: 10000 },
        { date: '2017-07-09T17:02:28.7075311Z', description: 'Credits emptied', value: -10000 },
        { date: '2017-07-09T17:02:30.9268213Z', description: 'Credited', value: 10000 },
        { date: '2017-07-09T17:02:31.4268761Z', description: 'Credits emptied', value: -10000 },
        { date: '2017-07-10T15:31:13.8141713Z', description: 'Credited', value: 10000 },
        { date: '2017-07-10T15:31:14.1722149Z', description: 'Credits emptied', value: -10000 },
        { date: '2017-07-10T15:31:14.7582781Z', description: 'Credited', value: 10000 },
        { date: '2017-07-10T15:31:15.008306Z', description: 'Credits emptied', value: -10000 },
        { date: '2017-07-10T15:36:12.620413Z', description: 'Credited', value: 10000 },
        { date: '2017-07-10T15:36:15.3802583Z', description: 'Credits emptied', value: -10000 },
        { date: '2017-07-10T15:36:20.0483828Z', description: 'Credited', value: 10000 },
        { date: '2017-07-10T15:36:22.3108969Z', description: 'Credits emptied', value: -10000 },
        { date: '2017-07-10T15:39:13.5468917Z', description: 'Credited', value: 10000 },
        { date: '2017-07-10T15:39:14.0169506Z', description: 'Credits emptied', value: -10000 },
        { date: '2017-07-10T15:39:14.4700013Z', description: 'Credited', value: 10000 },
        { date: '2017-07-10T15:39:14.7320264Z', description: 'Credits emptied', value: -10000 },
        { date: '2017-07-10T15:48:49.3203773Z', description: 'Credited', value: 10000 },
        { date: '2017-07-10T15:48:49.6554153Z', description: 'Credits emptied', value: -10000 },
        { date: '2017-07-10T15:48:50.2114767Z', description: 'Credited', value: 10000 },
        { date: '2017-07-10T15:48:50.5725163Z', description: 'Credits emptied', value: -10000 },
        { date: '2017-07-10T16:01:48.7536577Z', description: 'Credited', value: 10000 },
        { date: '2017-07-10T16:01:49.0086875Z', description: 'Credits emptied', value: -10000 },
        { date: '2017-07-10T16:01:49.3867329Z', description: 'Credited', value: 10000 },
        { date: '2017-07-10T16:01:49.720771Z', description: 'Credits emptied', value: -10000 },
        { date: '2017-07-10T16:21:56.4849081Z', description: 'Credited', value: 10000 },
        { date: '2017-07-10T16:21:56.7768944Z', description: 'Credits emptied', value: -10000 },
        { date: '2017-07-10T16:21:57.420015Z', description: 'Credited', value: 10000 },
        { date: '2017-07-10T16:21:57.7600564Z', description: 'Credits emptied', value: -10000 },
        { date: '2017-07-10T18:44:22.3239425Z', description: 'Credited', value: 10000 },
        { date: '2017-07-10T18:44:22.6069739Z', description: 'Credits emptied', value: -10000 },
        { date: '2017-07-10T18:44:23.0380212Z', description: 'Credited', value: 10000 },
        { date: '2017-07-10T18:44:23.7830985Z', description: 'Credits emptied', value: -10000 },
        { date: '2017-07-10T18:46:15.7306413Z', description: 'Credited', value: 10000 },
        { date: '2017-07-10T18:46:16.0676798Z', description: 'Credits emptied', value: -10000 },
        { date: '2017-07-10T18:46:16.7557547Z', description: 'Credited', value: 10000 },
        { date: '2017-07-10T18:46:17.0717915Z', description: 'Credits emptied', value: -10000 },
        { date: '2017-07-10T20:46:09.0601995Z', description: 'Credits emptied', value: 0 },
        { date: '2017-07-10T20:46:09.7432736Z', description: 'Credits emptied', value: 0 },
        { date: '2017-07-10T20:59:50.5891534Z', description: 'Credits emptied', value: 0 },
        { date: '2017-07-10T20:59:51.1332589Z', description: 'Credits emptied', value: 0 },
        { date: '2017-07-10T21:50:23.5218551Z', description: 'Credits emptied', value: 0 },
        { date: '2017-07-10T21:50:24.1779278Z', description: 'Credits emptied', value: 0 },
        { date: '2017-07-11T14:33:29.5236904Z', description: 'Credits emptied', value: 0 },
        { date: '2017-07-11T14:33:30.0347475Z', description: 'Credits emptied', value: 0 },
        { date: '2017-07-11T16:09:06.1221118Z', description: 'Credits emptied', value: 0 },
        { date: '2017-07-11T16:09:06.6011653Z', description: 'Credits emptied', value: 0 },
        { date: '2017-07-11T16:11:55.696109Z', description: 'Credited', value: 10000 },
        { date: '2017-07-11T16:11:56.2121659Z', description: 'Credits emptied', value: -10000 },
        { date: '2017-07-11T16:11:56.8692618Z', description: 'Credited', value: 10000 },
        { date: '2017-07-11T16:11:57.1562724Z', description: 'Credits emptied', value: -10000 },
        { date: '2017-07-11T16:19:51.1613469Z', description: 'Credits emptied', value: 0 },
        { date: '2017-07-11T16:19:51.5924019Z', description: 'Credits emptied', value: 0 },
        { date: '2017-07-11T17:08:27.2440987Z', description: 'Credits emptied', value: 0 },
        { date: '2017-07-11T17:31:27.2874184Z', description: 'Credits emptied', value: 0 },
        { date: '2017-07-11T17:38:25.7778188Z', description: 'Credited', value: 1 },
        { date: '2017-07-11T17:38:47.9508788Z', description: 'Decrease credits', value: -1 },
        { date: '2017-07-11T17:40:23.1954791Z', description: 'Credited', value: 10000 },
        { date: '2017-07-11T17:42:40.0572365Z', description: 'Credits emptied', value: -10000 },
        { date: '2017-07-11T17:44:01.6719325Z', description: 'Credits emptied', value: 0 },
        { date: '2017-07-11T17:45:45.1352607Z', description: 'Credits emptied', value: 0 },
        { date: '2017-07-11T17:46:26.9859192Z', description: 'Credits emptied', value: 0 },
        { date: '2017-07-11T17:52:50.7294541Z', description: 'Credited', value: 10000 },
        { date: '2017-07-11T17:52:55.3262378Z', description: 'Credits emptied', value: -10000 },
        { date: '2017-07-11T18:01:50.9566941Z', description: 'Credited', value: 10000 },
        { date: '2017-07-11T18:01:51.27073Z', description: 'Credits emptied', value: -10000 },
        { date: '2017-07-11T18:01:51.8287917Z', description: 'Credited', value: 10000 },
        { date: '2017-07-11T18:01:52.13982Z', description: 'Credits emptied', value: -10000 },
        { date: '2017-07-11T18:23:21.8592583Z', description: 'Credited', value: 10000 },
        { date: '2017-07-11T18:23:22.202299Z', description: 'Credits emptied', value: -10000 },
        { date: '2017-07-11T18:23:22.6883482Z', description: 'Credited', value: 10000 },
        { date: '2017-07-11T18:23:23.0293898Z', description: 'Credits emptied', value: -10000 },
        { date: '2017-07-11T20:39:37.8348611Z', description: 'Credited', value: 10000 },
        { date: '2017-07-11T20:39:38.2699106Z', description: 'Credits emptied', value: -10000 },
        { date: '2017-07-11T20:39:38.7839661Z', description: 'Credited', value: 10000 },
        { date: '2017-07-11T20:39:39.1620082Z', description: 'Credits emptied', value: -10000 },
        { date: '2017-07-11T20:53:39.9211228Z', description: 'Credited', value: 10000 },
        { date: '2017-07-11T20:53:40.8032621Z', description: 'Credits emptied', value: -10000 },
        { date: '2017-07-11T20:53:41.3593193Z', description: 'Credited', value: 10000 },
        { date: '2017-07-11T20:53:41.7023675Z', description: 'Credits emptied', value: -10000 },
        { date: '2017-07-11T21:49:07.6918338Z', description: 'Credited', value: 10000 },
        { date: '2017-07-11T21:49:08.0898827Z', description: 'Credits emptied', value: -10000 },
        { date: '2017-07-11T21:49:09.7340616Z', description: 'Credited', value: 10000 },
        { date: '2017-07-11T21:49:10.298129Z', description: 'Credits emptied', value: -10000 },
        { date: '2017-07-11T22:13:29.121493Z', description: 'Credited', value: 10000 },
        { date: '2017-07-11T22:13:29.7035615Z', description: 'Credits emptied', value: -10000 },
        { date: '2017-07-11T22:13:31.0747185Z', description: 'Credited', value: 10000 },
        { date: '2017-07-11T22:13:31.3367462Z', description: 'Credits emptied', value: -10000 },
        { date: '2017-07-12T15:19:01.7803787Z', description: 'Credited', value: 10000 },
        { date: '2017-07-12T15:19:02.2223874Z', description: 'Credits emptied', value: -10000 },
        { date: '2017-07-12T15:19:02.7854971Z', description: 'Credited', value: 10000 },
        { date: '2017-07-12T15:19:03.3115534Z', description: 'Credits emptied', value: -10000 },
      ],
    },
  ],
})

export type Statements = Schema.Schema.Type<typeof StatementsSchema>

export const Statements1Schema = Schema.Struct({
  date: Schema.String,
  description: Schema.String,
  value: Schema.Number,
}).annotate({
  jsonSchemaExamples: [
    { date: '2017-07-03T16:47:19.4578611Z', description: 'Credited', value: 10000 },
  ],
})

export type Statements1 = Schema.Schema.Type<typeof Statements1Schema>

export const StoreconfigSchema = Schema.Struct({
  dailyInterestRate: Schema.Number,
  invoicePostponementLimit: Schema.Number.check(Schema.isInt32()),
  taxRate: Schema.Number,
  tolerancePercent: Schema.Number,
}).annotate({
  jsonSchemaExamples: [
    { dailyInterestRate: 0, invoicePostponementLimit: 0, taxRate: 0, tolerancePercent: 0.7 },
  ],
})

export type Storeconfig = Schema.Schema.Type<typeof StoreconfigSchema>

export const SummarySchema = Schema.Struct({
  count: Schema.Number.check(Schema.isInt32()),
  total: Schema.Number,
}).annotate({ jsonSchemaExamples: [{ count: 5, total: 500 }] })

export type Summary = Schema.Schema.Type<typeof SummarySchema>

export const Summary2Schema = Schema.Struct({
  count: Schema.Number.check(Schema.isInt32()),
}).annotate({ jsonSchemaExamples: [{ count: 39 }] })

export type Summary2 = Schema.Schema.Type<typeof Summary2Schema>

export const ThisoperationSchema = Schema.Struct({
  id: Schema.String,
  value: Schema.Number,
}).annotate({ jsonSchemaExamples: [{ id: 'd7d135000a8347ec8b0a0f9edceccefd', value: 100 }] })

export type Thisoperation = Schema.Schema.Type<typeof ThisoperationSchema>

export const UpdateemailanddescriptionofaaccountRequestSchema = Schema.Struct({
  description: Schema.String,
  email: Schema.String,
}).annotate({ jsonSchemaExamples: [{ description: 'string', email: 'email' }] })

export type UpdateemailanddescriptionofaaccountRequest = Schema.Schema.Type<
  typeof UpdateemailanddescriptionofaaccountRequestSchema
>

export const AppKeySecurityScheme = { in: 'header', name: 'X-VTEX-API-AppKey', type: 'apiKey' }
export const AppTokenSecurityScheme = { in: 'header', name: 'X-VTEX-API-AppToken', type: 'apiKey' }

export const getApiCreditcontrolAccountsHandler = defineHandler({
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

export const postApiCreditcontrolAccountsHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      accept: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
      'content-type': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      creditLimit: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('500'))),
      description: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('example'))),
      document: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('99999999999'))),
      documentType: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('CPF'))),
      email: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('email@domain.com'))),
      tolerance: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('1'))),
    }).annotate({
      jsonSchemaExamples: [
        {
          creditLimit: 'number',
          description: 'description',
          document: 'number',
          documentType: 'CPF ou CNPJ ou Other',
          email: 'email',
          tolerance: '1 is 100%',
        },
      ],
    }),
  ),
})

export const putApiCreditcontrolAccountsAccountIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      accountId: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('insert identifier here')),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      accept: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
      'content-type': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      creditLimit: Schema.Number.check(Schema.isInt())
        .pipe(Schema.withDecodingDefault(Effect.succeed(100)))
        .annotate({
          description:
            "If the user don't set a credit limit, the system will define 100 for default",
        }),
      document: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('00221292404'))),
      email: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('email@email.com'))),
      id: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('teste'))),
    }).annotate({ jsonSchemaExamples: [{ creditLimit: 'number', email: 'email' }] }),
  ),
})

export const getApiCreditcontrolAccountsCreditAccountIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      creditAccountId: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('insert identifier here')),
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

export const putApiCreditcontrolAccountsCreditAccountIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      creditAccountId: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('insert identifier here')),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      accept: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
      'content-type': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      description: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('example'))),
      email: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('email@domain.com'))),
    }).annotate({ jsonSchemaExamples: [{ description: 'string', email: 'email' }] }),
  ),
})

export const deleteApiCreditcontrolAccountsCreditAccountIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      creditAccountId: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('insert identifier here')),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      accept: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
      'content-type': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      document: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('99999999999'))),
      documentType: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('CPF'))),
      email: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('email@domain.com'))),
    }).annotate({
      jsonSchemaExamples: [
        { document: 'number', documentType: 'CPF ou CNPJ ou Other', email: 'email' },
      ],
    }),
  ),
})

export const putApiCreditcontrolAccountsCreditAccountIdCreditlimitHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      creditAccountId: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('insert identifier here')),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      accept: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
      'content-type': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      value: Schema.Number.check(Schema.isInt()).pipe(
        Schema.withDecodingDefault(Effect.succeed(500)),
      ),
    }).annotate({ jsonSchemaExamples: [{ value: 10000 }] }),
  ),
})

export const postApiCreditcontrolAccountsCreditAccountIdHoldersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      creditAccountId: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('insert identifier here')),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      accept: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
      'content-type': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      claims: Schema.Struct({
        email: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('email@domain.com'))),
      }).annotate({ jsonSchemaExamples: [{ email: 'USER-EMAIL' }] }),
    }).annotate({ jsonSchemaExamples: [{ claims: { email: 'USER-EMAIL' } }] }),
  ),
})

export const deleteApiCreditcontrolAccountsCreditAccountIdHoldersHolderIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      creditAccountId: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('insert identifier here')),
      ),
      holderId: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('insert identifier here')),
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

export const getApiCreditcontrolAccountsCreditAccountIdInvoicesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      creditAccountId: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('insert identifier here')),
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

export const getApiCreditcontrolAccountsCreditAccountIdInvoicesInvoiceIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      creditAccountId: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('insert identifier here')),
      ),
      invoiceId: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('insert identifier here')),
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

export const putApiCreditcontrolAccountsCreditAccountIdInvoicesInvoiceIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      creditAccountId: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('insert identifier here')),
      ),
      invoiceId: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('insert identifier here')),
      ),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      friendlyId: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('insert identifier here')),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      accept: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
      'content-type': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      observation: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('example'))),
      paymentLink: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('example'))),
      status: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('Paid'))).annotate({
        description:
          "Invoice's status. It must be completed with &quot;Paid&quot;, &quot;Cancelled&quot; or &quot;Open&quot; value.",
      }),
    }).annotate({
      jsonSchemaExamples: [
        {
          observation: 'string (optional)',
          paymentLink: 'string (URL) (optional)',
          status: 'string',
        },
      ],
    }),
  ),
})

export const deleteApiCreditcontrolAccountsCreditAccountIdInvoicesInvoiceIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      creditAccountId: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('insert identifier here')),
      ),
      invoiceId: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('insert identifier here')),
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

export const postApiCreditcontrolAccountsCreditAccountIdInvoicesInvoiceIdPaymentsHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        creditAccountId: Schema.String.pipe(
          Schema.withDecodingDefaultType(Effect.succeed('isert indentifier here')),
        ),
        invoiceId: Schema.String.pipe(
          Schema.withDecodingDefaultType(Effect.succeed('insert identifier here')),
        ),
      }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        accept: Schema.String.pipe(
          Schema.withDecodingDefaultType(Effect.succeed('application/json')),
        ),
        'content-type': Schema.String.pipe(
          Schema.withDecodingDefaultType(Effect.succeed('application/json')),
        ),
      }),
    ),
    json: Schema.toStandardSchemaV1(
      Schema.Struct({
        value: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('example'))),
      }).annotate({ jsonSchemaExamples: [{ value: 'number (FULL invoice value [deprecated])' }] }),
    ),
  })

export const putApiCreditcontrolAccountsCreditAccountIdInvoicesInvoiceIdPostponementHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ creditAccountId: Schema.String, invoiceId: Schema.String }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        accept: Schema.String.pipe(
          Schema.withDecodingDefaultType(Effect.succeed('application/json')),
        ),
        'content-type': Schema.String.pipe(
          Schema.withDecodingDefaultType(Effect.succeed('application/json')),
        ),
      }),
    ),
    json: Schema.toStandardSchemaV1(
      Schema.Struct({ dueDays: Schema.String }).annotate({
        jsonSchemaExamples: [{ dueDays: 'number (integer)' }],
      }),
    ),
  })

export const getApiCreditcontrolAccountsCreditAccountIdStatementsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      creditAccountId: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('insert identifier here')),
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

export const putApiCreditcontrolAccountsCreditAccountIdStatementsStatementIdHandler = defineHandler(
  {
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        creditAccountId: Schema.String.pipe(
          Schema.withDecodingDefaultType(Effect.succeed('insert example here')),
        ),
        statementId: Schema.String.pipe(
          Schema.withDecodingDefaultType(Effect.succeed('insert example here')),
        ),
      }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        accept: Schema.String.pipe(
          Schema.withDecodingDefaultType(Effect.succeed('application/json')),
        ),
        'content-type': Schema.String.pipe(
          Schema.withDecodingDefaultType(Effect.succeed('application/json')),
        ),
      }),
    ),
    json: Schema.toStandardSchemaV1(
      Schema.Struct({
        value: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('-490.0'))),
      }).annotate({ jsonSchemaExamples: [{ value: '-number' }] }),
    ),
  },
)

export const putApiCreditcontrolAccountsCreditAccountIdToleranceHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      creditAccountId: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('insert identifier here')),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      accept: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
      'content-type': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      value: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(0.2))),
    }).annotate({ jsonSchemaExamples: [{ value: 0.2 }] }),
  ),
})

export const postApiCreditcontrolAccountsCreditAccountIdTransactionHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      creditAccountId: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('insert identifier here')),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      accept: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
      'content-type': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      expirationDate: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('1'))).annotate({
        description: 'date in ISO8601 (UTC) dateformat (optional default is 1(one) day)',
      }),
      installments: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('1'))),
      settle: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
      value: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('490.0'))),
    }).annotate({
      jsonSchemaExamples: [
        {
          expirationDate: 'date in ISO8601 (UTC) dateformat (optional default is 1(one) day)',
          installments: 'integer (optional default is 1)',
          settle: false,
          value: 'decimal (required)',
        },
      ],
    }),
  ),
})

export const putApiCreditcontrolAccountsCreditAccountIdTransactionsTransactionIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        creditAccountId: Schema.String.pipe(
          Schema.withDecodingDefaultType(Effect.succeed('insert identifier here')),
        ),
        transactionId: Schema.String.pipe(
          Schema.withDecodingDefaultType(Effect.succeed('insert identifier here')),
        ),
      }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        accept: Schema.String.pipe(
          Schema.withDecodingDefaultType(Effect.succeed('application/json')),
        ),
        'content-type': Schema.String.pipe(
          Schema.withDecodingDefaultType(Effect.succeed('application/json')),
        ),
      }),
    ),
    json: Schema.toStandardSchemaV1(
      Schema.Struct({
        expirationDate: Schema.String.pipe(
          Schema.withDecodingDefault(Effect.succeed('1')),
        ).annotate({
          description: 'date in ISO8601 (UTC) dateformat (optional default is 1(one) day)',
        }),
        installments: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('1'))),
        settle: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        value: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('20.0'))),
      }).annotate({
        jsonSchemaExamples: [
          {
            expirationDate: 'date in ISO8601 (UTC) dateformat (optional default is 1(one) day)',
            installments: 'integer (optional default is 1)',
            settle: false,
            value: 'decimal (required)',
          },
        ],
      }),
    ),
  })

export const deleteApiCreditcontrolAccountsCreditAccountIdTransactionsTransactionIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        creditAccountId: Schema.String.pipe(
          Schema.withDecodingDefaultType(Effect.succeed('insert identifier here')),
        ),
        transactionId: Schema.String.pipe(
          Schema.withDecodingDefaultType(Effect.succeed('insert identifier here')),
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

export const postApiCreditcontrolAccountsCreditAccountIdTransactionsTransactionIdRefundsHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        creditAccountId: Schema.String.pipe(
          Schema.withDecodingDefaultType(Effect.succeed('insert identifier here')),
        ),
        transactionId: Schema.String.pipe(
          Schema.withDecodingDefaultType(Effect.succeed('insert identifier here')),
        ),
      }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        accept: Schema.String.pipe(
          Schema.withDecodingDefaultType(Effect.succeed('application/json')),
        ),
        'content-type': Schema.String.pipe(
          Schema.withDecodingDefaultType(Effect.succeed('application/json')),
        ),
      }),
    ),
    json: Schema.toStandardSchemaV1(
      Schema.Struct({
        value: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('20'))),
      }).annotate({ jsonSchemaExamples: [{ value: 'decimal (required)' }] }),
    ),
    response: Schema.toStandardSchemaV1(
      Schema.Struct({ id: Schema.String, value: Schema.Number }).annotate({
        jsonSchemaExamples: [{ id: 'd7d135000a8347ec8b0a0f9edceccefd', value: 100 }],
      }),
    ),
  })

export const putApiCreditcontrolAccountsCreditAccountIdTransactionsTransactionIdSettlementHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        creditAccountId: Schema.String.pipe(
          Schema.withDecodingDefaultType(Effect.succeed('insert identifier here')),
        ),
        transactionId: Schema.String.pipe(
          Schema.withDecodingDefaultType(Effect.succeed('insert identifier here')),
        ),
      }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        accept: Schema.String.pipe(
          Schema.withDecodingDefaultType(Effect.succeed('application/json')),
        ),
        'content-type': Schema.String.pipe(
          Schema.withDecodingDefaultType(Effect.succeed('application/json')),
        ),
      }),
    ),
    json: Schema.toStandardSchemaV1(
      Schema.Struct({
        value: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('490.0'))),
      }).annotate({ jsonSchemaExamples: [{ value: 'decimal (required)' }] }),
    ),
    response: Schema.toStandardSchemaV1(
      Schema.Struct({ id: Schema.String, value: Schema.Number }).annotate({
        jsonSchemaExamples: [{ id: 'd7d135000a8347ec8b0a0f9edceccefd', value: 100 }],
      }),
    ),
  })

export const getApiCreditcontrolInvoicesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      from: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed(''))),
      to: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed(''))),
      createdDateFrom: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [''] })),
      createdDateTo: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [''] })),
      value: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(101.22))),
      status: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Paid'))),
      friendlyId: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('insert identifier here')),
      ),
      creditAccountId: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('B75F0'))),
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

export const getApiCreditcontrolStoreconfigHandler = defineHandler({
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

export const putApiCreditcontrolStoreconfigHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      accept: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
      'content-type': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      automaticCheckingAccountCreationEnabled: Schema.Boolean.pipe(
        Schema.withDecodingDefault(Effect.succeed(false)),
      ),
      dailyInterestRate: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('0.6'))),
      defaultCreditValue: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('150.0'))),
      invoicePostponementLimit: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('2'))),
      maxPostponementDays: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('3'))),
      maxPreAuthorizationGrowthRate: Schema.String.pipe(
        Schema.withDecodingDefault(Effect.succeed('0.1')),
      ),
      myCreditsEnabled: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
      notificationsSettings: Schema.Struct({
        daysAfter: Schema.Array(
          Schema.Struct({
            days: Schema.Number.check(Schema.isInt()).pipe(
              Schema.withDecodingDefault(Effect.succeed(0)),
            ),
            timeOfDay: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('12:00:00'))),
          }),
        ),
        daysPrior: Schema.Array(
          Schema.Struct({
            days: Schema.Number.check(Schema.isInt()).pipe(
              Schema.withDecodingDefault(Effect.succeed(1)),
            ),
            timeOfDay: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('16:00:00'))),
          }),
        ),
      }),
      postponementEnabled: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
      taxRate: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('0.4'))),
      toleranceEnabled: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
    }).annotate({
      jsonSchemaExamples: [
        {
          automaticCheckingAccountCreationEnabled: false,
          dailyInterestRate: 'number(percent 0.1=10%) (float)',
          defaultCreditValue: 'number (decimal)',
          invoicePostponementLimit: 'number (int)',
          maxPostponementDays: 'number (int',
          maxPreAuthorizationGrowthRate: 'number (percent 0.1=10%) (float)',
          myCreditsEnabled: false,
          postponementEnabled: false,
          taxRate: 'number(percent 0.1=10%) (float)',
          toleranceEnabled: false,
        },
      ],
    }),
  ),
})
