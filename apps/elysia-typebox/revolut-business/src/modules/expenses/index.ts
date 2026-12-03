import { Elysia, t } from 'elysia'
import {
  AmountSchema,
  CategorySchema,
  CurrencySchema,
  ErrorSchema,
  ExpenseSchema,
  ExpenseSplitSchema,
  ExpenseStateSchema,
  ExpenseTransactionTypeSchema,
  ExpensesSchema,
  LabelGroupSchema,
  TaxRateSchema,
} from '../../components/schemas'
import { ExpensesModel } from './model'

export const expenses = new Elysia()
  .model({
    Amount: AmountSchema,
    Category: CategorySchema,
    Currency: CurrencySchema,
    Error: ErrorSchema,
    Expense: ExpenseSchema,
    ExpenseSplit: ExpenseSplitSchema,
    ExpenseState: ExpenseStateSchema,
    ExpenseTransactionType: ExpenseTransactionTypeSchema,
    Expenses: ExpensesSchema,
    LabelGroup: LabelGroupSchema,
    TaxRate: TaxRateSchema,
  })
  .get('/expenses', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ExpensesModel.getExpensesQuery,
    headers: ExpensesModel.getExpensesHeaders,
    response: { 200: 'Expenses', 400: 'Error', 403: 'Error', 422: 'Error', default: 'Error' },
    detail: {
      tags: ['Expenses'],
      summary: 'Retrieve a list of expenses',
      description:
        "Get all your expenses, or use the query parameters to filter the results.\n\nThe expenses are sorted by the `expense_date` value in reverse chronological order, and they're **paginated**.\nThe maximum number of expenses returned per page is specified by the `count` parameter.\nTo get the next page of results, make a new request and use the `expense_date` value from the last item of the previous page as the value for the `to` parameter.\n\nThe data enriched by the user, for example, VAT and cost centre, is returned under `splits[].tax_rate` and `splits[].labels`, respectively.\n\n:::note\n- The API returns a maximum of 500 expenses per request.\n- This feature is not available in Sandbox.\n:::\n\nFor more information, see the guides: [Retrieve expenses and receipts](https://developer.revolut.com/docs/guides/manage-accounts/accounts-and-transactions/retrieve-expenses).\n\n### Required API key permissions\nTo call this endpoint, your API key must have the following permissions (scopes):\n\n| Product | Resource | Permission | Mapped scope |\n|---------|----------|-------------|--------------|\n| **Expenses** | Expenses | Read | `expenses:read` |\n\nFor more information, see: [Authentication](https://developer.revolut.com/docs/api/business#authentication).",
      operationId: 'getExpenses',
      security: [{ ApiKey: [] }, { AccessToken: ['READ'] }],
    },
  })
  .get('/expenses/:expense_id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ExpensesModel.getExpenseParams,
    headers: ExpensesModel.getExpenseHeaders,
    response: {
      200: 'Expense',
      400: 'Error',
      403: 'Error',
      404: 'Error',
      422: 'Error',
      default: 'Error',
    },
    detail: {
      tags: ['Expenses'],
      summary: 'Retrieve an expense',
      description:
        'Get the information about a specific expense by ID.\n\nThe data enriched by the user, for example, VAT and cost centre, is returned under `splits[].tax_rate` and `splits[].labels`, respectively.\n\n:::note\nThis feature is not available in Sandbox.\n:::\n\nFor more information, see the guides: [Retrieve expenses and receipts](https://developer.revolut.com/docs/guides/manage-accounts/accounts-and-transactions/retrieve-expenses).\n\n### Required API key permissions\nTo call this endpoint, your API key must have the following permissions (scopes):\n\n| Product | Resource | Permission | Mapped scope |\n|---------|----------|-------------|--------------|\n| **Expenses** | Expenses | Read | `expenses:read` |\n\nFor more information, see: [Authentication](https://developer.revolut.com/docs/api/business#authentication).',
      operationId: 'getExpense',
      security: [{ ApiKey: [] }, { AccessToken: ['READ'] }],
    },
  })
  .get('/expenses/:expense_id/receipts/:receipt_id/content', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ExpensesModel.getExpenseReceiptParams,
    headers: ExpensesModel.getExpenseReceiptHeaders,
    response: {
      200: t.Void(),
      400: 'Error',
      403: 'Error',
      404: 'Error',
      422: 'Error',
      default: 'Error',
    },
    detail: {
      tags: ['Expenses'],
      summary: 'Retrieve a receipt related to an expense',
      description:
        "Get the receipt related to an expense by providing the receipt's ID.\n\n:::note\nThis feature is not available in Sandbox.\n:::\n\nFor more information, see the guides: [Retrieve expenses and receipts](https://developer.revolut.com/docs/guides/manage-accounts/accounts-and-transactions/retrieve-expenses).\n\n### Required API key permissions\nTo call this endpoint, your API key must have the following permissions (scopes):\n\n| Product | Resource | Permission | Mapped scope |\n|---------|----------|-------------|--------------|\n| **Expenses** | Expenses | Read | `expenses:read` |\n\nFor more information, see: [Authentication](https://developer.revolut.com/docs/api/business#authentication).",
      operationId: 'getExpenseReceipt',
      security: [{ ApiKey: [] }, { AccessToken: ['READ'] }],
    },
  })
