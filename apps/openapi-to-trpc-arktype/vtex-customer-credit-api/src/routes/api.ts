import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const apiRouter = t.router({
  getApiCreditcontrolAccounts: t.procedure
    .output(
      type({
        data: type(
          type({
            account: 'string',
            balance: 'number',
            creditLimit: 'number',
            description: 'string',
            document: 'string',
            documentType: 'string',
            email: 'string',
            lastUpdate: 'string',
          }),
        )
          .array()
          .describe(''),
        summary: type({ count: 'number.integer >= -2147483648 & number.integer <= 2147483647' }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiCreditcontrolAccounts: t.procedure
    .input(
      type({
        creditLimit: 'string',
        description: 'string',
        document: 'string',
        documentType: 'string',
        email: 'string',
        tolerance: 'string',
      }),
    )
    .output(type('string'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiCreditcontrolAccountsAccountId: t.procedure
    .input(
      type({
        accountId: 'string',
        'creditLimit?': type('number.integer').describe(
          "If the user don't set a credit limit, the system will define 100 for default",
        ),
        'document?': 'string',
        email: 'string',
        id: 'string',
      }),
    )
    .output(type('string'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCreditcontrolAccountsCreditAccountId: t.procedure
    .input(type({ creditAccountId: 'string' }))
    .output(
      type({
        account: 'string',
        balance: 'number',
        creditLimit: 'number',
        description: 'string',
        email: 'string',
        lastUpdate: 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiCreditcontrolAccountsCreditAccountId: t.procedure
    .input(type({ creditAccountId: 'string', description: 'string', email: 'string' }))
    .output(type('string'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiCreditcontrolAccountsCreditAccountId: t.procedure
    .input(
      type({
        creditAccountId: 'string',
        'document?': 'string',
        'documentType?': 'string',
        'email?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiCreditcontrolAccountsCreditAccountIdCreditlimit: t.procedure
    .input(type({ creditAccountId: 'string', value: 'number.integer' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiCreditcontrolAccountsCreditAccountIdHolders: t.procedure
    .input(type({ creditAccountId: 'string', claims: type({ email: 'string' }) }))
    .output(
      type({
        data: type(
          type({
            account: 'string',
            balance: 'number',
            creditLimit: 'number',
            description: 'string',
            document: 'string',
            documentType: 'string',
            email: 'string',
            lastUpdate: 'string',
          }),
        )
          .array()
          .describe(''),
        summary: type({ count: 'number.integer >= -2147483648 & number.integer <= 2147483647' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiCreditcontrolAccountsCreditAccountIdHoldersHolderId: t.procedure
    .input(type({ creditAccountId: 'string', holderId: 'string' }))
    .output(
      type({
        data: type(
          type({
            account: 'string',
            balance: 'number',
            creditLimit: 'number',
            description: 'string',
            document: 'string',
            documentType: 'string',
            email: 'string',
            lastUpdate: 'string',
          }),
        )
          .array()
          .describe(''),
        summary: type({ count: 'number.integer >= -2147483648 & number.integer <= 2147483647' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCreditcontrolAccountsCreditAccountIdInvoices: t.procedure
    .input(type({ creditAccountId: 'string' }))
    .output(
      type({
        data: type(
          type({
            checkingAccountId: 'string',
            createdAt: 'string',
            description: 'string',
            dueDate: 'string',
            id: 'string',
            observation: 'string',
            originalDueDate: 'string',
            paymentLink: 'string',
            status: 'string',
            updatedAt: 'string',
            value: 'number',
          }),
        )
          .array()
          .describe(''),
        summary: type({
          count: 'number.integer >= -2147483648 & number.integer <= 2147483647',
          total: 'number',
        }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCreditcontrolAccountsCreditAccountIdInvoicesInvoiceId: t.procedure
    .input(type({ creditAccountId: 'string', invoiceId: 'string' }))
    .output(
      type({
        checkingAccountId: 'string',
        createdAt: 'string',
        description: 'string',
        dueDate: 'string',
        id: 'string',
        observation: 'string',
        originalDueDate: 'string',
        paymentLink: 'string',
        status: 'string',
        updatedAt: 'string',
        value: 'number',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiCreditcontrolAccountsCreditAccountIdInvoicesInvoiceId: t.procedure
    .input(
      type({
        creditAccountId: 'string',
        invoiceId: 'string',
        'friendlyId?': 'string',
        observation: 'string',
        paymentLink: 'string',
        status: type('string').describe(
          "Invoice's status. It must be completed with &quot;Paid&quot;, &quot;Cancelled&quot; or &quot;Open&quot; value.",
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiCreditcontrolAccountsCreditAccountIdInvoicesInvoiceId: t.procedure
    .input(type({ creditAccountId: 'string', invoiceId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiCreditcontrolAccountsCreditAccountIdInvoicesInvoiceIdPayments: t.procedure
    .input(type({ creditAccountId: 'string', invoiceId: 'string', value: 'string' }))
    .output(type('string'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiCreditcontrolAccountsCreditAccountIdInvoicesInvoiceIdPostponement: t.procedure
    .input(type({ creditAccountId: 'string', invoiceId: 'string', dueDays: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCreditcontrolAccountsCreditAccountIdStatements: t.procedure
    .input(type({ creditAccountId: 'string' }))
    .output(
      type({
        currentBalance: 'number',
        intervalBalance: 'number',
        previousBalance: 'number',
        statements: type(type({ date: 'string', description: 'string', value: 'number' }))
          .array()
          .describe(''),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiCreditcontrolAccountsCreditAccountIdStatementsStatementId: t.procedure
    .input(type({ creditAccountId: 'string', statementId: 'string', value: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiCreditcontrolAccountsCreditAccountIdTolerance: t.procedure
    .input(type({ creditAccountId: 'string', value: 'number' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiCreditcontrolAccountsCreditAccountIdTransaction: t.procedure
    .input(
      type({
        creditAccountId: 'string',
        expirationDate: type('string').describe(
          'date in ISO8601 (UTC) dateformat (optional default is 1(one) day)',
        ),
        installments: 'string',
        settle: 'boolean',
        value: 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiCreditcontrolAccountsCreditAccountIdTransactionsTransactionId: t.procedure
    .input(
      type({
        creditAccountId: 'string',
        transactionId: 'string',
        expirationDate: type('string').describe(
          'date in ISO8601 (UTC) dateformat (optional default is 1(one) day)',
        ),
        installments: 'string',
        settle: 'boolean',
        value: 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiCreditcontrolAccountsCreditAccountIdTransactionsTransactionId: t.procedure
    .input(type({ creditAccountId: 'string', transactionId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiCreditcontrolAccountsCreditAccountIdTransactionsTransactionIdRefunds: t.procedure
    .input(type({ creditAccountId: 'string', transactionId: 'string', value: 'string' }))
    .output(type({ id: 'string', value: 'number' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiCreditcontrolAccountsCreditAccountIdTransactionsTransactionIdSettlement: t.procedure
    .input(type({ creditAccountId: 'string', transactionId: 'string', value: 'string' }))
    .output(type({ id: 'string', value: 'number' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCreditcontrolInvoices: t.procedure
    .input(
      type({
        'from?': 'string',
        'to?': 'string',
        'createdDateFrom?': 'string',
        'createdDateTo?': 'string',
        'value?': 'number',
        'status?': 'string',
        'friendlyId?': 'string',
        'creditAccountId?': 'string',
      }),
    )
    .output(
      type({
        data: type(
          type({
            checkingAccountId: 'string',
            createdAt: 'string',
            description: 'string',
            dueDate: 'string',
            id: 'string',
            observation: 'string | null',
            originalDueDate: 'string',
            paymentLink: 'string | null',
            status: 'string',
            updatedAt: 'string',
            value: 'number',
          }),
        )
          .array()
          .describe(''),
        summary: type({
          count: 'number.integer >= -2147483648 & number.integer <= 2147483647',
          total: 'number',
        }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCreditcontrolStoreconfig: t.procedure
    .output(
      type({
        dailyInterestRate: 'number',
        invoicePostponementLimit: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        taxRate: 'number',
        tolerancePercent: 'number',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiCreditcontrolStoreconfig: t.procedure
    .input(
      type({
        automaticCheckingAccountCreationEnabled: 'boolean',
        dailyInterestRate: 'string',
        defaultCreditValue: 'string',
        invoicePostponementLimit: 'string',
        maxPostponementDays: 'string',
        maxPreAuthorizationGrowthRate: 'string',
        myCreditsEnabled: 'boolean',
        'notificationsSettings?': type({
          'daysAfter?': type(type({ days: 'number.integer', timeOfDay: 'string' })).array(),
          'daysPrior?': type(type({ days: 'number.integer', timeOfDay: 'string' })).array(),
        }),
        postponementEnabled: 'boolean',
        taxRate: 'string',
        toleranceEnabled: 'boolean',
      }),
    )
    .output(
      type({
        dailyInterestRate: 'number',
        invoicePostponementLimit: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        taxRate: 'number',
        tolerancePercent: 'number',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
