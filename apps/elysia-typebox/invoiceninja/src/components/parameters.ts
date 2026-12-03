import { t } from 'elysia'

export const XAPISECRETParamsSchema = t.String({ example: 'password' })

export const XRequestedWithParamsSchema = t.String({ example: 'XMLHttpRequest' })

export const XAPITOKENParamsSchema = t.String({ example: 'TOKEN' })

export const XAPIPASSWORDParamsSchema = t.String({ example: 'supersecretpassword' })

export const BankIntegrationIncludeParamsSchema = t.String()

export const ClientIncludeParamsSchema = t.String()

export const ActivityIncludeParamsSchema = t.String()

export const LoginIncludeParamsSchema = t.String()

export const PerPageMetaParamsSchema = t.Integer({ maximum: 9007199254740991, example: 20 })

export const PageMetaParamsSchema = t.Integer({ maximum: 9007199254740991, example: 1 })

export const IncludeParamsSchema = t.String({ example: 'first_load' })

export const IncludeStaticParamsSchema = t.String({ example: 'include_static=true' })

export const ClearCacheParamsSchema = t.String({ example: 'clear_cache=true' })

export const IndexParamsSchema = t.String({ example: 'user' })

export const ApiVersionParamsSchema = t.Number({ example: 1 })

export const SortClientsParamsSchema = t.Array(t.String(), {
  example: ['name|desc', 'balance|asc'],
})

export const SortInvoicesParamsSchema = t.Array(t.String(), {
  example: ['number|asc', 'balance|desc'],
})

export const SortQuotesParamsSchema = t.Array(t.String(), { example: ['number|asc', 'id|desc'] })

export const SortPaymentsParamsSchema = t.Array(t.String(), {
  example: ['date|desc', 'amount|asc'],
})

export const SortProductsParamsSchema = t.Array(t.String(), {
  example: ['product_key|asc', 'id|desc'],
})

export const SortRecurringInvoicesParamsSchema = t.Array(t.String(), {
  example: ['number|asc', 'next_send_date|desc'],
})

export const SortLocationsParamsSchema = t.Array(t.String(), { example: ['name|desc'] })

export const SortProjectsParamsSchema = t.Array(t.String(), {
  example: ['name|asc', 'due_date|desc'],
})

export const SortCreditsParamsSchema = t.Array(t.String(), {
  example: ['number|asc', 'balance|desc'],
})

export const SortVendorsParamsSchema = t.Array(t.String(), { example: ['name|asc', 'id|desc'] })

export const SortTasksParamsSchema = t.Array(t.String(), { example: ['due_date|asc', 'id|desc'] })

export const SortPurchaseOrdersParamsSchema = t.Array(t.String(), {
  example: ['number|asc', 'date|desc'],
})

export const SortBankIntegrationsParamsSchema = t.Array(t.String(), { example: ['id|desc'] })

export const SortBankTransactionsParamsSchema = t.Array(t.String(), {
  example: ['date|desc', 'amount|asc'],
})

export const SortBankTransactionRulesParamsSchema = t.Array(t.String(), { example: ['id|desc'] })

export const SortCompanyGatewaysParamsSchema = t.Array(t.String(), { example: ['label|asc'] })

export const SortDesignsParamsSchema = t.Array(t.String(), { example: ['name|asc'] })

export const SortDocumentsParamsSchema = t.Array(t.String(), { example: ['created_at|desc'] })

export const SortExpenseCategoriesParamsSchema = t.Array(t.String(), { example: ['name|asc'] })

export const SortExpensesParamsSchema = t.Array(t.String(), {
  example: ['date|desc', 'amount|asc'],
})

export const SortGroupSettingsParamsSchema = t.Array(t.String(), { example: ['id|desc'] })

export const SortPaymentTermsParamsSchema = t.Array(t.String(), { example: ['number_of_days|asc'] })

export const SortRecurringExpensesParamsSchema = t.Array(t.String(), {
  example: ['next_send_date|asc'],
})

export const SortRecurringQuotesParamsSchema = t.Array(t.String(), { example: ['number|asc'] })

export const SortSubscriptionsParamsSchema = t.Array(t.String(), { example: ['created_at|desc'] })

export const SortSystemLogsParamsSchema = t.Array(t.String(), { example: ['created_at|desc'] })

export const SortTaskStatusesParamsSchema = t.Array(t.String(), { example: ['sort_order|asc'] })

export const SortTaxRatesParamsSchema = t.Array(t.String(), { example: ['name|asc'] })

export const SortTokensParamsSchema = t.Array(t.String(), { example: ['name|asc'] })

export const SortUsersParamsSchema = t.Array(t.String(), {
  example: ['first_name|asc', 'email|asc'],
})

export const SortWebhooksParamsSchema = t.Array(t.String(), { example: ['created_at|desc'] })

export const StatusParamsSchema = t.String()

export const ClientIdParamsSchema = t.String()

export const CreatedAtParamsSchema = t.Integer({ maximum: 9007199254740991 })

export const UpdatedAtParamsSchema = t.Integer({ maximum: 9007199254740991 })

export const IsDeletedParamsSchema = t.Boolean()

export const VendorIdParamsSchema = t.String()

export const FilterDeletedClientsParamsSchema = t.String()
