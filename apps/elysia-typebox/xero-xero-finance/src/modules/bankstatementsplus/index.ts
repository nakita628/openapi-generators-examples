import { Elysia } from 'elysia'
import {
  BankStatementAccountingResponseSchema,
  BankTransactionResponseSchema,
  ContactResponseSchema,
  CreditNoteResponseSchema,
  InvoiceResponseSchema,
  LineItemResponseSchema,
  OverpaymentResponseSchema,
  PaymentResponseSchema,
  PrepaymentResponseSchema,
  ProblemSchema,
  ProblemTypeSchema,
  StatementLineResponseSchema,
  StatementResponseSchema,
} from '../../components/schemas'
import { BankstatementsplusModel } from './model'

export const bankstatementsplus = new Elysia()
  .model({
    BankStatementAccountingResponse: BankStatementAccountingResponseSchema,
    BankTransactionResponse: BankTransactionResponseSchema,
    ContactResponse: ContactResponseSchema,
    CreditNoteResponse: CreditNoteResponseSchema,
    InvoiceResponse: InvoiceResponseSchema,
    LineItemResponse: LineItemResponseSchema,
    OverpaymentResponse: OverpaymentResponseSchema,
    PaymentResponse: PaymentResponseSchema,
    PrepaymentResponse: PrepaymentResponseSchema,
    Problem: ProblemSchema,
    ProblemType: ProblemTypeSchema,
    StatementLineResponse: StatementLineResponseSchema,
    StatementResponse: StatementResponseSchema,
  })
  .get('/BankStatementsPlus/statements', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: BankstatementsplusModel.getBankStatementAccountingQuery,
    headers: BankstatementsplusModel.getBankStatementAccountingHeaders,
    response: { 200: 'BankStatementAccountingResponse', 400: 'Problem' },
    detail: {
      tags: ['Finance'],
      summary: 'Get Bank Statement Accounting',
      description:
        "For lenders that prefer using bank statement data as the source of truth.  We provide a data point that will allow access to customer bank statements, plus for reconciled bank transactions the matching accounting, invoice and billing data as well.  As customers reconcile bank statements to invoices and bills, this transaction detail will provide valuable insight for lender's assessment measures. ",
      operationId: 'getBankStatementAccounting',
      security: [{ OAuth2: ['finance.bankstatementsplus.read'] }],
    },
  })
