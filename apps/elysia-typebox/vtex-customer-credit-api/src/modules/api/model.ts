import { t, type UnwrapSchema } from 'elysia'

export const ApiModel = {
  SearchallaccountsHeaders: t.Object({
    'content-type': t.String({ default: 'application/json' }),
    accept: t.String({ default: 'application/json' }),
  }),
  OpenanAccountHeaders: t.Object({
    accept: t.String({ default: 'application/json' }),
    'content-type': t.String({ default: 'application/json' }),
  }),
  OpenanAccountBody: t.Object(
    {
      creditLimit: t.String({ default: '500' }),
      description: t.String({ default: 'example' }),
      document: t.String({ default: '99999999999' }),
      documentType: t.String({ default: 'CPF' }),
      email: t.String({ default: 'email@domain.com' }),
      tolerance: t.String({ default: '1' }),
    },
    {
      example: {
        creditLimit: 'number',
        description: 'description',
        document: 'number',
        documentType: 'CPF ou CNPJ ou Other',
        email: 'email',
        tolerance: '1 is 100%',
      },
      title: 'OpenanAccountRequest',
    },
  ),
  OpenorChangeAccountParams: t.Object({
    creditAccountId: t.String({ default: 'insert identifier here' }),
  }),
  OpenorChangeAccountHeaders: t.Object({
    accept: t.String({ default: 'application/json' }),
    'content-type': t.String({ default: 'application/json' }),
  }),
  OpenorChangeAccountBody: t.Object(
    {
      creditLimit: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          description:
            "If the user don't set a credit limit, the system will define 100 for default",
          default: '100.0',
        }),
      ),
      document: t.Optional(t.String({ default: '00221292404' })),
      email: t.String({ default: 'email@email.com' }),
      id: t.String({ default: 'teste' }),
    },
    { example: { creditLimit: 'number', email: 'email' }, title: 'OpenorChangeAccountRequest' },
  ),
  RetrieveaAccountbyIdParams: t.Object({
    creditAccountId: t.String({ default: 'insert identifier here' }),
  }),
  RetrieveaAccountbyIdHeaders: t.Object({
    'content-type': t.String({ default: 'application/json' }),
    accept: t.String({ default: 'application/json' }),
  }),
  UpdateemailanddescriptionofaaccountParams: t.Object({
    creditAccountId: t.String({ default: 'insert identifier here' }),
  }),
  UpdateemailanddescriptionofaaccountHeaders: t.Object({
    accept: t.String({ default: 'application/json' }),
    'content-type': t.String({ default: 'application/json' }),
  }),
  UpdateemailanddescriptionofaaccountBody: t.Object(
    {
      description: t.String({ default: 'example' }),
      email: t.String({ default: 'email@domain.com' }),
    },
    {
      example: { description: 'string', email: 'email' },
      title: 'UpdateemailanddescriptionofaaccountRequest',
    },
  ),
  CloseanAccountParams: t.Object({
    creditAccountId: t.String({ default: 'insert identifier here' }),
  }),
  CloseanAccountHeaders: t.Object({
    accept: t.String({ default: 'application/json' }),
    'content-type': t.String({ default: 'application/json' }),
  }),
  CloseanAccountBody: t.Object(
    {
      document: t.Optional(t.String({ default: '99999999999' })),
      documentType: t.Optional(t.String({ default: 'CPF' })),
      email: t.Optional(t.String({ default: 'email@domain.com' })),
    },
    {
      example: { document: 'number', documentType: 'CPF ou CNPJ ou Other', email: 'email' },
      title: 'CloseanAccountRequest',
    },
  ),
  ChangecreditlimitofanAccountParams: t.Object({
    creditAccountId: t.String({ default: 'insert identifier here' }),
  }),
  ChangecreditlimitofanAccountHeaders: t.Object({
    accept: t.String({ default: 'application/json' }),
    'content-type': t.String({ default: 'application/json' }),
  }),
  ChangecreditlimitofanAccountBody: t.Object(
    { value: t.Integer({ format: 'number', maximum: 9007199254740991, default: '500.0' }) },
    { example: { value: 10000 }, title: 'ChangecreditlimitofanAccountRequest' },
  ),
  AddanaccountHolderParams: t.Object({
    creditAccountId: t.String({ default: 'insert identifier here' }),
  }),
  AddanaccountHolderHeaders: t.Object({
    accept: t.String({ default: 'application/json' }),
    'content-type': t.String({ default: 'application/json' }),
  }),
  AddanaccountHolderBody: t.Object(
    {
      claims: t.Object(
        { email: t.String({ default: 'email@domain.com' }) },
        { example: { email: 'USER-EMAIL' }, title: 'Claims' },
      ),
    },
    { example: { claims: { email: 'USER-EMAIL' } }, title: 'AddanaccountHolderRequest' },
  ),
  DeleteanaccountholderParams: t.Object({
    creditAccountId: t.String({ default: 'insert identifier here' }),
    holderId: t.String({ default: 'insert identifier here' }),
  }),
  DeleteanaccountholderHeaders: t.Object({
    'content-type': t.String({ default: 'application/json' }),
    accept: t.String({ default: 'application/json' }),
  }),
  SearchallinvoicesofaAccountParams: t.Object({
    creditAccountId: t.String({ default: 'insert identifier here' }),
  }),
  SearchallinvoicesofaAccountHeaders: t.Object({
    'content-type': t.String({ default: 'application/json' }),
    accept: t.String({ default: 'application/json' }),
  }),
  RetrieveInvoicebyIdParams: t.Object({
    creditAccountId: t.String({ default: 'insert identifier here' }),
    invoiceId: t.String({ default: 'insert identifier here' }),
  }),
  RetrieveInvoicebyIdHeaders: t.Object({
    'content-type': t.String({ default: 'application/json' }),
    accept: t.String({ default: 'application/json' }),
  }),
  ChangeInvoiceParams: t.Object({
    creditAccountId: t.String({ default: 'insert identifier here' }),
    invoiceId: t.String({ default: 'insert identifier here' }),
  }),
  ChangeInvoiceQuery: t.Object({
    friendlyId: t.Optional(t.String({ default: 'insert identifier here' })),
  }),
  ChangeInvoiceHeaders: t.Object({
    accept: t.String({ default: 'application/json' }),
    'content-type': t.String({ default: 'application/json' }),
  }),
  ChangeInvoiceBody: t.Object(
    {
      observation: t.String({ default: 'example' }),
      paymentLink: t.String({ default: 'example' }),
      status: t.String({
        description:
          "Invoice's status. It must be completed with &quot;Paid&quot;, &quot;Cancelled&quot; or &quot;Open&quot; value.",
        default: 'Paid',
      }),
    },
    {
      example: {
        observation: 'string (optional)',
        paymentLink: 'string (URL) (optional)',
        status: 'string',
      },
      title: 'ChangeInvoiceRequest',
    },
  ),
  CancelInvoiceParams: t.Object({
    creditAccountId: t.String({ default: 'insert identifier here' }),
    invoiceId: t.String({ default: 'insert identifier here' }),
  }),
  CancelInvoiceHeaders: t.Object({
    'content-type': t.String({ default: 'application/json' }),
    accept: t.String({ default: 'application/json' }),
  }),
  MarkaninvoiceasPaidParams: t.Object({
    creditAccountId: t.String({ default: 'isert indentifier here' }),
    invoiceId: t.String({ default: 'insert identifier here' }),
  }),
  MarkaninvoiceasPaidHeaders: t.Object({
    accept: t.String({ default: 'application/json' }),
    'content-type': t.String({ default: 'application/json' }),
  }),
  MarkaninvoiceasPaidBody: t.Object(
    { value: t.String({ default: 'example' }) },
    {
      example: { value: 'number (FULL invoice value [deprecated])' },
      title: 'MarkaninvoiceasPaidRequest',
    },
  ),
  PostponeaninvoiceParams: t.Object({ creditAccountId: t.String(), invoiceId: t.String() }),
  PostponeaninvoiceHeaders: t.Object({
    accept: t.String({ default: 'application/json' }),
    'content-type': t.String({ default: 'application/json' }),
  }),
  PostponeaninvoiceBody: t.Object(
    { dueDays: t.String() },
    { example: { dueDays: 'number (integer)' }, title: 'PostponeaninvoiceRequest' },
  ),
  AccountstatementsParams: t.Object({
    creditAccountId: t.String({ default: 'insert identifier here' }),
  }),
  AccountstatementsHeaders: t.Object({
    'content-type': t.String({ default: 'application/json' }),
    accept: t.String({ default: 'application/json' }),
  }),
  DecreasebalanceofanaccountParams: t.Object({
    creditAccountId: t.String({ default: 'insert example here' }),
    statementId: t.String({ default: 'insert example here' }),
  }),
  DecreasebalanceofanaccountHeaders: t.Object({
    accept: t.String({ default: 'application/json' }),
    'content-type': t.String({ default: 'application/json' }),
  }),
  DecreasebalanceofanaccountBody: t.Object(
    { value: t.String({ default: '-490.0' }) },
    { example: { value: '-number' }, title: 'DecreasebalanceofanaccountRequest' },
  ),
  ChangetoleranceofanaccountParams: t.Object({
    creditAccountId: t.String({ default: 'insert identifier here' }),
  }),
  ChangetoleranceofanaccountHeaders: t.Object({
    accept: t.String({ default: 'application/json' }),
    'content-type': t.String({ default: 'application/json' }),
  }),
  ChangetoleranceofanaccountBody: t.Object(
    { value: t.Number({ default: 0.2 }) },
    { example: { value: 0.2 }, title: 'ChangetoleranceofanaccountRequest' },
  ),
  CreateaPreAuthorizationParams: t.Object({
    creditAccountId: t.String({ default: 'insert identifier here' }),
  }),
  CreateaPreAuthorizationHeaders: t.Object({
    accept: t.String({ default: 'application/json' }),
    'content-type': t.String({ default: 'application/json' }),
  }),
  CreateaPreAuthorizationBody: t.Object(
    {
      expirationDate: t.String({
        description: 'date in ISO8601 (UTC) dateformat (optional default is 1(one) day)',
        default: '1',
      }),
      installments: t.String({ default: '1' }),
      settle: t.Boolean({ default: false }),
      value: t.String({ default: '490.0' }),
    },
    {
      example: {
        expirationDate: 'date in ISO8601 (UTC) dateformat (optional default is 1(one) day)',
        installments: 'integer (optional default is 1)',
        settle: false,
        value: 'decimal (required)',
      },
      title: 'CreateaPreAuthorizationRequest',
    },
  ),
  CreateaPreAuthorizationUsingidParams: t.Object({
    creditAccountId: t.String({ default: 'insert identifier here' }),
    transactionId: t.String({ default: 'insert identifier here' }),
  }),
  CreateaPreAuthorizationUsingidHeaders: t.Object({
    accept: t.String({ default: 'application/json' }),
    'content-type': t.String({ default: 'application/json' }),
  }),
  CreateaPreAuthorizationUsingidBody: t.Object(
    {
      expirationDate: t.String({
        description: 'date in ISO8601 (UTC) dateformat (optional default is 1(one) day)',
        default: '1',
      }),
      installments: t.String({ default: '1' }),
      settle: t.Boolean({ default: false }),
      value: t.String({ default: '20.0' }),
    },
    {
      example: {
        expirationDate: 'date in ISO8601 (UTC) dateformat (optional default is 1(one) day)',
        installments: 'integer (optional default is 1)',
        settle: false,
        value: 'decimal (required)',
      },
      title: '',
    },
  ),
  CancelaPreAuthorizationParams: t.Object({
    creditAccountId: t.String({ default: 'insert identifier here' }),
    transactionId: t.String({ default: 'insert identifier here' }),
  }),
  CancelaPreAuthorizationHeaders: t.Object({
    'content-type': t.String({ default: 'application/json' }),
    accept: t.String({ default: 'application/json' }),
  }),
  PartialorTotalRefundaSettlementParams: t.Object({
    creditAccountId: t.String({ default: 'insert identifier here' }),
    transactionId: t.String({ default: 'insert identifier here' }),
  }),
  PartialorTotalRefundaSettlementHeaders: t.Object({
    accept: t.String({ default: 'application/json' }),
    'content-type': t.String({ default: 'application/json' }),
  }),
  PartialorTotalRefundaSettlementBody: t.Object(
    { value: t.String({ default: '20' }) },
    { example: { value: 'decimal (required)' }, title: 'PartialorTotalRefundaSettlementRequest' },
  ),
  PartialorTotalRefundaSettlementResponse200: t.Object(
    { id: t.String(), value: t.Number() },
    {
      example: { id: 'd7d135000a8347ec8b0a0f9edceccefd', value: 100 },
      title:
        'ThisoperationcausesthecreationofNinvoices,whereNisthenumberofinstallments.Thefirstinvoicewillhaveaduedatewith30daysandthenextinvoiceswillhaveaduedate30daysawayfrompreviousinvoice.',
    },
  ),
  CreateorUpdateSettlementParams: t.Object({
    creditAccountId: t.String({ default: 'insert identifier here' }),
    transactionId: t.String({ default: 'insert identifier here' }),
  }),
  CreateorUpdateSettlementHeaders: t.Object({
    accept: t.String({ default: 'application/json' }),
    'content-type': t.String({ default: 'application/json' }),
  }),
  CreateorUpdateSettlementBody: t.Object(
    { value: t.String({ default: '490.0' }) },
    { example: { value: 'decimal (required)' }, title: 'CreateorUpdateSettlementRequest' },
  ),
  CreateorUpdateSettlementResponse200: t.Object(
    { id: t.String(), value: t.Number() },
    {
      example: { id: 'd7d135000a8347ec8b0a0f9edceccefd', value: 100 },
      title:
        'ThisoperationcausesthecreationofNinvoices,whereNisthenumberofinstallments.Thefirstinvoicewillhaveaduedatewith30daysandthenextinvoiceswillhaveaduedate30daysawayfrompreviousinvoice.',
    },
  ),
  SearchallinvoicesQuery: t.Object({
    from: t.Optional(t.String({ default: '' })),
    to: t.Optional(t.String({ default: '' })),
    createdDateFrom: t.Optional(t.String({ example: '' })),
    createdDateTo: t.Optional(t.String({ example: '' })),
    value: t.Optional(t.Number({ default: '101.22' })),
    status: t.Optional(t.String({ default: 'Paid' })),
    friendlyId: t.Optional(t.String({ default: 'insert identifier here' })),
    creditAccountId: t.Optional(t.String({ default: 'B75F0' })),
  }),
  SearchallinvoicesHeaders: t.Object({
    'content-type': t.String({ default: 'application/json' }),
    accept: t.String({ default: 'application/json' }),
  }),
  RetrievestoreconfigurationHeaders: t.Object({
    'content-type': t.String({ default: 'application/json' }),
    accept: t.String({ default: 'application/json' }),
  }),
  CreateorchangestoreconfigurationHeaders: t.Object({
    accept: t.String({ default: 'application/json' }),
    'content-type': t.String({ default: 'application/json' }),
  }),
  CreateorchangestoreconfigurationBody: t.Object(
    {
      automaticCheckingAccountCreationEnabled: t.Boolean({ default: false }),
      dailyInterestRate: t.String({ default: '0.6' }),
      defaultCreditValue: t.String({ default: '150.0' }),
      invoicePostponementLimit: t.String({ default: '2' }),
      maxPostponementDays: t.String({ default: '3' }),
      maxPreAuthorizationGrowthRate: t.String({ default: '0.1' }),
      myCreditsEnabled: t.Boolean({ default: true }),
      notificationsSettings: t.Optional(
        t.Object({
          daysAfter: t.Optional(
            t.Array(
              t.Object({
                days: t.Integer({ maximum: 9007199254740991, default: '0' }),
                timeOfDay: t.String({ default: '12:00:00' }),
              }),
            ),
          ),
          daysPrior: t.Optional(
            t.Array(
              t.Object({
                days: t.Integer({ maximum: 9007199254740991, default: 1 }),
                timeOfDay: t.String({ default: '16:00:00' }),
              }),
            ),
          ),
        }),
      ),
      postponementEnabled: t.Boolean({ default: false }),
      taxRate: t.String({ default: '0.4' }),
      toleranceEnabled: t.Boolean({ default: true }),
    },
    {
      example: {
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
      title: 'CreateorchangestoreconfigurationRequest',
    },
  ),
} as const

export type ApiModel = { [k in keyof typeof ApiModel]: UnwrapSchema<(typeof ApiModel)[k]> }
