import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import {
  GenericReportSchemaSchema,
  GroupSettingSchema,
  TaskSchedulerSchemaSchema,
  TaskStatusSchema,
  TaxRateSchema,
  WebhookSchema,
  TaskRequestSchema,
  LocationRequestSchema,
  QuoteRequestSchema,
  ClientGatewayTokenRequestSchema,
  ExpenseCategorySchema,
  ChartForecastRequestSchema,
  DesignDefaultRequestSchema,
  InvoiceRequestSchema,
  ProductRequestSchema,
  BankIntegrationSchema,
  CompanyTokenSchema,
  DocumentBulkRequestSchema,
  VendorRequestSchema,
  CompanyRequestSchema,
  PurchaseOrderRequestSchema,
  PaymentSchema,
  SubscriptionSchema,
  TaxRateRequestSchema,
  DesignSchema,
  ClientRequestSchema,
  ChartDateRequestSchema,
  PaymentTermSchema,
  GenericBulkActionSchema,
  BankTransactionRuleSchema,
  TagRequestSchema,
  TagBulkActionSchema,
  ProjectBurnupRequestSchema,
  RecurringInvoiceRequestSchema,
  PaymentRequestSchema,
  RecurringQuoteSchema,
  BankTransactionSchema,
  ProjectRequestSchema,
  ProductBulkActionSchema,
  CompanyGatewaySchema,
  CreditRequestSchema,
  UserRequestSchema,
  ExpenseRequestSchema,
  InvoicePaymentScheduleRequestSchema,
  TaskSortRequestSchema,
  RecurringExpenseRequestSchema,
  DocumentUpdateRequestSchema,
  EntityEmailHistoryRequestSchema,
} from '../components'

export const apiHandler = new Hono()
  .post(
    '/api/v1/login',
    sValidator(
      'query',
      type({ 'include?': 'string', 'include_static?': 'string', 'clear_cache?': 'string' }),
    ),
    sValidator(
      'header',
      type({ 'x-api-secret?': 'string', 'x-api-token': 'string', 'x-requested-with': 'string' }),
    ),
    sValidator(
      'json',
      type({
        email: type('string').describe('The users email address.'),
        'password?': type('string').describe(
          'The user password. Optional when performing passkey passwordless login.',
        ),
        'one_time_password?': type('string').describe('The one time password if 2FA is enabled'),
        'passkey_challenge_token?': type('string').describe(
          'Challenge token returned by passkey login options or second-factor challenge.',
        ),
        'passkey_authentication?': type('unknown').describe('WebAuthn assertion payload.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/activities',
    sValidator(
      'query',
      type({
        'include?': 'string',
        'index?': 'string',
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('header', type({ 'x-api-token': 'string', 'x-requested-with': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/activities/download_entity/:activity_id',
    sValidator('param', type({ activity_id: 'string' })),
    sValidator('query', type({ 'include?': 'string' })),
    sValidator('header', type({ 'x-api-token': 'string', 'x-requested-with': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/activities/entity',
    sValidator('header', type({ 'x-api-token': 'string', 'x-requested-with': 'string' })),
    sValidator('json', type({})),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/activities/notes',
    sValidator('header', type({ 'x-api-token': 'string', 'x-requested-with': 'string' })),
    sValidator('json', type({})),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/v1/passkeys/login/options', sValidator('json', type({ email: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v1/settings/passkeys',
    sValidator('header', type({ 'x-api-token': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/settings/passkeys',
    sValidator('header', type({ 'x-api-token': 'string' })),
    sValidator(
      'json',
      type({ challenge_token: 'string', credential: 'unknown', 'name?': 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/settings/passkeys/options',
    sValidator('header', type({ 'x-api-token': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/settings/passkeys/:passkey',
    sValidator('param', type({ passkey: 'string' })),
    sValidator('header', type({ 'x-api-token': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/refresh',
    sValidator(
      'query',
      type({
        'updated_at?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'include?': 'string',
        'include_static?': 'string',
        'clear_cache?': 'string',
      }),
    ),
    sValidator('header', type({ 'x-api-token': 'string', 'x-requested-with': 'string' })),
    sValidator(
      'json',
      type({
        'updated_at?': type('number.integer').describe(
          'Return only data changed since this Unix timestamp; 0 or absent returns everything',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/yodlee/refresh',
    sValidator('header', type({ 'x-api-token': 'string', 'x-requested-with': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/bank_integrations',
    sValidator(
      'query',
      type({
        'include?': 'string',
        'index?': 'string',
        'rows?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'sort?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    sValidator('header', type({ 'x-api-token': 'string', 'x-requested-with': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/bank_integrations',
    sValidator('query', type({ 'include?': 'string' })),
    sValidator('header', type({ 'x-api-token': 'string', 'x-requested-with': 'string' })),
    sValidator('json', BankIntegrationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/bank_integrations/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('query', type({ 'include?': 'string' })),
    sValidator('header', type({ 'x-api-token': 'string', 'x-requested-with': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/bank_integrations/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('query', type({ 'include?': 'string' })),
    sValidator('header', type({ 'x-api-token': 'string', 'x-requested-with': 'string' })),
    sValidator('json', BankIntegrationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/bank_integrations/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('query', type({ 'include?': 'string' })),
    sValidator('header', type({ 'x-api-token': 'string', 'x-requested-with': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/bank_integrations/:id/edit',
    sValidator('param', type({ id: 'string' })),
    sValidator('query', type({ 'include?': 'string' })),
    sValidator('header', type({ 'x-api-token': 'string', 'x-requested-with': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/bank_integrations/create',
    sValidator('query', type({ 'include?': 'string' })),
    sValidator('header', type({ 'x-api-token': 'string', 'x-requested-with': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/bank_integrations/bulk',
    sValidator('query', type({ 'index?': 'string' })),
    sValidator('header', type({ 'x-api-token': 'string', 'x-requested-with': 'string' })),
    sValidator('json', GenericBulkActionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/bank_integrations/refresh_accounts',
    sValidator('query', type({ 'include?': 'string' })),
    sValidator('header', type({ 'x-api-token': 'string', 'x-requested-with': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/bank_integrations/remove_account/:acc_id',
    sValidator('param', type({ acc_id: 'string' })),
    sValidator('query', type({ 'include?': 'string' })),
    sValidator('header', type({ 'x-api-token': 'string', 'x-requested-with': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/bank_integrations/get_transactions/:acc_id',
    sValidator('param', type({ acc_id: 'string' })),
    sValidator('query', type({ 'include?': 'string' })),
    sValidator('header', type({ 'x-api-token': 'string', 'x-requested-with': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/bank_transactions',
    sValidator(
      'query',
      type({
        'include?': 'string',
        'index?': 'string',
        'rows?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'sort?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    sValidator('header', type({ 'x-api-token': 'string', 'x-requested-with': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/bank_transactions',
    sValidator('query', type({ 'include?': 'string' })),
    sValidator('header', type({ 'x-api-token': 'string', 'x-requested-with': 'string' })),
    sValidator('json', BankTransactionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/bank_transactions/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('query', type({ 'include?': 'string' })),
    sValidator('header', type({ 'x-api-token': 'string', 'x-requested-with': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/bank_transactions/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('query', type({ 'include?': 'string' })),
    sValidator('header', type({ 'x-api-token': 'string', 'x-requested-with': 'string' })),
    sValidator('json', BankTransactionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/bank_transactions/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('query', type({ 'include?': 'string' })),
    sValidator('header', type({ 'x-api-token': 'string', 'x-requested-with': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/bank_transactions/:id/edit',
    sValidator('param', type({ id: 'string' })),
    sValidator('query', type({ 'include?': 'string' })),
    sValidator('header', type({ 'x-api-token': 'string', 'x-requested-with': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/bank_transactions/create',
    sValidator('query', type({ 'include?': 'string' })),
    sValidator('header', type({ 'x-api-token': 'string', 'x-requested-with': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/bank_transactions/bulk',
    sValidator('query', type({ 'index?': 'string' })),
    sValidator('header', type({ 'x-api-token': 'string', 'x-requested-with': 'string' })),
    sValidator('json', GenericBulkActionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/bank_transactions/match',
    sValidator('query', type({ 'index?': 'string' })),
    sValidator('header', type({ 'x-api-token': 'string', 'x-requested-with': 'string' })),
    sValidator(
      'json',
      type({
        transactions: type(
          type({
            id: type('string').describe('The hashed id of the bank transaction'),
            'invoice_ids?': type('string | null').describe(
              'Comma separated hashed invoice ids to pay with a credit transaction',
            ),
            'payment_id?': type('string | null').describe(
              'The hashed id of an existing payment to link',
            ),
            'expense_id?': type('string | null').describe(
              'Comma separated hashed ids of existing expenses to link to a debit transaction',
            ),
            'vendor_id?': type('string | null').describe(
              'The hashed vendor id for the expense created from a debit transaction',
            ),
            'ninja_category_id?': type('string | null').describe(
              'The hashed expense category id for the created expense',
            ),
            'client_id?': type('string | null').describe(
              'The hashed client id for the created expense',
            ),
            'project_id?': type('string | null').describe(
              'The hashed project id for the created expense',
            ),
            'should_be_invoiced?': type('boolean').describe(
              'Whether the created expense should be invoiced',
            ),
          }),
        ).array(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/bank_transaction_rules',
    sValidator(
      'query',
      type({
        'include?': 'string',
        'index?': 'string',
        'rows?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'sort?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    sValidator('header', type({ 'x-api-token': 'string', 'x-requested-with': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/bank_transaction_rules',
    sValidator('query', type({ 'include?': 'string' })),
    sValidator('header', type({ 'x-api-token': 'string', 'x-requested-with': 'string' })),
    sValidator('json', BankTransactionRuleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/bank_transaction_rules/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('query', type({ 'include?': 'string' })),
    sValidator('header', type({ 'x-api-token': 'string', 'x-requested-with': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/bank_transaction_rules/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('query', type({ 'include?': 'string' })),
    sValidator('header', type({ 'x-api-token': 'string', 'x-requested-with': 'string' })),
    sValidator('json', BankTransactionRuleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/bank_transaction_rules/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('query', type({ 'include?': 'string' })),
    sValidator('header', type({ 'x-api-token': 'string', 'x-requested-with': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/bank_transaction_rules/:id/edit',
    sValidator('param', type({ id: 'string' })),
    sValidator('query', type({ 'include?': 'string' })),
    sValidator('header', type({ 'x-api-token': 'string', 'x-requested-with': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/bank_transaction_rules/create',
    sValidator('query', type({ 'include?': 'string' })),
    sValidator('header', type({ 'x-api-token': 'string', 'x-requested-with': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/bank_transaction_rules/bulk',
    sValidator('query', type({ 'index?': 'string' })),
    sValidator('header', type({ 'x-api-token': 'string', 'x-requested-with': 'string' })),
    sValidator('json', GenericBulkActionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/charts/totals',
    sValidator(
      'query',
      type({
        'include?': 'string',
        'index?': 'string',
        'rows?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
    sValidator('header', type({ 'x-api-token': 'string', 'x-requested-with': 'string' })),
    sValidator(
      'json',
      type({
        'date_range?': type(
          "'last7_days' | 'last30_days' | 'last365_days' | 'this_month' | 'last_month' | 'this_quarter' | 'last_quarter' | 'this_year' | 'last_year' | 'all_time' | 'custom'",
        ).describe(
          'Accepted for every listed value, but totals only acts on all_time, which starts the range at the first chart date; other values use start_date and end_date',
        ),
        'start_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'end_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/charts/totals_v2',
    sValidator('header', type({ 'x-api-token': 'string', 'x-requested-with': 'string' })),
    sValidator('json', type({})),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/charts/chart_summary_v2',
    sValidator('header', type({ 'x-api-token': 'string', 'x-requested-with': 'string' })),
    sValidator('json', type({})),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/charts/calculated_fields',
    sValidator('header', type({ 'x-api-token': 'string', 'x-requested-with': 'string' })),
    sValidator('json', type({})),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/client_gateway_tokens',
    sValidator(
      'query',
      type({
        'include?': 'string',
        'index?': 'string',
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('header', type({ 'x-api-token': 'string', 'x-requested-with': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/client_gateway_tokens',
    sValidator('query', type({ 'include?': 'string' })),
    sValidator('header', type({ 'x-api-token': 'string', 'x-requested-with': 'string' })),
    sValidator('json', ClientGatewayTokenRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/client_gateway_tokens/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('query', type({ 'include?': 'string' })),
    sValidator('header', type({ 'x-api-token': 'string', 'x-requested-with': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/client_gateway_tokens/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('query', type({ 'include?': 'string' })),
    sValidator('header', type({ 'x-api-token': 'string', 'x-requested-with': 'string' })),
    sValidator('json', ClientGatewayTokenRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/client_gateway_tokens/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('query', type({ 'include?': 'string' })),
    sValidator('header', type({ 'x-api-token': 'string', 'x-requested-with': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/client_gateway_tokens/:id/edit',
    sValidator('param', type({ id: 'string' })),
    sValidator('query', type({ 'include?': 'string' })),
    sValidator('header', type({ 'x-api-token': 'string', 'x-requested-with': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/client_gateway_tokens/create',
    sValidator('query', type({ 'include?': 'string' })),
    sValidator('header', type({ 'x-api-token': 'string', 'x-requested-with': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/companies',
    sValidator(
      'query',
      type({
        'include?': 'string',
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('header', type({ 'x-api-token': 'string', 'x-requested-with': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/companies',
    sValidator('query', type({ 'include?': 'string' })),
    sValidator('header', type({ 'x-api-token': 'string', 'x-requested-with': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/companies/create',
    sValidator('query', type({ 'include?': 'string' })),
    sValidator('header', type({ 'x-api-token': 'string', 'x-requested-with': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/companies/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('query', type({ 'include?': 'string' })),
    sValidator('header', type({ 'x-api-token': 'string', 'x-requested-with': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/companies/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('query', type({ 'include?': 'string' })),
    sValidator('header', type({ 'x-api-token': 'string', 'x-requested-with': 'string' })),
    sValidator('json', CompanyRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/companies/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('query', type({ 'include?': 'string' })),
    sValidator('header', type({ 'x-api-token': 'string', 'x-requested-with': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/companies/:id/edit',
    sValidator('param', type({ id: 'string' })),
    sValidator('query', type({ 'include?': 'string' })),
    sValidator('header', type({ 'x-api-token': 'string', 'x-requested-with': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/companies/:id/upload',
    sValidator('param', type({ id: 'string' })),
    sValidator('query', type({ 'include?': 'string' })),
    sValidator('header', type({ 'x-api-token': 'string', 'x-requested-with': 'string' })),
    sValidator(
      'form',
      type({
        '_method?': 'string',
        'documents?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type('File').describe('Array of binary documents for upload')).array(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/companies/:company/default',
    sValidator('param', type({ company: 'string' })),
    sValidator('query', type({ 'include?': 'string' })),
    sValidator('header', type({ 'x-api-token': 'string', 'x-requested-with': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/companies/current',
    sValidator('query', type({ 'include?': 'string' })),
    sValidator('header', type({ 'x-api-token': 'string', 'x-requested-with': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/company_gateways',
    sValidator(
      'query',
      type({
        'include?': 'string',
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'sort?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    sValidator('header', type({ 'x-api-token': 'string', 'x-requested-with': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/company_gateways',
    sValidator('query', type({ 'include?': 'string' })),
    sValidator('header', type({ 'x-api-token': 'string', 'x-requested-with': 'string' })),
    sValidator('json', CompanyGatewaySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/company_gateways/create',
    sValidator('query', type({ 'include?': 'string' })),
    sValidator('header', type({ 'x-api-token': 'string', 'x-requested-with': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/company_gateways/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('query', type({ 'include?': 'string' })),
    sValidator('header', type({ 'x-api-token': 'string', 'x-requested-with': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/company_gateways/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('query', type({ 'include?': 'string' })),
    sValidator('header', type({ 'x-api-token': 'string', 'x-requested-with': 'string' })),
    sValidator('json', CompanyGatewaySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/company_gateways/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('query', type({ 'include?': 'string' })),
    sValidator('header', type({ 'x-api-token': 'string', 'x-requested-with': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/company_gateways/:id/edit',
    sValidator('param', type({ id: 'string' })),
    sValidator('query', type({ 'include?': 'string' })),
    sValidator('header', type({ 'x-api-token': 'string', 'x-requested-with': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/company_gateways/bulk',
    sValidator('query', type({ 'index?': 'string' })),
    sValidator('header', type({ 'x-api-token': 'string', 'x-requested-with': 'string' })),
    sValidator('json', GenericBulkActionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/company_ledger',
    sValidator('query', type({ 'include?': 'string' })),
    sValidator('header', type({ 'x-api-token': 'string', 'x-requested-with': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/connected_account',
    sValidator(
      'query',
      type({ 'include?': 'string', 'include_static?': 'string', 'clear_cache?': 'string' }),
    ),
    sValidator('header', type({ 'x-api-token': 'string', 'x-requested-with': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/designs',
    sValidator(
      'query',
      type({
        'include?': 'string',
        'index?': 'string',
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'sort?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    sValidator('header', type({ 'x-api-token': 'string', 'x-requested-with': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/designs',
    sValidator('query', type({ 'include?': 'string' })),
    sValidator('header', type({ 'x-api-token': 'string', 'x-requested-with': 'string' })),
    sValidator('json', DesignSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/designs/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('query', type({ 'include?': 'string' })),
    sValidator('header', type({ 'x-api-token': 'string', 'x-requested-with': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/designs/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('query', type({ 'include?': 'string' })),
    sValidator('header', type({ 'x-api-token': 'string', 'x-requested-with': 'string' })),
    sValidator('json', DesignSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/designs/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('query', type({ 'include?': 'string' })),
    sValidator('header', type({ 'x-api-token': 'string', 'x-requested-with': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/designs/:id/edit',
    sValidator('param', type({ id: 'string' })),
    sValidator('query', type({ 'include?': 'string' })),
    sValidator('header', type({ 'x-api-token': 'string', 'x-requested-with': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/designs/create',
    sValidator('query', type({ 'include?': 'string' })),
    sValidator('header', type({ 'x-api-token': 'string', 'x-requested-with': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/designs/bulk',
    sValidator('query', type({ 'index?': 'string' })),
    sValidator('header', type({ 'x-api-token': 'string', 'x-requested-with': 'string' })),
    sValidator('json', GenericBulkActionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/documents',
    sValidator(
      'query',
      type({
        'include?': 'string',
        'index?': 'string',
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'sort?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    sValidator('header', type({ 'x-api-token': 'string', 'x-requested-with': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/emails',
    sValidator('header', type({ 'x-requested-with': 'string' })),
    sValidator(
      'json',
      type({
        'subject?': type('string').describe('The email subject'),
        'body?': type('string').describe('The email body'),
        entity: type('string').describe('The entity name'),
        entity_id: type('string').describe('The entity_id'),
        'cc_email?': type('string').describe("The email address of a user to be CC'd on the email"),
        template: type(
          "'email_template_invoice' | 'email_template_quote' | 'email_template_credit' | 'email_template_payment' | 'email_template_payment_partial' | 'email_template_statement' | 'email_template_reminder1' | 'email_template_reminder2' | 'email_template_reminder3' | 'email_template_reminder_endless' | 'email_template_custom1' | 'email_template_custom2' | 'email_template_custom3' | 'email_template_purchase_order' | 'email_quote_template_reminder1'",
        ).describe('The template required'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/expense_categories',
    sValidator(
      'query',
      type({
        'index?': 'string',
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'sort?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/expense_categories',
    sValidator('query', type({ 'include?': 'string' })),
    sValidator('header', type({ 'x-api-token': 'string', 'x-requested-with': 'string' })),
    sValidator('json', ExpenseCategorySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/expense_categories/create',
    sValidator('header', type({ 'x-api-token': 'string', 'x-requested-with': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/expense_categories/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('header', type({ 'x-api-token': 'string', 'x-requested-with': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/expense_categories/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('header', type({ 'x-api-token': 'string', 'x-requested-with': 'string' })),
    sValidator('json', ExpenseCategorySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/expense_categories/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('header', type({ 'x-api-token': 'string', 'x-requested-with': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/expense_categories/:id/edit',
    sValidator('param', type({ id: 'string' })),
    sValidator('header', type({ 'x-api-token': 'string', 'x-requested-with': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/expense_categories/bulk',
    sValidator('query', type({ 'index?': 'string' })),
    sValidator('header', type({ 'x-api-token': 'string', 'x-requested-with': 'string' })),
    sValidator('json', GenericBulkActionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/expenses',
    sValidator(
      'query',
      type({
        'include?': 'string',
        'index?': 'string',
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'sort?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    sValidator('header', type({ 'x-api-token': 'string', 'x-requested-with': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/expenses',
    sValidator('query', type({ 'include?': 'string' })),
    sValidator('header', type({ 'x-api-token': 'string', 'x-requested-with': 'string' })),
    sValidator('json', ExpenseRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/expenses/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('query', type({ 'include?': 'string' })),
    sValidator('header', type({ 'x-api-token': 'string', 'x-requested-with': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/expenses/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('query', type({ 'include?': 'string' })),
    sValidator('header', type({ 'x-api-token': 'string', 'x-requested-with': 'string' })),
    sValidator('json', ExpenseRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/expenses/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('query', type({ 'include?': 'string' })),
    sValidator('header', type({ 'x-api-token': 'string', 'x-requested-with': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/expenses/:id/edit',
    sValidator('param', type({ id: 'string' })),
    sValidator('query', type({ 'include?': 'string' })),
    sValidator('header', type({ 'x-api-token': 'string', 'x-requested-with': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/expenses/create',
    sValidator('query', type({ 'include?': 'string' })),
    sValidator('header', type({ 'x-api-token': 'string', 'x-requested-with': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/expenses/bulk',
    sValidator('query', type({ 'index?': 'string' })),
    sValidator('header', type({ 'x-api-token': 'string', 'x-requested-with': 'string' })),
    sValidator('json', GenericBulkActionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/expenses/:id/upload',
    sValidator('param', type({ id: 'string' })),
    sValidator('query', type({ 'include?': 'string' })),
    sValidator('header', type({ 'x-api-token': 'string', 'x-requested-with': 'string' })),
    sValidator(
      'form',
      type({
        '_method?': 'string',
        'documents?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type('File').describe('Array of binary documents for upload')).array(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/v1/export', sValidator('header', type({ 'x-requested-with': 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v1/group_settings',
    sValidator(
      'query',
      type({
        'include?': 'string',
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'sort?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    sValidator('header', type({ 'x-api-token': 'string', 'x-requested-with': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/group_settings',
    sValidator('query', type({ 'include?': 'string' })),
    sValidator('header', type({ 'x-api-token': 'string', 'x-requested-with': 'string' })),
    sValidator('json', GroupSettingSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/group_settings/create',
    sValidator('query', type({ 'include?': 'string' })),
    sValidator('header', type({ 'x-api-token': 'string', 'x-requested-with': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/group_settings/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('query', type({ 'include?': 'string' })),
    sValidator('header', type({ 'x-api-token': 'string', 'x-requested-with': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/group_settings/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('query', type({ 'include?': 'string' })),
    sValidator('header', type({ 'x-api-token': 'string', 'x-requested-with': 'string' })),
    sValidator('json', GroupSettingSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/group_settings/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('query', type({ 'include?': 'string' })),
    sValidator('header', type({ 'x-api-token': 'string', 'x-requested-with': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/group_settings/:id/edit',
    sValidator('param', type({ id: 'string' })),
    sValidator('query', type({ 'include?': 'string' })),
    sValidator('header', type({ 'x-api-token': 'string', 'x-requested-with': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/group_settings/bulk',
    sValidator('query', type({ 'index?': 'string' })),
    sValidator('header', type({ 'x-api-token': 'string', 'x-requested-with': 'string' })),
    sValidator('json', GenericBulkActionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/group_settings/:id/upload',
    sValidator('param', type({ id: 'string' })),
    sValidator('query', type({ 'include?': 'string' })),
    sValidator('header', type({ 'x-api-token': 'string', 'x-requested-with': 'string' })),
    sValidator(
      'form',
      type({
        '_method?': 'string',
        'documents?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type('File').describe('Array of binary documents for upload')).array(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/preimport',
    sValidator('query', type({ 'include?': 'string' })),
    sValidator('header', type({ 'x-api-token': 'string', 'x-requested-with': 'string' })),
    sValidator(
      'form',
      type({
        import_type: type('string').describe('The type of import being performed'),
        'files[invoice]?': type('File').describe('CSV file for invoices'),
        'files[client]?': type('File').describe('CSV file for clients'),
        'files[product]?': type('File').describe('CSV file for products'),
        'files[payment]?': type('File').describe('CSV file for payments'),
        'files[vendor]?': type('File').describe('CSV file for vendors'),
        'files[expense]?': type('File').describe('CSV file for expenses'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/import',
    sValidator('query', type({ 'include?': 'string' })),
    sValidator('header', type({ 'x-api-token': 'string', 'x-requested-with': 'string' })),
    sValidator(
      'json',
      type({
        hash: type('string').describe(
          'The unique file reference returned by the preimport endpoint.',
        ),
        import_type: type('string').describe('The source format of the import.'),
        'skip_header?': type('boolean').describe(
          'When true, the first row of the CSV is treated as a header row and skipped during import.',
        ),
        column_map: type({
          '[string]': type({
            'mapping?': type({ '[string]': 'string' }).describe(
              'Maps CSV column indices (as string keys) to system field names from the `available` array. Use an empty string to skip a column.',
            ),
          }),
        }).describe(
          'An object keyed by entity type. Each entity contains a mapping of CSV column indices to system fields.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/import_json',
    sValidator('header', type({ 'x-requested-with': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/confirm_purchase',
    sValidator('query', type({ 'include?': 'string' })),
    sValidator('header', type({ 'x-api-token': 'string', 'x-requested-with': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/process_webhook',
    sValidator('query', type({ 'include?': 'string' })),
    sValidator('header', type({ 'x-api-token': 'string', 'x-requested-with': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/claim_license',
    sValidator('query', type({ license_key: 'string', product_id: 'string' })),
    sValidator('header', type({ 'x-requested-with': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/logout',
    sValidator('query', type({ 'include?': 'string', 'index?': 'string' })),
    sValidator('header', type({ 'x-api-token': 'string', 'x-requested-with': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/companies/purge/:company',
    sValidator('param', type({ company: 'string' })),
    sValidator('header', type({ 'x-api-token': 'string', 'x-requested-with': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/companies/purge_save_settings/:company',
    sValidator('param', type({ company: 'string' })),
    sValidator('header', type({ 'x-api-token': 'string', 'x-requested-with': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/one_time_token',
    sValidator('header', type({ 'x-requested-with': 'string' })),
    sValidator(
      'json',
      type({
        context: type('string').describe(
          'What the token is for, stored with it and returned when it is redeemed',
        ),
        'platform?': type("'flutter_native' | 'flutter_web' | 'react' | null").describe(
          'The client app requesting the token',
        ),
        'institution_id?': type('string').describe(
          'Bank institution id, for bank integration tokens',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/payment_terms',
    sValidator(
      'query',
      type({
        'include?': 'string',
        'index?': 'string',
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'sort?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    sValidator('header', type({ 'x-api-token': 'string', 'x-requested-with': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/payment_terms',
    sValidator('query', type({ 'include?': 'string' })),
    sValidator('header', type({ 'x-api-token': 'string', 'x-requested-with': 'string' })),
    sValidator('json', PaymentTermSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/payment_terms/create',
    sValidator('query', type({ 'include?': 'string' })),
    sValidator('header', type({ 'x-api-token': 'string', 'x-requested-with': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/payment_terms/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('query', type({ 'include?': 'string' })),
    sValidator('header', type({ 'x-api-token': 'string', 'x-requested-with': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/payment_terms/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('query', type({ 'include?': 'string' })),
    sValidator('header', type({ 'x-api-token': 'string', 'x-requested-with': 'string' })),
    sValidator('json', PaymentTermSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/payment_terms/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('query', type({ 'include?': 'string' })),
    sValidator('header', type({ 'x-api-token': 'string', 'x-requested-with': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/payment_terms/:id/edit',
    sValidator('param', type({ id: 'string' })),
    sValidator('query', type({ 'include?': 'string' })),
    sValidator('header', type({ 'x-api-token': 'string', 'x-requested-with': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/payment_terms/bulk',
    sValidator('query', type({ 'index?': 'string' })),
    sValidator('header', type({ 'x-api-token': 'string', 'x-requested-with': 'string' })),
    sValidator('json', GenericBulkActionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v1/ping', sValidator('header', type({ 'x-requested-with': 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v1/health_check',
    sValidator('header', type({ 'x-requested-with': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/last_error',
    sValidator('header', type({ 'x-api-token': 'string', 'x-requested-with': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/postmark_webhook',
    sValidator('query', type({ 'include?': 'string' })),
    sValidator('header', type({ 'x-api-token': 'string', 'x-requested-with': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/preview',
    sValidator('header', type({ 'x-requested-with': 'string' })),
    sValidator(
      'json',
      type({
        'entity?': type("'invoice' | 'quote' | 'credit' | 'recurring_invoice'").describe(
          'The entity type to render',
        ),
        'entity_id?': type('string').describe(
          'The hashed id of the entity to render; -1 or absent renders a blank entity',
        ),
        'design?': type({}).describe(
          'The design to render with, as stored on a Design (its design property holds body, header, footer, includes, product and task)',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/preview/purchase_order',
    sValidator('header', type({ 'x-requested-with': 'string' })),
    sValidator(
      'json',
      type({
        'entity?': type("'purchase_order'").describe('The entity type to render'),
        'entity_id?': type('string').describe(
          'The hashed id of the purchase order to render; -1 or absent renders a blank entity',
        ),
        'design?': type({}).describe(
          'The design to render with, as stored on a Design (its design property holds body, header, footer, includes, product and task)',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/recurring_expenses',
    sValidator(
      'query',
      type({
        'include?': 'string',
        'index?': 'string',
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'sort?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    sValidator('header', type({ 'x-api-token': 'string', 'x-requested-with': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/recurring_expenses',
    sValidator('query', type({ 'include?': 'string' })),
    sValidator('header', type({ 'x-api-token': 'string', 'x-requested-with': 'string' })),
    sValidator('json', RecurringExpenseRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/recurring_expenses/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('query', type({ 'include?': 'string' })),
    sValidator('header', type({ 'x-api-token': 'string', 'x-requested-with': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/recurring_expenses/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('query', type({ 'include?': 'string' })),
    sValidator('header', type({ 'x-api-token': 'string', 'x-requested-with': 'string' })),
    sValidator('json', RecurringExpenseRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/recurring_expenses/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('query', type({ 'include?': 'string' })),
    sValidator('header', type({ 'x-api-token': 'string', 'x-requested-with': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/recurring_expenses/:id/edit',
    sValidator('param', type({ id: 'string' })),
    sValidator('query', type({ 'include?': 'string' })),
    sValidator('header', type({ 'x-api-token': 'string', 'x-requested-with': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/recurring_expenses/create',
    sValidator('query', type({ 'include?': 'string' })),
    sValidator('header', type({ 'x-api-token': 'string', 'x-requested-with': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/recurring_expenses/bulk',
    sValidator('query', type({ 'index?': 'string' })),
    sValidator('header', type({ 'x-api-token': 'string', 'x-requested-with': 'string' })),
    sValidator('json', GenericBulkActionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/recurring_expenses/:id/upload',
    sValidator('param', type({ id: 'string' })),
    sValidator('query', type({ 'include?': 'string' })),
    sValidator('header', type({ 'x-api-token': 'string', 'x-requested-with': 'string' })),
    sValidator(
      'form',
      type({
        '_method?': 'string',
        'documents?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type('File').describe('Array of binary documents for upload')).array(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/recurring_quotes',
    sValidator(
      'query',
      type({
        'include?': 'string',
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'sort?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    sValidator('header', type({ 'x-api-token': 'string', 'x-requested-with': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/recurring_quotes',
    sValidator('query', type({ 'include?': 'string' })),
    sValidator('header', type({ 'x-api-token': 'string', 'x-requested-with': 'string' })),
    sValidator('json', RecurringQuoteSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/recurring_quotes/create',
    sValidator('query', type({ 'include?': 'string' })),
    sValidator('header', type({ 'x-api-token': 'string', 'x-requested-with': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/recurring_quotes/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('query', type({ 'include?': 'string' })),
    sValidator('header', type({ 'x-api-token': 'string', 'x-requested-with': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/recurring_quotes/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('query', type({ 'include?': 'string' })),
    sValidator('header', type({ 'x-api-token': 'string', 'x-requested-with': 'string' })),
    sValidator('json', RecurringQuoteSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/recurring_quotes/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('query', type({ 'include?': 'string' })),
    sValidator('header', type({ 'x-api-token': 'string', 'x-requested-with': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/recurring_quotes/:id/edit',
    sValidator('param', type({ id: 'string' })),
    sValidator('query', type({ 'include?': 'string' })),
    sValidator('header', type({ 'x-api-token': 'string', 'x-requested-with': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/recurring_quotes/:id/upload',
    sValidator('param', type({ id: 'string' })),
    sValidator('query', type({ 'include?': 'string' })),
    sValidator('header', type({ 'x-api-token': 'string', 'x-requested-with': 'string' })),
    sValidator(
      'form',
      type({
        '_method?': 'string',
        'documents?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type('File').describe('Array of binary documents for upload')).array(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/recurring_quotes/bulk',
    sValidator('query', type({ 'index?': 'string' })),
    sValidator('header', type({ 'x-api-token': 'string', 'x-requested-with': 'string' })),
    sValidator('json', GenericBulkActionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/reports/contacts',
    sValidator(
      'query',
      type({
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('header', type({ 'x-requested-with': 'string' })),
    sValidator('json', GenericReportSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/reports/clients',
    sValidator(
      'query',
      type({
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('header', type({ 'x-requested-with': 'string' })),
    sValidator('json', GenericReportSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/reports/credits',
    sValidator('header', type({ 'x-requested-with': 'string' })),
    sValidator('json', GenericReportSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/reports/documents',
    sValidator(
      'query',
      type({
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('header', type({ 'x-requested-with': 'string' })),
    sValidator('json', GenericReportSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/reports/expenses',
    sValidator('header', type({ 'x-requested-with': 'string' })),
    sValidator('json', GenericReportSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/reports/invoice_items',
    sValidator(
      'query',
      type({
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('header', type({ 'x-requested-with': 'string' })),
    sValidator('json', GenericReportSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/reports/invoices',
    sValidator(
      'query',
      type({
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('header', type({ 'x-requested-with': 'string' })),
    sValidator('json', GenericReportSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/reports/payments',
    sValidator(
      'query',
      type({
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('header', type({ 'x-requested-with': 'string' })),
    sValidator('json', GenericReportSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/reports/products',
    sValidator(
      'query',
      type({
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('header', type({ 'x-requested-with': 'string' })),
    sValidator('json', GenericReportSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/reports/product_sales',
    sValidator(
      'query',
      type({
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('header', type({ 'x-requested-with': 'string' })),
    sValidator('json', GenericReportSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/reports/profitloss',
    sValidator(
      'query',
      type({
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('header', type({ 'x-requested-with': 'string' })),
    sValidator('json', GenericReportSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/reports/quote_items',
    sValidator(
      'query',
      type({
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('header', type({ 'x-requested-with': 'string' })),
    sValidator('json', GenericReportSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/reports/quotes',
    sValidator(
      'query',
      type({
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('header', type({ 'x-requested-with': 'string' })),
    sValidator('json', GenericReportSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/reports/recurring_invoices',
    sValidator(
      'query',
      type({
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('header', type({ 'x-requested-with': 'string' })),
    sValidator('json', GenericReportSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/reports/tasks',
    sValidator(
      'query',
      type({
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('header', type({ 'x-requested-with': 'string' })),
    sValidator('json', GenericReportSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/reports/activities',
    sValidator('header', type({ 'x-requested-with': 'string' })),
    sValidator('json', GenericReportSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/reports/client_contacts',
    sValidator('header', type({ 'x-requested-with': 'string' })),
    sValidator('json', GenericReportSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/reports/ar_detail_report',
    sValidator('header', type({ 'x-requested-with': 'string' })),
    sValidator('json', GenericReportSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/reports/ar_summary_report',
    sValidator('header', type({ 'x-requested-with': 'string' })),
    sValidator('json', GenericReportSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/reports/client_balance_report',
    sValidator('header', type({ 'x-requested-with': 'string' })),
    sValidator('json', GenericReportSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/reports/client_sales_report',
    sValidator('header', type({ 'x-requested-with': 'string' })),
    sValidator('json', GenericReportSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/reports/tax_summary_report',
    sValidator('header', type({ 'x-requested-with': 'string' })),
    sValidator('json', GenericReportSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/reports/tax_period_report',
    sValidator('header', type({ 'x-requested-with': 'string' })),
    sValidator('json', GenericReportSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/reports/user_sales_report',
    sValidator('header', type({ 'x-requested-with': 'string' })),
    sValidator('json', GenericReportSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/reports/projects',
    sValidator('header', type({ 'x-requested-with': 'string' })),
    sValidator('json', GenericReportSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/reports/preview/:hash',
    sValidator('param', type({ hash: 'string' })),
    sValidator('header', type({ 'x-api-token': 'string', 'x-requested-with': 'string' })),
    sValidator('json', type({})),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/exports/preview/:hash',
    sValidator('param', type({ hash: 'string' })),
    sValidator('header', type({ 'x-api-token': 'string', 'x-requested-with': 'string' })),
    sValidator('json', type({})),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/self-update',
    sValidator('query', type({ 'include?': 'string' })),
    sValidator(
      'header',
      type({ 'x-api-token': 'string', 'x-api-password': 'string', 'x-requested-with': 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/self-update/check_version',
    sValidator('header', type({ 'x-api-token': 'string', 'x-requested-with': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/statics',
    sValidator('query', type({ 'include?': 'string' })),
    sValidator('header', type({ 'x-api-token': 'string', 'x-requested-with': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/subscriptions',
    sValidator(
      'query',
      type({
        'include?': 'string',
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'sort?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    sValidator('header', type({ 'x-api-token': 'string', 'x-requested-with': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/subscriptions',
    sValidator('query', type({ 'include?': 'string' })),
    sValidator('header', type({ 'x-api-token': 'string', 'x-requested-with': 'string' })),
    sValidator('json', SubscriptionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/subscriptions/create',
    sValidator('query', type({ 'include?': 'string' })),
    sValidator('header', type({ 'x-api-token': 'string', 'x-requested-with': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/subscriptions/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('query', type({ 'include?': 'string' })),
    sValidator('header', type({ 'x-api-token': 'string', 'x-requested-with': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/subscriptions/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('query', type({ 'include?': 'string' })),
    sValidator('header', type({ 'x-api-token': 'string', 'x-requested-with': 'string' })),
    sValidator('json', SubscriptionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/subscriptions/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('query', type({ 'include?': 'string' })),
    sValidator('header', type({ 'x-api-token': 'string', 'x-requested-with': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/subscriptions/:id/edit',
    sValidator('param', type({ id: 'string' })),
    sValidator('query', type({ 'include?': 'string' })),
    sValidator('header', type({ 'x-api-token': 'string', 'x-requested-with': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/subscriptions/bulk',
    sValidator('query', type({ 'index?': 'string' })),
    sValidator('header', type({ 'x-api-token': 'string', 'x-requested-with': 'string' })),
    sValidator('json', GenericBulkActionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/scheduler',
    sValidator('header', type({ 'x-api-token': 'string', 'x-requested-with': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/support/messages/send',
    sValidator('header', type({ 'x-api-token': 'string', 'x-requested-with': 'string' })),
    sValidator('json', type({ 'message?': type('string').describe('The support message') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/system_logs',
    sValidator(
      'query',
      type({
        'include?': 'string',
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'sort?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    sValidator('header', type({ 'x-api-token': 'string', 'x-requested-with': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/system_logs/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('query', type({ 'include?': 'string' })),
    sValidator('header', type({ 'x-api-token': 'string', 'x-requested-with': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/task_schedulers',
    sValidator('header', type({ 'x-requested-with': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/task_schedulers',
    sValidator('header', type({ 'x-api-secret?': 'string', 'x-requested-with': 'string' })),
    sValidator('json', TaskSchedulerSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/task_schedulers/create',
    sValidator(
      'query',
      type({
        'include?': 'string',
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('header', type({ 'x-api-token': 'string', 'x-requested-with': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/task_schedulers/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('header', type({ 'x-requested-with': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/task_schedulers/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('header', type({ 'x-api-secret?': 'string', 'x-requested-with': 'string' })),
    sValidator('json', TaskSchedulerSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/task_schedulers/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('header', type({ 'x-requested-with': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/task_schedulers/:id/edit',
    sValidator('param', type({ id: 'string' })),
    sValidator('header', type({ 'x-requested-with': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/task_schedulers/bulk',
    sValidator('query', type({ 'index?': 'string' })),
    sValidator('header', type({ 'x-api-token': 'string', 'x-requested-with': 'string' })),
    sValidator('json', GenericBulkActionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/task_statuses',
    sValidator(
      'query',
      type({
        'include?': 'string',
        'index?': 'string',
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'sort?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    sValidator('header', type({ 'x-api-token': 'string', 'x-requested-with': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/task_statuses',
    sValidator('query', type({ 'include?': 'string' })),
    sValidator('header', type({ 'x-api-token': 'string', 'x-requested-with': 'string' })),
    sValidator('json', TaskStatusSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/task_statuses/create',
    sValidator('query', type({ 'include?': 'string' })),
    sValidator('header', type({ 'x-api-token': 'string', 'x-requested-with': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/task_statuses/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('query', type({ 'include?': 'string' })),
    sValidator('header', type({ 'x-api-token': 'string', 'x-requested-with': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/task_statuses/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('query', type({ 'include?': 'string' })),
    sValidator('header', type({ 'x-api-token': 'string', 'x-requested-with': 'string' })),
    sValidator('json', TaskStatusSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/task_statuses/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('query', type({ 'include?': 'string' })),
    sValidator('header', type({ 'x-api-token': 'string', 'x-requested-with': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/task_statuses/:id/edit',
    sValidator('param', type({ id: 'string' })),
    sValidator('query', type({ 'include?': 'string' })),
    sValidator('header', type({ 'x-api-token': 'string', 'x-requested-with': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/task_statuses/bulk',
    sValidator('query', type({ 'index?': 'string' })),
    sValidator('header', type({ 'x-api-token': 'string', 'x-requested-with': 'string' })),
    sValidator('json', GenericBulkActionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/tax_rates',
    sValidator(
      'query',
      type({
        'index?': 'string',
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'sort?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/tax_rates',
    sValidator('header', type({ 'x-api-token': 'string', 'x-requested-with': 'string' })),
    sValidator('json', TaxRateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/tax_rates/create',
    sValidator('header', type({ 'x-api-token': 'string', 'x-requested-with': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/tax_rates/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('header', type({ 'x-api-token': 'string', 'x-requested-with': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/tax_rates/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('header', type({ 'x-api-token': 'string', 'x-requested-with': 'string' })),
    sValidator('json', TaxRateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/tax_rates/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('header', type({ 'x-api-token': 'string', 'x-requested-with': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/tax_rates/:id/edit',
    sValidator('param', type({ id: 'string' })),
    sValidator('header', type({ 'x-api-token': 'string', 'x-requested-with': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/tax_rates/bulk',
    sValidator('query', type({ 'index?': 'string' })),
    sValidator('header', type({ 'x-api-token': 'string', 'x-requested-with': 'string' })),
    sValidator('json', GenericBulkActionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/templates',
    sValidator(
      'query',
      type({
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('header', type({ 'x-requested-with': 'string' })),
    sValidator(
      'json',
      type({
        'subject?': type('string').describe('The email template subject'),
        'body?': type('string').describe('The email template body'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/templates/preview/:hash',
    sValidator('param', type({ hash: 'string' })),
    sValidator('header', type({ 'x-api-token': 'string', 'x-requested-with': 'string' })),
    sValidator('json', type({})),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/search',
    sValidator('header', type({ 'x-api-token': 'string', 'x-requested-with': 'string' })),
    sValidator('json', type({})),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/tokens',
    sValidator(
      'query',
      type({
        'include?': 'string',
        'index?': 'string',
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'sort?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    sValidator('header', type({ 'x-api-token': 'string', 'x-requested-with': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/tokens',
    sValidator('query', type({ 'include?': 'string' })),
    sValidator('header', type({ 'x-api-token': 'string', 'x-requested-with': 'string' })),
    sValidator('json', CompanyTokenSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/tokens/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('query', type({ 'include?': 'string' })),
    sValidator('header', type({ 'x-api-token': 'string', 'x-requested-with': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/tokens/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('query', type({ 'include?': 'string' })),
    sValidator('header', type({ 'x-api-token': 'string', 'x-requested-with': 'string' })),
    sValidator('json', CompanyTokenSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/tokens/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('query', type({ 'include?': 'string' })),
    sValidator('header', type({ 'x-api-token': 'string', 'x-requested-with': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/tokens/:id/edit',
    sValidator('param', type({ id: 'string' })),
    sValidator('query', type({ 'include?': 'string' })),
    sValidator('header', type({ 'x-api-token': 'string', 'x-requested-with': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/tokens/create',
    sValidator('query', type({ 'include?': 'string' })),
    sValidator('header', type({ 'x-api-token': 'string', 'x-requested-with': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/tokens/bulk',
    sValidator('query', type({ 'index?': 'string' })),
    sValidator('header', type({ 'x-api-token': 'string', 'x-requested-with': 'string' })),
    sValidator('json', GenericBulkActionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/users',
    sValidator(
      'query',
      type({
        'include?': 'string',
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'sort?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    sValidator('header', type({ 'x-api-token': 'string', 'x-requested-with': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/users',
    sValidator('query', type({ 'include?': 'string' })),
    sValidator('header', type({ 'x-api-token': 'string', 'x-requested-with': 'string' })),
    sValidator('json', UserRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/users/create',
    sValidator('query', type({ 'include?': 'string' })),
    sValidator('header', type({ 'x-api-token': 'string', 'x-requested-with': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/users/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('query', type({ 'include?': 'string' })),
    sValidator('header', type({ 'x-api-token': 'string', 'x-requested-with': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/users/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('query', type({ 'include?': 'string' })),
    sValidator('header', type({ 'x-api-token': 'string', 'x-requested-with': 'string' })),
    sValidator('json', UserRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/users/bulk',
    sValidator('query', type({ 'index?': 'string' })),
    sValidator('header', type({ 'x-api-token': 'string', 'x-requested-with': 'string' })),
    sValidator('json', GenericBulkActionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/users/:user/detach_from_company',
    sValidator('param', type({ user: 'string' })),
    sValidator('query', type({ 'include?': 'string' })),
    sValidator('header', type({ 'x-api-token': 'string', 'x-requested-with': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/users/:user/invite',
    sValidator('param', type({ user: 'string' })),
    sValidator('query', type({ 'include?': 'string' })),
    sValidator('header', type({ 'x-api-token': 'string', 'x-requested-with': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/user/:user/reconfirm',
    sValidator('param', type({ user: 'string' })),
    sValidator('query', type({ 'include?': 'string' })),
    sValidator('header', type({ 'x-api-token': 'string', 'x-requested-with': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/webhooks',
    sValidator(
      'query',
      type({
        'include?': 'string',
        'index?': 'string',
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'sort?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    sValidator('header', type({ 'x-api-token': 'string', 'x-requested-with': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/webhooks',
    sValidator('query', type({ 'include?': 'string' })),
    sValidator('header', type({ 'x-api-token': 'string', 'x-requested-with': 'string' })),
    sValidator('json', WebhookSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/webhooks/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('query', type({ 'include?': 'string' })),
    sValidator('header', type({ 'x-api-token': 'string', 'x-requested-with': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/webhooks/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('query', type({ 'include?': 'string' })),
    sValidator('header', type({ 'x-api-token': 'string', 'x-requested-with': 'string' })),
    sValidator('json', WebhookSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/webhooks/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('query', type({ 'include?': 'string' })),
    sValidator('header', type({ 'x-api-token': 'string', 'x-requested-with': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/webhooks/:id/edit',
    sValidator('param', type({ id: 'string' })),
    sValidator('query', type({ 'include?': 'string' })),
    sValidator('header', type({ 'x-api-token': 'string', 'x-requested-with': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/webhooks/create',
    sValidator('query', type({ 'include?': 'string' })),
    sValidator('header', type({ 'x-api-token': 'string', 'x-requested-with': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/webhooks/bulk',
    sValidator('query', type({ 'index?': 'string' })),
    sValidator('header', type({ 'x-api-token': 'string', 'x-requested-with': 'string' })),
    sValidator('json', GenericBulkActionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/reports/vendors',
    sValidator('header', type({ 'x-api-token': 'string', 'x-requested-with': 'string' })),
    sValidator(
      'json',
      type({
        'date_range?': 'string',
        'report_keys?': type(type({})).array(),
        'send_email?': 'boolean',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/reports/purchase_orders',
    sValidator('header', type({ 'x-api-token': 'string', 'x-requested-with': 'string' })),
    sValidator(
      'json',
      type({
        'date_range?': 'string',
        'report_keys?': type(type({})).array(),
        'send_email?': 'boolean',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/reports/purchase_order_items',
    sValidator('header', type({ 'x-api-token': 'string', 'x-requested-with': 'string' })),
    sValidator(
      'json',
      type({
        'date_range?': 'string',
        'report_keys?': type(type({})).array(),
        'send_email?': 'boolean',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/reports/recurring_invoice_items',
    sValidator('header', type({ 'x-api-token': 'string', 'x-requested-with': 'string' })),
    sValidator(
      'json',
      type({
        'date_range?': 'string',
        'report_keys?': type(type({})).array(),
        'send_email?': 'boolean',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/reports/locations',
    sValidator('header', type({ 'x-api-token': 'string', 'x-requested-with': 'string' })),
    sValidator(
      'json',
      type({
        'date_range?': 'string',
        'report_keys?': type(type({})).array(),
        'send_email?': 'boolean',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/reports/client_locations',
    sValidator('header', type({ 'x-api-token': 'string', 'x-requested-with': 'string' })),
    sValidator(
      'json',
      type({
        'date_range?': 'string',
        'report_keys?': type(type({})).array(),
        'send_email?': 'boolean',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/subscriptions/steps',
    sValidator('header', type({ 'x-api-token': 'string', 'x-requested-with': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/refresh_react',
    sValidator('header', type({ 'x-api-token': 'string', 'x-requested-with': 'string' })),
    sValidator('json', type({ 'created_at?': 'number.integer', 'updated_at?': 'number.integer' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/login/precheck',
    sValidator('header', type({ 'x-api-token': 'string', 'x-requested-with': 'string' })),
    sValidator('json', type({ 'email?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/company_gateways/:company_gateway/clone',
    sValidator('param', type({ company_gateway: 'string' })),
    sValidator('header', type({ 'x-api-token': 'string', 'x-requested-with': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/webhooks/:webhook/retry',
    sValidator('param', type({ webhook: 'string' })),
    sValidator('header', type({ 'x-api-token': 'string', 'x-requested-with': 'string' })),
    sValidator('json', type({ 'entity?': 'string', 'entity_id?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/filters/:entity',
    sValidator('param', type({ entity: 'string' })),
    sValidator('header', type({ 'x-api-token': 'string', 'x-requested-with': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/live_preview',
    sValidator('header', type({ 'x-api-token': 'string', 'x-requested-with': 'string' })),
    sValidator(
      'json',
      type({
        'entity?': 'string',
        'entity_id?': 'string',
        'client_id?': 'string',
        'line_items?': type(
          type({
            'product_key?': 'string',
            'notes?': 'string',
            'cost?': 'number.integer',
            'quantity?': 'number.integer',
          }),
        ).array(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/companies/:company/logo',
    sValidator('param', type({ company: 'string' })),
    sValidator('header', type({ 'x-api-token': 'string', 'x-requested-with': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/documents/:document/download',
    sValidator('param', type({ document: 'string' })),
    sValidator('header', type({ 'x-api-token': 'string', 'x-requested-with': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/company_users/:user',
    sValidator('param', type({ user: 'string' })),
    sValidator('header', type({ 'x-api-token': 'string', 'x-requested-with': 'string' })),
    sValidator(
      'json',
      type({ 'company_user?': type({ 'notifications?': type({ 'email?': 'string[]' }) }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/company_users/:user/flutter_settings',
    sValidator('param', type({ user: 'string' })),
    sValidator('query', type({ 'include?': 'string' })),
    sValidator('header', type({ 'x-api-token': 'string', 'x-requested-with': 'string' })),
    sValidator('json', type({ flutter_settings: 'unknown' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/credits',
    sValidator(
      'query',
      type({
        'include?': 'string',
        'index?': 'string',
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'sort?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    sValidator('header', type({ 'x-api-token': 'string', 'x-requested-with': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/credits',
    sValidator('query', type({ 'include?': 'string' })),
    sValidator('header', type({ 'x-api-token': 'string', 'x-requested-with': 'string' })),
    sValidator('json', CreditRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/credits/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('query', type({ 'include?': 'string' })),
    sValidator('header', type({ 'x-api-token': 'string', 'x-requested-with': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/credits/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('query', type({ 'include?': 'string' })),
    sValidator('header', type({ 'x-api-token': 'string', 'x-requested-with': 'string' })),
    sValidator('json', CreditRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/credits/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('query', type({ 'include?': 'string' })),
    sValidator('header', type({ 'x-api-token': 'string', 'x-requested-with': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/credits/:id/edit',
    sValidator('param', type({ id: 'string' })),
    sValidator('query', type({ 'include?': 'string' })),
    sValidator('header', type({ 'x-api-token': 'string', 'x-requested-with': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/credits/create',
    sValidator('query', type({ 'include?': 'string' })),
    sValidator('header', type({ 'x-api-token': 'string', 'x-requested-with': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/credits/bulk',
    sValidator('query', type({ 'index?': 'string' })),
    sValidator('header', type({ 'x-api-token': 'string', 'x-requested-with': 'string' })),
    sValidator('json', GenericBulkActionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/credit/:invitation_key/download',
    sValidator('param', type({ invitation_key: 'string' })),
    sValidator('query', type({ 'include?': 'string' })),
    sValidator('header', type({ 'x-api-token': 'string', 'x-requested-with': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/credits/:id/upload',
    sValidator('param', type({ id: 'string' })),
    sValidator('query', type({ 'include?': 'string' })),
    sValidator('header', type({ 'x-api-token': 'string', 'x-requested-with': 'string' })),
    sValidator(
      'form',
      type({
        '_method?': 'string',
        'documents?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type('File').describe('Array of binary documents for upload')).array(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/credits/:credit/:action',
    sValidator(
      'param',
      type({
        credit: 'string',
        action:
          "'mark_paid' | 'clone_to_credit' | 'mark_sent' | 'archive' | 'restore' | 'delete' | 'email' | 'send_email' | 'download'",
      }),
    ),
    sValidator('header', type({ 'x-api-token': 'string', 'x-requested-with': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/documents/:document',
    sValidator('param', type({ document: 'string' })),
    sValidator('header', type({ 'x-api-token': 'string', 'x-requested-with': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/documents/:document',
    sValidator('param', type({ document: 'string' })),
    sValidator('header', type({ 'x-api-token': 'string', 'x-requested-with': 'string' })),
    sValidator('json', DocumentUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/documents/:document',
    sValidator('param', type({ document: 'string' })),
    sValidator('header', type({ 'x-api-token': 'string', 'x-requested-with': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/documents/:document/edit',
    sValidator('param', type({ document: 'string' })),
    sValidator('header', type({ 'x-api-token': 'string', 'x-requested-with': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/documents/bulk',
    sValidator('header', type({ 'x-api-token': 'string', 'x-requested-with': 'string' })),
    sValidator('json', DocumentBulkRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/tags',
    sValidator(
      'query',
      type({
        'index?': 'string',
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        entity_type: "'task' | 'project'",
        'filter?': 'string',
        'sort?': 'string',
      }),
    ),
    sValidator('header', type({ 'x-api-token': 'string', 'x-requested-with': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/tags',
    sValidator('header', type({ 'x-api-token': 'string', 'x-requested-with': 'string' })),
    sValidator('json', TagRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/tags/create',
    sValidator('header', type({ 'x-api-token': 'string', 'x-requested-with': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/tags/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('header', type({ 'x-api-token': 'string', 'x-requested-with': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/tags/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('header', type({ 'x-api-token': 'string', 'x-requested-with': 'string' })),
    sValidator(
      'json',
      type({
        'name?': type('string').narrow(
          (data, ctx) => [...data].length <= 191 || ctx.mustBe('at most 191 characters'),
        ),
        'color?': type(type('string').and(/^#(?:[0-9a-fA-F]{3}){1,2}$/)).or('null'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/tags/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('header', type({ 'x-api-token': 'string', 'x-requested-with': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/tags/:id/edit',
    sValidator('param', type({ id: 'string' })),
    sValidator('header', type({ 'x-api-token': 'string', 'x-requested-with': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/tags/bulk',
    sValidator('query', type({ action: "'archive' | 'restore' | 'delete'" })),
    sValidator('header', type({ 'x-api-token': 'string', 'x-requested-with': 'string' })),
    sValidator('json', TagBulkActionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/locations',
    sValidator(
      'query',
      type({
        'index?': 'string',
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'sort?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'name?': 'string',
      }),
    ),
    sValidator('header', type({ 'x-api-token': 'string', 'x-requested-with': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/locations',
    sValidator('query', type({ 'index?': 'string' })),
    sValidator('header', type({ 'x-api-token': 'string', 'x-requested-with': 'string' })),
    sValidator('json', LocationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/locations/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('query', type({ 'index?': 'string' })),
    sValidator('header', type({ 'x-api-token': 'string', 'x-requested-with': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/locations/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('query', type({ 'index?': 'string' })),
    sValidator('header', type({ 'x-api-token': 'string', 'x-requested-with': 'string' })),
    sValidator('json', LocationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/locations/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('header', type({ 'x-api-token': 'string', 'x-requested-with': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/locations/:id/edit',
    sValidator('param', type({ id: 'string' })),
    sValidator('query', type({ 'index?': 'string' })),
    sValidator('header', type({ 'x-api-token': 'string', 'x-requested-with': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/locations/create',
    sValidator('query', type({ 'index?': 'string' })),
    sValidator('header', type({ 'x-api-token': 'string', 'x-requested-with': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/locations/bulk',
    sValidator('query', type({ 'index?': 'string' })),
    sValidator('header', type({ 'x-api-token': 'string', 'x-requested-with': 'string' })),
    sValidator('json', GenericBulkActionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/recurring_invoices',
    sValidator(
      'query',
      type({
        'include?': 'string',
        'index?': 'string',
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'sort?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'client_id?': 'string',
        'created_at?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'updated_at?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'is_deleted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'filter_deleted_clients?': 'string',
        'vendor_id?': 'string',
        'filter?': 'string',
        'client_status?': 'string',
        'number?': 'string',
        'product_key?': 'string',
        'next_send_between?': 'string',
        'frequency_id?': 'string',
      }),
    ),
    sValidator('header', type({ 'x-api-token': 'string', 'x-requested-with': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/recurring_invoices',
    sValidator('query', type({ 'include?': 'string' })),
    sValidator('header', type({ 'x-api-token': 'string', 'x-requested-with': 'string' })),
    sValidator('json', RecurringInvoiceRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/recurring_invoices/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('query', type({ 'include?': 'string' })),
    sValidator('header', type({ 'x-api-token': 'string', 'x-requested-with': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/recurring_invoices/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('query', type({ 'include?': 'string' })),
    sValidator('header', type({ 'x-api-token': 'string', 'x-requested-with': 'string' })),
    sValidator('json', RecurringInvoiceRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/recurring_invoices/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('query', type({ 'include?': 'string' })),
    sValidator('header', type({ 'x-api-token': 'string', 'x-requested-with': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/recurring_invoices/:id/edit',
    sValidator('param', type({ id: 'string' })),
    sValidator('query', type({ 'include?': 'string' })),
    sValidator('header', type({ 'x-api-token': 'string', 'x-requested-with': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/recurring_invoices/create',
    sValidator('query', type({ 'include?': 'string' })),
    sValidator('header', type({ 'x-api-token': 'string', 'x-requested-with': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/recurring_invoices/bulk',
    sValidator('query', type({ 'index?': 'string' })),
    sValidator('header', type({ 'x-api-token': 'string', 'x-requested-with': 'string' })),
    sValidator(
      'json',
      type({
        'action?': type('string').describe(
          'The action to be performed, options include:  \n- `start`  \n  Starts (or restarts) the recurring invoice. **note** if the recurring invoice has been stopped for a long time, it will attempt to catch back up firing a new Invoice every hour per interval that has been missed.  \n  If you do not wish to have the recurring invoice catch up, you should set the next_send_date to the correct date you wish the recurring invoice to commence from.\n- `stop`  \n  Stops the recurring invoice. \n- `send_now`  \n  Force sends the recurring invoice - this option is only available when the recurring invoice is in a draft state.  \n- `restore`  \n  Restores the recurring invoice from an archived or deleted state.\n- `archive`  \n  Archives the recurring invoice. The recurring invoice will not fire in this state.\n- `delete`  \n  Deletes a recurring invoice.  \n',
        ),
        'ids?': type(
          type('string').describe(
            "Array of hashed IDs to be bulk 'actioned - ['D2J234DFA','D2J234DFA','D2J234DFA']",
          ),
        ).array(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/recurring_invoices/:id/upload',
    sValidator('param', type({ id: 'string' })),
    sValidator('query', type({ 'include?': 'string' })),
    sValidator('header', type({ 'x-api-token': 'string', 'x-requested-with': 'string' })),
    sValidator(
      'form',
      type({
        '_method?': 'string',
        'documents?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type('File').describe('Array of binary documents for upload')).array(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/tasks',
    sValidator(
      'query',
      type({
        'include?': 'string',
        'index?': 'string',
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'sort?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    sValidator('header', type({ 'x-api-token': 'string', 'x-requested-with': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/tasks',
    sValidator('query', type({ 'include?': 'string' })),
    sValidator('header', type({ 'x-api-token': 'string', 'x-requested-with': 'string' })),
    sValidator('json', TaskRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/tasks/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('query', type({ 'include?': 'string' })),
    sValidator('header', type({ 'x-api-token': 'string', 'x-requested-with': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/tasks/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('query', type({ 'include?': 'string' })),
    sValidator('header', type({ 'x-api-token': 'string', 'x-requested-with': 'string' })),
    sValidator('json', TaskRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/tasks/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('query', type({ 'include?': 'string' })),
    sValidator('header', type({ 'x-api-token': 'string', 'x-requested-with': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/tasks/:id/edit',
    sValidator('param', type({ id: 'string' })),
    sValidator('query', type({ 'include?': 'string' })),
    sValidator('header', type({ 'x-api-token': 'string', 'x-requested-with': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/tasks/create',
    sValidator('query', type({ 'include?': 'string' })),
    sValidator('header', type({ 'x-api-token': 'string', 'x-requested-with': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/tasks/bulk',
    sValidator('query', type({ 'index?': 'string' })),
    sValidator('header', type({ 'x-api-token': 'string', 'x-requested-with': 'string' })),
    sValidator('json', GenericBulkActionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/tasks/:id/upload',
    sValidator('param', type({ id: 'string' })),
    sValidator('query', type({ 'include?': 'string' })),
    sValidator('header', type({ 'x-api-token': 'string', 'x-requested-with': 'string' })),
    sValidator(
      'form',
      type({
        '_method?': 'string',
        'documents?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type('File').describe('Array of binary documents for upload')).array(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/tasks/sort',
    sValidator('query', type({ 'include?': 'string' })),
    sValidator('header', type({ 'x-api-token': 'string', 'x-requested-with': 'string' })),
    sValidator('json', TaskSortRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/designs/set/default',
    sValidator('header', type({ 'x-api-token': 'string', 'x-requested-with': 'string' })),
    sValidator('json', DesignDefaultRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/quotes',
    sValidator(
      'query',
      type({
        'include?': 'string',
        'index?': 'string',
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'sort?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'status?': 'string',
        'client_id?': 'string',
        'created_at?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'updated_at?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'is_deleted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'filter_deleted_clients?': 'string',
        'vendor_id?': 'string',
        'filter?': 'string',
        'client_status?': 'string',
        'number?': 'string',
      }),
    ),
    sValidator('header', type({ 'x-api-token': 'string', 'x-requested-with': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/quotes',
    sValidator('query', type({ 'include?': 'string' })),
    sValidator('header', type({ 'x-api-token': 'string', 'x-requested-with': 'string' })),
    sValidator('json', QuoteRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/quotes/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('query', type({ 'include?': 'string' })),
    sValidator('header', type({ 'x-api-token': 'string', 'x-requested-with': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/quotes/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('query', type({ 'include?': 'string' })),
    sValidator('header', type({ 'x-api-token': 'string', 'x-requested-with': 'string' })),
    sValidator('json', QuoteRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/quotes/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('query', type({ 'include?': 'string' })),
    sValidator('header', type({ 'x-api-token': 'string', 'x-requested-with': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/quotes/:id/edit',
    sValidator('param', type({ id: 'string' })),
    sValidator('query', type({ 'include?': 'string' })),
    sValidator('header', type({ 'x-api-token': 'string', 'x-requested-with': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/quotes/create',
    sValidator('query', type({ 'include?': 'string' })),
    sValidator('header', type({ 'x-api-token': 'string', 'x-requested-with': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/quotes/bulk',
    sValidator('query', type({ 'index?': 'string' })),
    sValidator('header', type({ 'x-api-token': 'string', 'x-requested-with': 'string' })),
    sValidator(
      'json',
      type({
        'action?': type('string').describe(
          'The action to be performed, options include:  \n- `approve`  \n  Bulk approve an array of quotes  \n- `convert`  \n  Bulk convert an array of quotes to invoices  \n- `send_email`  \n  Bulk send an array of quotes as emails  \n- `mark_sent`  \n  Bulk mark an array of quotes as sent  \n- `restore`  \n  Restores an array of quotes  \n- `delete`  \n  Deletes an array of invoices  \n- `archive`  \n  Archives an array of invoices  \n',
        ),
        'ids?': type(
          type('string').describe(
            "Array of hashed IDs to be bulk 'actioned - ['D2J234DFA','D2J234DFA','D2J234DFA']",
          ),
        ).array(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/quotes/:id/:action',
    sValidator('param', type({ id: 'string', action: 'string' })),
    sValidator('query', type({ 'include?': 'string' })),
    sValidator('header', type({ 'x-api-token': 'string', 'x-requested-with': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/quote/:invitation_key/download',
    sValidator('param', type({ invitation_key: 'string' })),
    sValidator('query', type({ 'include?': 'string' })),
    sValidator('header', type({ 'x-api-token': 'string', 'x-requested-with': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/quotes/:id/upload',
    sValidator('param', type({ id: 'string' })),
    sValidator('query', type({ 'include?': 'string' })),
    sValidator('header', type({ 'x-api-token': 'string', 'x-requested-with': 'string' })),
    sValidator(
      'form',
      type({
        '_method?': 'string',
        'documents?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type('File').describe('Array of binary documents for upload')).array(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/invoices',
    sValidator(
      'query',
      type({
        'include?': 'string',
        'index?': 'string',
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'sort?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'status?': 'string',
        'client_id?': 'string',
        'created_at?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'updated_at?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'is_deleted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'filter_deleted_clients?': 'string',
        'vendor_id?': 'string',
        'client_status?': 'string',
        'number?': 'string',
        'filter?': 'string',
        'without_deleted_clients?': 'string',
        'overdue?': 'string',
        'payable?': 'string',
        'private_notes?': 'string',
        'date?': 'string',
        'date_range?': 'string',
        'status_id?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('header', type({ 'x-api-token': 'string', 'x-requested-with': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/invoices',
    sValidator('query', type({ 'include?': 'string' })),
    sValidator('header', type({ 'x-api-token': 'string', 'x-requested-with': 'string' })),
    sValidator('json', InvoiceRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/invoices/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('query', type({ 'include?': 'string' })),
    sValidator('header', type({ 'x-api-token': 'string', 'x-requested-with': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/invoices/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('query', type({ 'include?': 'string' })),
    sValidator('header', type({ 'x-api-token': 'string', 'x-requested-with': 'string' })),
    sValidator('json', InvoiceRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/invoices/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('query', type({ 'include?': 'string' })),
    sValidator('header', type({ 'x-api-token': 'string', 'x-requested-with': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/invoices/:id/edit',
    sValidator('param', type({ id: 'string' })),
    sValidator('query', type({ 'include?': 'string' })),
    sValidator('header', type({ 'x-api-token': 'string', 'x-requested-with': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v1/invoices/create', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/v1/invoices/bulk',
    sValidator('query', type({ 'index?': 'string' })),
    sValidator('header', type({ 'x-api-token': 'string', 'x-requested-with': 'string' })),
    sValidator(
      'json',
      type({
        'email_type?': type('string').describe(
          'The email type to be sent, when bulk emailing invoices options include:\n- `invoice` (default)\n- `quote`\n- `credit`\n- `payment`\n- `payment_partial`\n- `statement`\n- `reminder1`\n- `reminder2`\n- `reminder3`\n- `reminder_endless`\n- `custom1`\n- `custom2`\n- `custom3`\n- `purchase_order`\n- `email_quote_template_reminder1`\n',
        ),
        'action?': type('string').describe(
          'The action to be performed, options include:  \n- `bulk_download`  \n  Bulk download an array of invoice PDFs (These are sent to the admin via email.)  \n- `download`  \n  Download a single PDF. (Returns a single PDF object)  \n- `bulk_print`  \n  Merges an array of Invoice PDFs for easy one click printing.  \n- `auto_bill`  \n  Attempts to automatically bill the invoices with the payment method on file.  \n- `clone_to_invoice`  \n  Returns a clone of the invoice.  \n- `clone_to_quote`  \n  Returns a quote cloned using the properties of the given invoice.  \n- `mark_paid`  \n  Marks an array of invoices as paid.  \n- `mark_sent`  \n  Marks an array of invoices as sent.  \n- `restore`  \n  Restores an array of invoices  \n- `delete`  \n  Deletes an array of invoices  \n- `archive`  \n  Archives an array of invoices  \n- `cancel`  \n  Cancels an array of invoices  \n- `email`  \n  Emails an array of invoices  \n- `send_email`  \n  Emails an array of invoices. Requires additional properties to be sent. `email_type`  \n',
        ),
        'ids?': type(
          type('string').describe(
            "Array of hashed IDs to be bulk 'actioned - ['D2J234DFA','D2J234DFA','D2J234DFA']",
          ),
        ).array(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/invoices/:id/:action',
    sValidator('param', type({ id: 'string', action: 'string' })),
    sValidator('query', type({ 'include?': 'string' })),
    sValidator('header', type({ 'x-api-token': 'string', 'x-requested-with': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/invoice/:invitation_key/download',
    sValidator('param', type({ invitation_key: 'string' })),
    sValidator('query', type({ 'include?': 'string' })),
    sValidator('header', type({ 'x-api-token': 'string', 'x-requested-with': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/invoices/:id/download',
    sValidator('param', type({ id: 'string' })),
    sValidator('header', type({ 'x-api-token': 'string', 'x-requested-with': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/invoices/:id/delivery_note',
    sValidator('param', type({ id: 'string' })),
    sValidator('query', type({ 'include?': 'string' })),
    sValidator('header', type({ 'x-api-token': 'string', 'x-requested-with': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/invoices/:id/upload',
    sValidator('param', type({ id: 'string' })),
    sValidator('query', type({ 'include?': 'string' })),
    sValidator('header', type({ 'x-api-token': 'string', 'x-requested-with': 'string' })),
    sValidator(
      'form',
      type({
        '_method?': 'string',
        'documents?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type('File').describe('Array of binary documents for upload')).array(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/invoices/:invoice/payment_schedule',
    sValidator('param', type({ invoice: 'string' })),
    sValidator('header', type({ 'x-api-token': 'string', 'x-requested-with': 'string' })),
    sValidator('json', InvoicePaymentScheduleRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/invoices/:invoice/payment_schedule',
    sValidator('param', type({ invoice: 'string' })),
    sValidator('header', type({ 'x-api-token': 'string', 'x-requested-with': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/invoices/update_reminders',
    sValidator('header', type({ 'x-api-token': 'string', 'x-requested-with': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/projects',
    sValidator(
      'query',
      type({
        'include?': 'string',
        'index?': 'string',
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'sort?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    sValidator('header', type({ 'x-api-token': 'string', 'x-requested-with': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/projects',
    sValidator('query', type({ 'include?': 'string' })),
    sValidator('header', type({ 'x-api-token': 'string', 'x-requested-with': 'string' })),
    sValidator('json', ProjectRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/projects/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('query', type({ 'include?': 'string' })),
    sValidator('header', type({ 'x-api-token': 'string', 'x-requested-with': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/projects/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('query', type({ 'include?': 'string' })),
    sValidator('header', type({ 'x-api-token': 'string', 'x-requested-with': 'string' })),
    sValidator('json', ProjectRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/projects/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('query', type({ 'include?': 'string' })),
    sValidator('header', type({ 'x-api-token': 'string', 'x-requested-with': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/projects/:id/edit',
    sValidator('param', type({ id: 'string' })),
    sValidator('query', type({ 'include?': 'string' })),
    sValidator('header', type({ 'x-api-token': 'string', 'x-requested-with': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/projects/create',
    sValidator('query', type({ 'include?': 'string' })),
    sValidator('header', type({ 'x-api-token': 'string', 'x-requested-with': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/projects/bulk',
    sValidator('query', type({ 'index?': 'string' })),
    sValidator('header', type({ 'x-api-token': 'string', 'x-requested-with': 'string' })),
    sValidator('json', GenericBulkActionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/projects/:id/upload',
    sValidator('param', type({ id: 'string' })),
    sValidator('query', type({ 'include?': 'string' })),
    sValidator('header', type({ 'x-api-token': 'string', 'x-requested-with': 'string' })),
    sValidator(
      'form',
      type({
        '_method?': 'string',
        'documents?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type('File').describe('Array of binary documents for upload')).array(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/vendors',
    sValidator(
      'query',
      type({
        'include?': 'string',
        'index?': 'string',
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'sort?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    sValidator('header', type({ 'x-api-token': 'string', 'x-requested-with': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/vendors',
    sValidator('query', type({ 'include?': 'string' })),
    sValidator('header', type({ 'x-api-token': 'string', 'x-requested-with': 'string' })),
    sValidator('json', VendorRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/vendors/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('query', type({ 'include?': 'string' })),
    sValidator('header', type({ 'x-api-token': 'string', 'x-requested-with': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/vendors/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('query', type({ 'include?': 'string' })),
    sValidator('header', type({ 'x-api-token': 'string', 'x-requested-with': 'string' })),
    sValidator('json', VendorRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/vendors/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('query', type({ 'include?': 'string' })),
    sValidator('header', type({ 'x-api-token': 'string', 'x-requested-with': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/vendors/:id/edit',
    sValidator('param', type({ id: 'string' })),
    sValidator('query', type({ 'include?': 'string' })),
    sValidator('header', type({ 'x-api-token': 'string', 'x-requested-with': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/vendors/create',
    sValidator('query', type({ 'include?': 'string' })),
    sValidator('header', type({ 'x-api-token': 'string', 'x-requested-with': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/vendors/bulk',
    sValidator('query', type({ 'index?': 'string' })),
    sValidator('header', type({ 'x-api-token': 'string', 'x-requested-with': 'string' })),
    sValidator('json', GenericBulkActionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/vendors/:id/upload',
    sValidator('param', type({ id: 'string' })),
    sValidator('query', type({ 'include?': 'string' })),
    sValidator('header', type({ 'x-api-token': 'string', 'x-requested-with': 'string' })),
    sValidator(
      'form',
      type({
        '_method?': 'string',
        'documents?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type('File').describe('Array of binary documents for upload')).array(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/payments',
    sValidator(
      'query',
      type({
        'include?': 'string',
        'index?': 'string',
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'sort?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'status?': 'string',
        'client_id?': 'string',
        'created_at?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'updated_at?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'is_deleted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'filter_deleted_clients?': 'string',
        'vendor_id?': 'string',
        'filter?': 'string',
        'number?': 'string',
      }),
    ),
    sValidator('header', type({ 'x-api-token': 'string', 'x-requested-with': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/payments',
    sValidator(
      'query',
      type({
        'include?': 'string',
        'email_receipt?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator('header', type({ 'x-api-token': 'string', 'x-requested-with': 'string' })),
    sValidator('json', PaymentRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/payments/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('query', type({ 'include?': 'string' })),
    sValidator('header', type({ 'x-api-token': 'string', 'x-requested-with': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/payments/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('query', type({ 'include?': 'string' })),
    sValidator('header', type({ 'x-api-token': 'string', 'x-requested-with': 'string' })),
    sValidator('json', PaymentRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/payments/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('query', type({ 'include?': 'string' })),
    sValidator('header', type({ 'x-api-token': 'string', 'x-requested-with': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/payments/:id/edit',
    sValidator('param', type({ id: 'string' })),
    sValidator('query', type({ 'include?': 'string' })),
    sValidator('header', type({ 'x-api-token': 'string', 'x-requested-with': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/payments/create',
    sValidator('query', type({ 'include?': 'string' })),
    sValidator('header', type({ 'x-api-token': 'string', 'x-requested-with': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/payments/refund',
    sValidator('query', type({ 'include?': 'string' })),
    sValidator('header', type({ 'x-api-token': 'string', 'x-requested-with': 'string' })),
    sValidator('json', PaymentSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/payments/bulk',
    sValidator('query', type({ 'index?': 'string' })),
    sValidator('header', type({ 'x-api-token': 'string', 'x-requested-with': 'string' })),
    sValidator('json', GenericBulkActionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/payments/:id/upload',
    sValidator('param', type({ id: 'string' })),
    sValidator('query', type({ 'include?': 'string' })),
    sValidator('header', type({ 'x-api-token': 'string', 'x-requested-with': 'string' })),
    sValidator(
      'form',
      type({
        '_method?': 'string',
        'documents?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type('File').describe('Array of binary documents for upload')).array(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/emails/clientHistory/:client',
    sValidator('param', type({ client: 'string' })),
    sValidator('header', type({ 'x-api-token': 'string', 'x-requested-with': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/emails/entityHistory',
    sValidator('header', type({ 'x-api-token': 'string', 'x-requested-with': 'string' })),
    sValidator('json', EntityEmailHistoryRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/clients',
    sValidator(
      'query',
      type({
        'include?': 'string',
        'index?': 'string',
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'sort?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'status?': 'string',
        'created_at?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'updated_at?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'is_deleted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'filter_deleted_clients?': 'string',
        'name?': 'string',
        'balance?': 'string',
        'between_balance?': 'string',
        'email?': 'string',
        'id_number?': 'string',
        'number?': 'string',
        'filter?': 'string',
        'group?': 'string',
        'client_id?': 'string',
      }),
    ),
    sValidator('header', type({ 'x-api-token': 'string', 'x-requested-with': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/clients',
    sValidator('query', type({ 'index?': 'string', 'include?': 'string' })),
    sValidator('header', type({ 'x-api-token': 'string', 'x-requested-with': 'string' })),
    sValidator('json', ClientRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/clients/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('query', type({ 'index?': 'string', 'include?': 'string' })),
    sValidator('header', type({ 'x-api-token': 'string', 'x-requested-with': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/clients/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('query', type({ 'index?': 'string', 'include?': 'string' })),
    sValidator('header', type({ 'x-api-token': 'string', 'x-requested-with': 'string' })),
    sValidator('json', ClientRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/clients/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('query', type({ 'index?': 'string', 'include?': 'string' })),
    sValidator('header', type({ 'x-api-token': 'string', 'x-requested-with': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/clients/:id/edit',
    sValidator('param', type({ id: 'string' })),
    sValidator('query', type({ 'index?': 'string', 'include?': 'string' })),
    sValidator('header', type({ 'x-api-token': 'string', 'x-requested-with': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/clients/create',
    sValidator('query', type({ 'index?': 'string', 'include?': 'string' })),
    sValidator('header', type({ 'x-api-token': 'string', 'x-requested-with': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/clients/bulk',
    sValidator('query', type({ 'index?': 'string', 'include?': 'string' })),
    sValidator('header', type({ 'x-api-token': 'string', 'x-requested-with': 'string' })),
    sValidator('json', GenericBulkActionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/clients/:id/upload',
    sValidator('param', type({ id: 'string' })),
    sValidator('query', type({ 'index?': 'string', 'include?': 'string' })),
    sValidator('header', type({ 'x-api-token': 'string', 'x-requested-with': 'string' })),
    sValidator(
      'form',
      type({
        '_method?': 'string',
        'documents[]?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(type('File').describe('The file contents')).array(),
          )
          .describe(
            "Array of files to upload. The files should be sent with the key name 'documents[]'.\n\nSupported file types:\n- PDF (.pdf)\n- Word (.doc, .docx)\n- Excel (.xls, .xlsx)\n- Images (.jpg, .jpeg, .png)\n- Text (.txt)\n\nMaximum file size: 20MB per file\n",
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/clients/:id/purge',
    sValidator('param', type({ id: 'string' })),
    sValidator(
      'header',
      type({ 'x-api-token': 'string', 'x-requested-with': 'string', 'x-api-password': 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/clients/:id/:mergeable_client_hashed_id/merge',
    sValidator('param', type({ id: 'string', mergeable_client_hashed_id: 'string' })),
    sValidator('query', type({ 'index?': 'string', 'include?': 'string' })),
    sValidator(
      'header',
      type({ 'x-api-token': 'string', 'x-requested-with': 'string', 'x-api-password': 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/client_statement',
    sValidator(
      'query',
      type({
        'index?': 'string',
        'include?': 'string',
        'send_email?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator('header', type({ 'x-api-token': 'string', 'x-requested-with': 'string' })),
    sValidator(
      'json',
      type({
        'start_date?': type('string').describe(
          'The start date of the statement period - format Y-m-d',
        ),
        'end_date?': type('string').describe(
          'The start date of the statement period - format Y-m-d',
        ),
        'client_id?': type('string').describe('The hashed ID of the client'),
        'show_payments_table?': type('boolean').describe(
          'Flag which determines if the payments table is shown',
        ),
        'show_credits_table?': type('boolean').describe(
          'Flag which determines if the credits table is shown',
        ),
        'show_aging_table?': type('boolean').describe(
          'Flag which determines if the aging table is shown',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/reactivate_email/:bounce_id',
    sValidator('param', type({ bounce_id: 'string' })),
    sValidator('query', type({ 'index?': 'string', 'include?': 'string' })),
    sValidator('header', type({ 'x-api-token': 'string', 'x-requested-with': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/clients/:client/updateTaxData',
    sValidator('param', type({ client: 'string' })),
    sValidator('query', type({ 'index?': 'string', 'include?': 'string' })),
    sValidator('header', type({ 'x-api-token': 'string', 'x-requested-with': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/clients/:client/documents',
    sValidator('param', type({ client: 'string' })),
    sValidator(
      'query',
      type({
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'filter?': 'string',
        'sort?': 'string',
      }),
    ),
    sValidator('header', type({ 'x-api-token': 'string', 'x-requested-with': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/clients/:client/show_settings',
    sValidator('param', type({ client: 'string' })),
    sValidator('header', type({ 'x-api-token': 'string', 'x-requested-with': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/clients/:client/vat_status',
    sValidator('param', type({ client: 'string' })),
    sValidator('header', type({ 'x-api-token': 'string', 'x-requested-with': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/purchase_orders',
    sValidator(
      'query',
      type({
        'include?': 'string',
        'index?': 'string',
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'sort?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    sValidator('header', type({ 'x-api-token': 'string', 'x-requested-with': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/purchase_orders',
    sValidator('query', type({ 'include?': 'string' })),
    sValidator('header', type({ 'x-api-token': 'string', 'x-requested-with': 'string' })),
    sValidator('json', PurchaseOrderRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/purchase_orders/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('query', type({ 'include?': 'string' })),
    sValidator('header', type({ 'x-api-token': 'string', 'x-requested-with': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/purchase_orders/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('query', type({ 'include?': 'string' })),
    sValidator('header', type({ 'x-api-token': 'string', 'x-requested-with': 'string' })),
    sValidator('json', PurchaseOrderRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/purchase_orders/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('query', type({ 'include?': 'string' })),
    sValidator('header', type({ 'x-api-token': 'string', 'x-requested-with': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/purchase_orders/:id/edit',
    sValidator('param', type({ id: 'string' })),
    sValidator('query', type({ 'include?': 'string' })),
    sValidator('header', type({ 'x-api-token': 'string', 'x-requested-with': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/purchase_orders/create',
    sValidator('query', type({ 'include?': 'string' })),
    sValidator('header', type({ 'x-api-token': 'string', 'x-requested-with': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/purchase_orders/bulk',
    sValidator('query', type({ 'index?': 'string' })),
    sValidator('header', type({ 'x-api-token': 'string', 'x-requested-with': 'string' })),
    sValidator('json', GenericBulkActionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/purchase_orders/:id/:action',
    sValidator('param', type({ id: 'string', action: 'string' })),
    sValidator('query', type({ 'include?': 'string' })),
    sValidator('header', type({ 'x-api-token': 'string', 'x-requested-with': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/purchase_orders/:id/upload',
    sValidator('param', type({ id: 'string' })),
    sValidator('query', type({ 'include?': 'string' })),
    sValidator('header', type({ 'x-api-token': 'string', 'x-requested-with': 'string' })),
    sValidator(
      'form',
      type({
        '_method?': 'string',
        'documents?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type('File').describe('Array of binary documents for upload')).array(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/purchase_order/:invitation_key/download',
    sValidator('param', type({ invitation_key: 'string' })),
    sValidator('query', type({ 'include?': 'string' })),
    sValidator('header', type({ 'x-api-token': 'string', 'x-requested-with': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/charts/chart_summary',
    sValidator('header', type({ 'x-api-token': 'string', 'x-requested-with': 'string' })),
    sValidator('json', ChartDateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/charts/entity_totals',
    sValidator('header', type({ 'x-api-token': 'string', 'x-requested-with': 'string' })),
    sValidator(
      'json',
      type({
        entity: type(
          "'clients' | 'invoices' | 'quotes' | 'credits' | 'payments' | 'recurring_invoices' | 'purchase_orders' | 'expenses' | 'recurring_expenses'",
        ).describe(
          'clients: balance. invoices: balance of sent and partial invoices. quotes: amount of sent and approved quotes that are not converted or expired. credits: balance of sent and partial credits. payments: unapplied amount, less refunds of it, of completed and partially refunded payments. recurring_invoices: amount of active recurring invoices. purchase_orders: balance of sent and accepted purchase orders. expenses: amount with exclusive taxes of expenses to be invoiced that are not invoiced. recurring_expenses: amount with exclusive taxes of active recurring expenses with cycles remaining.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/charts/analytics_summary',
    sValidator('header', type({ 'x-api-token': 'string', 'x-requested-with': 'string' })),
    sValidator('json', ChartDateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/charts/analytics_totals',
    sValidator('header', type({ 'x-api-token': 'string', 'x-requested-with': 'string' })),
    sValidator('json', ChartDateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/charts/cashflow_forecast',
    sValidator('header', type({ 'x-api-token': 'string', 'x-requested-with': 'string' })),
    sValidator('json', ChartForecastRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/charts/client_payment_analytics',
    sValidator('header', type({ 'x-api-token': 'string', 'x-requested-with': 'string' })),
    sValidator('json', ChartDateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/charts/project_analytics/:project',
    sValidator('param', type({ project: 'string' })),
    sValidator('header', type({ 'x-api-token': 'string', 'x-requested-with': 'string' })),
    sValidator('json', ChartDateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/charts/project_burnup/:project',
    sValidator('param', type({ project: 'string' })),
    sValidator('header', type({ 'x-api-token': 'string', 'x-requested-with': 'string' })),
    sValidator('json', ProjectBurnupRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/products',
    sValidator(
      'query',
      type({
        'include?': 'string',
        'index?': 'string',
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'sort?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'status?': 'string',
        'client_id?': 'string',
        'created_at?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'updated_at?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'is_deleted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'filter_deleted_clients?': 'string',
        'vendor_id?': 'string',
        'filter?': 'string',
        'product_key?': 'string',
      }),
    ),
    sValidator('header', type({ 'x-api-token': 'string', 'x-requested-with': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/products',
    sValidator('query', type({ 'include?': 'string' })),
    sValidator('header', type({ 'x-api-token': 'string', 'x-requested-with': 'string' })),
    sValidator('json', ProductRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/products/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('query', type({ 'include?': 'string' })),
    sValidator('header', type({ 'x-api-token': 'string', 'x-requested-with': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/products/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('query', type({ 'include?': 'string' })),
    sValidator('header', type({ 'x-api-token': 'string', 'x-requested-with': 'string' })),
    sValidator('json', ProductRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/products/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('query', type({ 'include?': 'string' })),
    sValidator('header', type({ 'x-api-token': 'string', 'x-requested-with': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/products/:id/edit',
    sValidator('param', type({ id: 'string' })),
    sValidator('query', type({ 'include?': 'string' })),
    sValidator('header', type({ 'x-api-token': 'string', 'x-requested-with': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/products/create',
    sValidator('query', type({ 'include?': 'string' })),
    sValidator('header', type({ 'x-api-token': 'string', 'x-requested-with': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/products/bulk',
    sValidator('query', type({ 'index?': 'string' })),
    sValidator('header', type({ 'x-api-token': 'string', 'x-requested-with': 'string' })),
    sValidator('json', ProductBulkActionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/products/:id/upload',
    sValidator('param', type({ id: 'string' })),
    sValidator('query', type({ 'include?': 'string' })),
    sValidator('header', type({ 'x-api-token': 'string', 'x-requested-with': 'string' })),
    sValidator(
      'form',
      type({
        '_method?': 'string',
        'documents?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('unknown[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
