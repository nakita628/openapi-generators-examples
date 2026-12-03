import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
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
      v.partial(
        v.object({
          include: v.string(),
          include_static: v.pipe(v.string(), v.metadata({ examples: ['include_static=true'] })),
          clear_cache: v.pipe(v.string(), v.metadata({ examples: ['clear_cache=true'] })),
        }),
      ),
    ),
    sValidator(
      'header',
      v.object({
        'x-api-secret': v.optional(v.pipe(v.string(), v.metadata({ examples: ['password'] }))),
        'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    sValidator(
      'json',
      v.object({
        email: v.pipe(
          v.string(),
          v.description('The users email address.'),
          v.metadata({ examples: ['demo@invoiceninja.com'] }),
        ),
        password: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The user password. Optional when performing passkey passwordless login.',
            ),
            v.metadata({ examples: ['Password0'] }),
          ),
        ),
        one_time_password: v.optional(
          v.pipe(
            v.string(),
            v.description('The one time password if 2FA is enabled'),
            v.metadata({ examples: ['123456'] }),
          ),
        ),
        passkey_challenge_token: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Challenge token returned by passkey login options or second-factor challenge.',
            ),
            v.metadata({ examples: ['f8f0cf1f4f6c4de5b6d6c5d4a0f8e5b2b89e1f1a'] }),
          ),
        ),
        passkey_authentication: v.optional(
          v.pipe(v.any(), v.description('WebAuthn assertion payload.')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/activities',
    sValidator(
      'query',
      v.partial(
        v.object({
          include: v.string(),
          index: v.pipe(v.string(), v.metadata({ examples: ['user'] })),
          per_page: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.metadata({ examples: [20] }),
          ),
          page: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.metadata({ examples: [1] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      v.object({
        'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/activities/download_entity/:activity_id',
    sValidator('param', v.object({ activity_id: v.string() })),
    sValidator('query', v.partial(v.object({ include: v.string() }))),
    sValidator(
      'header',
      v.object({
        'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/activities/entity',
    sValidator(
      'header',
      v.object({
        'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    sValidator('json', v.object({})),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/activities/notes',
    sValidator(
      'header',
      v.object({
        'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    sValidator('json', v.object({})),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/passkeys/login/options',
    sValidator(
      'json',
      v.object({ email: v.pipe(v.string(), v.metadata({ examples: ['demo@invoiceninja.com'] })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/settings/passkeys',
    sValidator(
      'header',
      v.object({ 'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/settings/passkeys',
    sValidator(
      'header',
      v.object({ 'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })) }),
    ),
    sValidator(
      'json',
      v.object({ challenge_token: v.string(), credential: v.any(), name: v.optional(v.string()) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/settings/passkeys/options',
    sValidator(
      'header',
      v.object({ 'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/settings/passkeys/:passkey',
    sValidator('param', v.object({ passkey: v.string() })),
    sValidator(
      'header',
      v.object({ 'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/refresh',
    sValidator(
      'query',
      v.partial(
        v.object({
          updated_at: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })),
          include_static: v.pipe(v.string(), v.metadata({ examples: ['include_static=true'] })),
          clear_cache: v.pipe(v.string(), v.metadata({ examples: ['clear_cache=true'] })),
        }),
      ),
    ),
    sValidator(
      'header',
      v.object({
        'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    sValidator(
      'json',
      v.partial(
        v.object({
          updated_at: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'Return only data changed since this Unix timestamp; 0 or absent returns everything',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/yodlee/refresh',
    sValidator(
      'header',
      v.object({
        'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/bank_integrations',
    sValidator(
      'query',
      v.partial(
        v.object({
          include: v.string(),
          index: v.pipe(v.string(), v.metadata({ examples: ['user'] })),
          rows: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          per_page: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.metadata({ examples: [20] }),
          ),
          page: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.metadata({ examples: [1] }),
          ),
          sort: v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
            v.metadata({ examples: [['id|desc']] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      v.object({
        'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/bank_integrations',
    sValidator(
      'query',
      v.partial(
        v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
      ),
    ),
    sValidator(
      'header',
      v.object({
        'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    sValidator('json', BankIntegrationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/bank_integrations/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
      ),
    ),
    sValidator(
      'header',
      v.object({
        'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/bank_integrations/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
      ),
    ),
    sValidator(
      'header',
      v.object({
        'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    sValidator('json', BankIntegrationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/bank_integrations/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
      ),
    ),
    sValidator(
      'header',
      v.object({
        'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/bank_integrations/:id/edit',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
      ),
    ),
    sValidator(
      'header',
      v.object({
        'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/bank_integrations/create',
    sValidator(
      'query',
      v.partial(
        v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
      ),
    ),
    sValidator(
      'header',
      v.object({
        'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/bank_integrations/bulk',
    sValidator(
      'query',
      v.partial(v.object({ index: v.pipe(v.string(), v.metadata({ examples: ['user'] })) })),
    ),
    sValidator(
      'header',
      v.object({
        'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    sValidator('json', GenericBulkActionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/bank_integrations/refresh_accounts',
    sValidator(
      'query',
      v.partial(
        v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
      ),
    ),
    sValidator(
      'header',
      v.object({
        'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/bank_integrations/remove_account/:acc_id',
    sValidator('param', v.object({ acc_id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
      ),
    ),
    sValidator(
      'header',
      v.object({
        'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/bank_integrations/get_transactions/:acc_id',
    sValidator('param', v.object({ acc_id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
      ),
    ),
    sValidator(
      'header',
      v.object({
        'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/bank_transactions',
    sValidator(
      'query',
      v.partial(
        v.object({
          include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })),
          index: v.pipe(v.string(), v.metadata({ examples: ['user'] })),
          rows: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          per_page: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.metadata({ examples: [20] }),
          ),
          page: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.metadata({ examples: [1] }),
          ),
          sort: v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
            v.metadata({ examples: [['date|desc', 'amount|asc']] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      v.object({
        'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/bank_transactions',
    sValidator(
      'query',
      v.partial(
        v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
      ),
    ),
    sValidator(
      'header',
      v.object({
        'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    sValidator('json', BankTransactionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/bank_transactions/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
      ),
    ),
    sValidator(
      'header',
      v.object({
        'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/bank_transactions/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
      ),
    ),
    sValidator(
      'header',
      v.object({
        'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    sValidator('json', BankTransactionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/bank_transactions/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
      ),
    ),
    sValidator(
      'header',
      v.object({
        'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/bank_transactions/:id/edit',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
      ),
    ),
    sValidator(
      'header',
      v.object({
        'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/bank_transactions/create',
    sValidator(
      'query',
      v.partial(
        v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
      ),
    ),
    sValidator(
      'header',
      v.object({
        'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/bank_transactions/bulk',
    sValidator(
      'query',
      v.partial(v.object({ index: v.pipe(v.string(), v.metadata({ examples: ['user'] })) })),
    ),
    sValidator(
      'header',
      v.object({
        'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    sValidator('json', GenericBulkActionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/bank_transactions/match',
    sValidator(
      'query',
      v.partial(v.object({ index: v.pipe(v.string(), v.metadata({ examples: ['user'] })) })),
    ),
    sValidator(
      'header',
      v.object({
        'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    sValidator(
      'json',
      v.object({
        transactions: v.array(
          v.object({
            id: v.pipe(v.string(), v.description('The hashed id of the bank transaction')),
            invoice_ids: v.optional(
              v.pipe(
                v.nullable(v.string()),
                v.description(
                  'Comma separated hashed invoice ids to pay with a credit transaction',
                ),
              ),
            ),
            payment_id: v.optional(
              v.pipe(
                v.nullable(v.string()),
                v.description('The hashed id of an existing payment to link'),
              ),
            ),
            expense_id: v.optional(
              v.pipe(
                v.nullable(v.string()),
                v.description(
                  'Comma separated hashed ids of existing expenses to link to a debit transaction',
                ),
              ),
            ),
            vendor_id: v.optional(
              v.pipe(
                v.nullable(v.string()),
                v.description(
                  'The hashed vendor id for the expense created from a debit transaction',
                ),
              ),
            ),
            ninja_category_id: v.optional(
              v.pipe(
                v.nullable(v.string()),
                v.description('The hashed expense category id for the created expense'),
              ),
            ),
            client_id: v.optional(
              v.pipe(
                v.nullable(v.string()),
                v.description('The hashed client id for the created expense'),
              ),
            ),
            project_id: v.optional(
              v.pipe(
                v.nullable(v.string()),
                v.description('The hashed project id for the created expense'),
              ),
            ),
            should_be_invoiced: v.optional(
              v.pipe(v.boolean(), v.description('Whether the created expense should be invoiced')),
            ),
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/bank_transaction_rules',
    sValidator(
      'query',
      v.partial(
        v.object({
          include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })),
          index: v.pipe(v.string(), v.metadata({ examples: ['user'] })),
          rows: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          per_page: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.metadata({ examples: [20] }),
          ),
          page: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.metadata({ examples: [1] }),
          ),
          sort: v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
            v.metadata({ examples: [['id|desc']] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      v.object({
        'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/bank_transaction_rules',
    sValidator(
      'query',
      v.partial(
        v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
      ),
    ),
    sValidator(
      'header',
      v.object({
        'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    sValidator('json', BankTransactionRuleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/bank_transaction_rules/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
      ),
    ),
    sValidator(
      'header',
      v.object({
        'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/bank_transaction_rules/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
      ),
    ),
    sValidator(
      'header',
      v.object({
        'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    sValidator('json', BankTransactionRuleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/bank_transaction_rules/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
      ),
    ),
    sValidator(
      'header',
      v.object({
        'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/bank_transaction_rules/:id/edit',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
      ),
    ),
    sValidator(
      'header',
      v.object({
        'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/bank_transaction_rules/create',
    sValidator(
      'query',
      v.partial(
        v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
      ),
    ),
    sValidator(
      'header',
      v.object({
        'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/bank_transaction_rules/bulk',
    sValidator(
      'query',
      v.partial(v.object({ index: v.pipe(v.string(), v.metadata({ examples: ['user'] })) })),
    ),
    sValidator(
      'header',
      v.object({
        'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    sValidator('json', GenericBulkActionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/charts/totals',
    sValidator(
      'query',
      v.partial(
        v.object({
          include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })),
          index: v.pipe(v.string(), v.metadata({ examples: ['user'] })),
          rows: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      v.object({
        'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    sValidator(
      'json',
      v.partial(
        v.object({
          date_range: v.pipe(
            v.picklist([
              'last7_days',
              'last30_days',
              'last365_days',
              'this_month',
              'last_month',
              'this_quarter',
              'last_quarter',
              'this_year',
              'last_year',
              'all_time',
              'custom',
            ]),
            v.description(
              'Accepted for every listed value, but totals only acts on all_time, which starts the range at the first chart date; other values use start_date and end_date',
            ),
          ),
          start_date: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.metadata({ examples: ['2026-01-01'] }),
          ),
          end_date: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.metadata({ examples: ['2026-12-31'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/charts/totals_v2',
    sValidator(
      'header',
      v.object({
        'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    sValidator('json', v.object({})),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/charts/chart_summary_v2',
    sValidator(
      'header',
      v.object({
        'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    sValidator('json', v.object({})),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/charts/calculated_fields',
    sValidator(
      'header',
      v.object({
        'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    sValidator('json', v.object({})),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/client_gateway_tokens',
    sValidator(
      'query',
      v.partial(
        v.object({
          include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })),
          index: v.pipe(v.string(), v.metadata({ examples: ['user'] })),
          per_page: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.metadata({ examples: [20] }),
          ),
          page: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.metadata({ examples: [1] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      v.object({
        'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/client_gateway_tokens',
    sValidator(
      'query',
      v.partial(
        v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
      ),
    ),
    sValidator(
      'header',
      v.object({
        'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    sValidator('json', ClientGatewayTokenRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/client_gateway_tokens/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
      ),
    ),
    sValidator(
      'header',
      v.object({
        'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/client_gateway_tokens/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
      ),
    ),
    sValidator(
      'header',
      v.object({
        'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    sValidator('json', ClientGatewayTokenRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/client_gateway_tokens/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
      ),
    ),
    sValidator(
      'header',
      v.object({
        'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/client_gateway_tokens/:id/edit',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
      ),
    ),
    sValidator(
      'header',
      v.object({
        'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/client_gateway_tokens/create',
    sValidator(
      'query',
      v.partial(
        v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
      ),
    ),
    sValidator(
      'header',
      v.object({
        'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/companies',
    sValidator(
      'query',
      v.partial(
        v.object({
          include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })),
          per_page: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.metadata({ examples: [20] }),
          ),
          page: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.metadata({ examples: [1] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      v.object({
        'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/companies',
    sValidator(
      'query',
      v.partial(
        v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
      ),
    ),
    sValidator(
      'header',
      v.object({
        'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/companies/create',
    sValidator(
      'query',
      v.partial(
        v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
      ),
    ),
    sValidator(
      'header',
      v.object({
        'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/companies/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
      ),
    ),
    sValidator(
      'header',
      v.object({
        'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/companies/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
      ),
    ),
    sValidator(
      'header',
      v.object({
        'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    sValidator('json', CompanyRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/companies/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
      ),
    ),
    sValidator(
      'header',
      v.object({
        'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/companies/:id/edit',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
      ),
    ),
    sValidator(
      'header',
      v.object({
        'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/companies/:id/upload',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
      ),
    ),
    sValidator(
      'header',
      v.object({
        'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    sValidator(
      'form',
      v.partial(
        v.object({
          _method: v.pipe(v.string(), v.metadata({ examples: ['PUT'] })),
          documents: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.pipe(v.file(), v.description('Array of binary documents for upload'))),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/companies/:company/default',
    sValidator('param', v.object({ company: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
      ),
    ),
    sValidator(
      'header',
      v.object({
        'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/companies/current',
    sValidator(
      'query',
      v.partial(
        v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
      ),
    ),
    sValidator(
      'header',
      v.object({
        'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/company_gateways',
    sValidator(
      'query',
      v.partial(
        v.object({
          include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })),
          per_page: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.metadata({ examples: [20] }),
          ),
          page: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.metadata({ examples: [1] }),
          ),
          sort: v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
            v.metadata({ examples: [['label|asc']] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      v.object({
        'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/company_gateways',
    sValidator(
      'query',
      v.partial(
        v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
      ),
    ),
    sValidator(
      'header',
      v.object({
        'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    sValidator('json', CompanyGatewaySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/company_gateways/create',
    sValidator(
      'query',
      v.partial(
        v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
      ),
    ),
    sValidator(
      'header',
      v.object({
        'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/company_gateways/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
      ),
    ),
    sValidator(
      'header',
      v.object({
        'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/company_gateways/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
      ),
    ),
    sValidator(
      'header',
      v.object({
        'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    sValidator('json', CompanyGatewaySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/company_gateways/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
      ),
    ),
    sValidator(
      'header',
      v.object({
        'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/company_gateways/:id/edit',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
      ),
    ),
    sValidator(
      'header',
      v.object({
        'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/company_gateways/bulk',
    sValidator(
      'query',
      v.partial(v.object({ index: v.pipe(v.string(), v.metadata({ examples: ['user'] })) })),
    ),
    sValidator(
      'header',
      v.object({
        'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    sValidator('json', GenericBulkActionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/company_ledger',
    sValidator(
      'query',
      v.partial(
        v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
      ),
    ),
    sValidator(
      'header',
      v.object({
        'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/connected_account',
    sValidator(
      'query',
      v.partial(
        v.object({
          include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })),
          include_static: v.pipe(v.string(), v.metadata({ examples: ['include_static=true'] })),
          clear_cache: v.pipe(v.string(), v.metadata({ examples: ['clear_cache=true'] })),
        }),
      ),
    ),
    sValidator(
      'header',
      v.object({
        'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/designs',
    sValidator(
      'query',
      v.partial(
        v.object({
          include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })),
          index: v.pipe(v.string(), v.metadata({ examples: ['user'] })),
          per_page: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.metadata({ examples: [20] }),
          ),
          page: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.metadata({ examples: [1] }),
          ),
          sort: v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
            v.metadata({ examples: [['name|asc']] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      v.object({
        'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/designs',
    sValidator(
      'query',
      v.partial(
        v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
      ),
    ),
    sValidator(
      'header',
      v.object({
        'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    sValidator('json', DesignSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/designs/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
      ),
    ),
    sValidator(
      'header',
      v.object({
        'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/designs/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
      ),
    ),
    sValidator(
      'header',
      v.object({
        'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    sValidator('json', DesignSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/designs/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
      ),
    ),
    sValidator(
      'header',
      v.object({
        'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/designs/:id/edit',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
      ),
    ),
    sValidator(
      'header',
      v.object({
        'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/designs/create',
    sValidator(
      'query',
      v.partial(
        v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
      ),
    ),
    sValidator(
      'header',
      v.object({
        'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/designs/bulk',
    sValidator(
      'query',
      v.partial(v.object({ index: v.pipe(v.string(), v.metadata({ examples: ['user'] })) })),
    ),
    sValidator(
      'header',
      v.object({
        'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    sValidator('json', GenericBulkActionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/documents',
    sValidator(
      'query',
      v.partial(
        v.object({
          include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })),
          index: v.pipe(v.string(), v.metadata({ examples: ['user'] })),
          per_page: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.metadata({ examples: [20] }),
          ),
          page: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.metadata({ examples: [1] }),
          ),
          sort: v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
            v.metadata({ examples: [['created_at|desc']] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      v.object({
        'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/emails',
    sValidator(
      'header',
      v.object({
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    sValidator(
      'json',
      v.object({
        subject: v.optional(v.pipe(v.string(), v.description('The email subject'))),
        body: v.optional(v.pipe(v.string(), v.description('The email body'))),
        entity: v.pipe(v.string(), v.description('The entity name')),
        entity_id: v.pipe(v.string(), v.description('The entity_id')),
        cc_email: v.optional(
          v.pipe(v.string(), v.description("The email address of a user to be CC'd on the email")),
        ),
        template: v.pipe(
          v.picklist([
            'email_template_invoice',
            'email_template_quote',
            'email_template_credit',
            'email_template_payment',
            'email_template_payment_partial',
            'email_template_statement',
            'email_template_reminder1',
            'email_template_reminder2',
            'email_template_reminder3',
            'email_template_reminder_endless',
            'email_template_custom1',
            'email_template_custom2',
            'email_template_custom3',
            'email_template_purchase_order',
            'email_quote_template_reminder1',
          ]),
          v.description('The template required'),
          v.metadata({ examples: ['email_template_invoice'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/expense_categories',
    sValidator(
      'query',
      v.partial(
        v.object({
          index: v.pipe(v.string(), v.metadata({ examples: ['user'] })),
          per_page: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.metadata({ examples: [20] }),
          ),
          page: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.metadata({ examples: [1] }),
          ),
          sort: v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
            v.metadata({ examples: [['name|asc']] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/expense_categories',
    sValidator(
      'query',
      v.partial(
        v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
      ),
    ),
    sValidator(
      'header',
      v.object({
        'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    sValidator('json', ExpenseCategorySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/expense_categories/create',
    sValidator(
      'header',
      v.object({
        'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/expense_categories/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'header',
      v.object({
        'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/expense_categories/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'header',
      v.object({
        'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    sValidator('json', ExpenseCategorySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/expense_categories/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'header',
      v.object({
        'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/expense_categories/:id/edit',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'header',
      v.object({
        'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/expense_categories/bulk',
    sValidator(
      'query',
      v.partial(v.object({ index: v.pipe(v.string(), v.metadata({ examples: ['user'] })) })),
    ),
    sValidator(
      'header',
      v.object({
        'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    sValidator('json', GenericBulkActionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/expenses',
    sValidator(
      'query',
      v.partial(
        v.object({
          include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })),
          index: v.pipe(v.string(), v.metadata({ examples: ['user'] })),
          per_page: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.metadata({ examples: [20] }),
          ),
          page: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.metadata({ examples: [1] }),
          ),
          sort: v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
            v.metadata({ examples: [['date|desc', 'amount|asc']] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      v.object({
        'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/expenses',
    sValidator(
      'query',
      v.partial(
        v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
      ),
    ),
    sValidator(
      'header',
      v.object({
        'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    sValidator('json', ExpenseRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/expenses/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
      ),
    ),
    sValidator(
      'header',
      v.object({
        'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/expenses/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
      ),
    ),
    sValidator(
      'header',
      v.object({
        'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    sValidator('json', ExpenseRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/expenses/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
      ),
    ),
    sValidator(
      'header',
      v.object({
        'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/expenses/:id/edit',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
      ),
    ),
    sValidator(
      'header',
      v.object({
        'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/expenses/create',
    sValidator(
      'query',
      v.partial(
        v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
      ),
    ),
    sValidator(
      'header',
      v.object({
        'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/expenses/bulk',
    sValidator(
      'query',
      v.partial(v.object({ index: v.pipe(v.string(), v.metadata({ examples: ['user'] })) })),
    ),
    sValidator(
      'header',
      v.object({
        'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    sValidator('json', GenericBulkActionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/expenses/:id/upload',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
      ),
    ),
    sValidator(
      'header',
      v.object({
        'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    sValidator(
      'form',
      v.partial(
        v.object({
          _method: v.pipe(v.string(), v.metadata({ examples: ['PUT'] })),
          documents: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.pipe(v.file(), v.description('Array of binary documents for upload'))),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/export',
    sValidator(
      'header',
      v.object({
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/group_settings',
    sValidator(
      'query',
      v.partial(
        v.object({
          include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })),
          per_page: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.metadata({ examples: [20] }),
          ),
          page: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.metadata({ examples: [1] }),
          ),
          sort: v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
            v.metadata({ examples: [['id|desc']] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      v.object({
        'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/group_settings',
    sValidator(
      'query',
      v.partial(
        v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
      ),
    ),
    sValidator(
      'header',
      v.object({
        'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    sValidator('json', GroupSettingSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/group_settings/create',
    sValidator(
      'query',
      v.partial(
        v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
      ),
    ),
    sValidator(
      'header',
      v.object({
        'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/group_settings/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
      ),
    ),
    sValidator(
      'header',
      v.object({
        'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/group_settings/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
      ),
    ),
    sValidator(
      'header',
      v.object({
        'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    sValidator('json', GroupSettingSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/group_settings/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
      ),
    ),
    sValidator(
      'header',
      v.object({
        'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/group_settings/:id/edit',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
      ),
    ),
    sValidator(
      'header',
      v.object({
        'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/group_settings/bulk',
    sValidator(
      'query',
      v.partial(v.object({ index: v.pipe(v.string(), v.metadata({ examples: ['user'] })) })),
    ),
    sValidator(
      'header',
      v.object({
        'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    sValidator('json', GenericBulkActionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/group_settings/:id/upload',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
      ),
    ),
    sValidator(
      'header',
      v.object({
        'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    sValidator(
      'form',
      v.partial(
        v.object({
          _method: v.pipe(v.string(), v.metadata({ examples: ['PUT'] })),
          documents: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.pipe(v.file(), v.description('Array of binary documents for upload'))),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/preimport',
    sValidator(
      'query',
      v.partial(
        v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
      ),
    ),
    sValidator(
      'header',
      v.object({
        'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    sValidator(
      'form',
      v.object({
        import_type: v.pipe(
          v.string(),
          v.description('The type of import being performed'),
          v.metadata({ examples: ['invoice'] }),
        ),
        'files[invoice]': v.optional(v.pipe(v.file(), v.description('CSV file for invoices'))),
        'files[client]': v.optional(v.pipe(v.file(), v.description('CSV file for clients'))),
        'files[product]': v.optional(v.pipe(v.file(), v.description('CSV file for products'))),
        'files[payment]': v.optional(v.pipe(v.file(), v.description('CSV file for payments'))),
        'files[vendor]': v.optional(v.pipe(v.file(), v.description('CSV file for vendors'))),
        'files[expense]': v.optional(v.pipe(v.file(), v.description('CSV file for expenses'))),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/import',
    sValidator(
      'query',
      v.partial(
        v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
      ),
    ),
    sValidator(
      'header',
      v.object({
        'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    sValidator(
      'json',
      v.object({
        hash: v.pipe(
          v.string(),
          v.description('The unique file reference returned by the preimport endpoint.'),
          v.metadata({ examples: ['MvKeSwMnhAfgkzdYKgxM5ummxGbLIdNm'] }),
        ),
        import_type: v.pipe(
          v.string(),
          v.description('The source format of the import.'),
          v.metadata({ examples: ['csv'] }),
        ),
        skip_header: v.pipe(
          v.optional(v.boolean(), true),
          v.description(
            'When true, the first row of the CSV is treated as a header row and skipped during import.',
          ),
          v.metadata({ examples: [true] }),
        ),
        column_map: v.pipe(
          v.record(
            v.string(),
            v.partial(
              v.object({
                mapping: v.pipe(
                  v.record(v.string(), v.string()),
                  v.description(
                    'Maps CSV column indices (as string keys) to system field names from the `available` array. Use an empty string to skip a column.',
                  ),
                  v.metadata({
                    examples: [
                      {
                        '0': 'client.name',
                        '1': 'client.email',
                        '2': '',
                        '3': 'invoice.number',
                        '4': 'invoice.amount',
                      },
                    ],
                  }),
                ),
              }),
            ),
          ),
          v.description(
            'An object keyed by entity type. Each entity contains a mapping of CSV column indices to system fields.',
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/import_json',
    sValidator(
      'header',
      v.object({
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/confirm_purchase',
    sValidator(
      'query',
      v.partial(
        v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
      ),
    ),
    sValidator(
      'header',
      v.object({
        'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/process_webhook',
    sValidator(
      'query',
      v.partial(
        v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
      ),
    ),
    sValidator(
      'header',
      v.object({
        'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/claim_license',
    sValidator('query', v.object({ license_key: v.string(), product_id: v.string() })),
    sValidator(
      'header',
      v.object({
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/logout',
    sValidator(
      'query',
      v.partial(
        v.object({
          include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })),
          index: v.pipe(v.string(), v.metadata({ examples: ['user'] })),
        }),
      ),
    ),
    sValidator(
      'header',
      v.object({
        'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/companies/purge/:company',
    sValidator('param', v.object({ company: v.string() })),
    sValidator(
      'header',
      v.object({
        'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/companies/purge_save_settings/:company',
    sValidator('param', v.object({ company: v.string() })),
    sValidator(
      'header',
      v.object({
        'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/one_time_token',
    sValidator(
      'header',
      v.object({
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    sValidator(
      'json',
      v.object({
        context: v.pipe(
          v.string(),
          v.description('What the token is for, stored with it and returned when it is redeemed'),
        ),
        platform: v.optional(
          v.pipe(
            v.nullable(v.picklist(['flutter_native', 'flutter_web', 'react'])),
            v.description('The client app requesting the token'),
          ),
        ),
        institution_id: v.optional(
          v.pipe(v.string(), v.description('Bank institution id, for bank integration tokens')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/payment_terms',
    sValidator(
      'query',
      v.partial(
        v.object({
          include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })),
          index: v.pipe(v.string(), v.metadata({ examples: ['user'] })),
          per_page: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.metadata({ examples: [20] }),
          ),
          page: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.metadata({ examples: [1] }),
          ),
          sort: v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
            v.metadata({ examples: [['number_of_days|asc']] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      v.object({
        'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/payment_terms',
    sValidator(
      'query',
      v.partial(
        v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
      ),
    ),
    sValidator(
      'header',
      v.object({
        'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    sValidator('json', PaymentTermSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/payment_terms/create',
    sValidator(
      'query',
      v.partial(
        v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
      ),
    ),
    sValidator(
      'header',
      v.object({
        'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/payment_terms/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
      ),
    ),
    sValidator(
      'header',
      v.object({
        'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/payment_terms/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
      ),
    ),
    sValidator(
      'header',
      v.object({
        'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    sValidator('json', PaymentTermSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/payment_terms/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
      ),
    ),
    sValidator(
      'header',
      v.object({
        'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/payment_terms/:id/edit',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
      ),
    ),
    sValidator(
      'header',
      v.object({
        'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/payment_terms/bulk',
    sValidator(
      'query',
      v.partial(v.object({ index: v.pipe(v.string(), v.metadata({ examples: ['user'] })) })),
    ),
    sValidator(
      'header',
      v.object({
        'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    sValidator('json', GenericBulkActionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/ping',
    sValidator(
      'header',
      v.object({
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/health_check',
    sValidator(
      'header',
      v.object({
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/last_error',
    sValidator(
      'header',
      v.object({
        'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/postmark_webhook',
    sValidator(
      'query',
      v.partial(
        v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
      ),
    ),
    sValidator(
      'header',
      v.object({
        'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/preview',
    sValidator(
      'header',
      v.object({
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    sValidator(
      'json',
      v.partial(
        v.object({
          entity: v.pipe(
            v.picklist(['invoice', 'quote', 'credit', 'recurring_invoice']),
            v.description('The entity type to render'),
          ),
          entity_id: v.pipe(
            v.string(),
            v.description(
              'The hashed id of the entity to render; -1 or absent renders a blank entity',
            ),
          ),
          design: v.pipe(
            v.object({}),
            v.description(
              'The design to render with, as stored on a Design (its design property holds body, header, footer, includes, product and task)',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/preview/purchase_order',
    sValidator(
      'header',
      v.object({
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    sValidator(
      'json',
      v.partial(
        v.object({
          entity: v.pipe(v.literal('purchase_order'), v.description('The entity type to render')),
          entity_id: v.pipe(
            v.string(),
            v.description(
              'The hashed id of the purchase order to render; -1 or absent renders a blank entity',
            ),
          ),
          design: v.pipe(
            v.object({}),
            v.description(
              'The design to render with, as stored on a Design (its design property holds body, header, footer, includes, product and task)',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/recurring_expenses',
    sValidator(
      'query',
      v.partial(
        v.object({
          include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })),
          index: v.pipe(v.string(), v.metadata({ examples: ['user'] })),
          per_page: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.metadata({ examples: [20] }),
          ),
          page: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.metadata({ examples: [1] }),
          ),
          sort: v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
            v.metadata({ examples: [['next_send_date|asc']] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      v.object({
        'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/recurring_expenses',
    sValidator(
      'query',
      v.partial(
        v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
      ),
    ),
    sValidator(
      'header',
      v.object({
        'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    sValidator('json', RecurringExpenseRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/recurring_expenses/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
      ),
    ),
    sValidator(
      'header',
      v.object({
        'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/recurring_expenses/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
      ),
    ),
    sValidator(
      'header',
      v.object({
        'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    sValidator('json', RecurringExpenseRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/recurring_expenses/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
      ),
    ),
    sValidator(
      'header',
      v.object({
        'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/recurring_expenses/:id/edit',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
      ),
    ),
    sValidator(
      'header',
      v.object({
        'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/recurring_expenses/create',
    sValidator(
      'query',
      v.partial(
        v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
      ),
    ),
    sValidator(
      'header',
      v.object({
        'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/recurring_expenses/bulk',
    sValidator(
      'query',
      v.partial(v.object({ index: v.pipe(v.string(), v.metadata({ examples: ['user'] })) })),
    ),
    sValidator(
      'header',
      v.object({
        'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    sValidator('json', GenericBulkActionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/recurring_expenses/:id/upload',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
      ),
    ),
    sValidator(
      'header',
      v.object({
        'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    sValidator(
      'form',
      v.partial(
        v.object({
          _method: v.pipe(v.string(), v.metadata({ examples: ['PUT'] })),
          documents: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.pipe(v.file(), v.description('Array of binary documents for upload'))),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/recurring_quotes',
    sValidator(
      'query',
      v.partial(
        v.object({
          include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })),
          per_page: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.metadata({ examples: [20] }),
          ),
          page: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.metadata({ examples: [1] }),
          ),
          sort: v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
            v.metadata({ examples: [['number|asc']] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      v.object({
        'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/recurring_quotes',
    sValidator(
      'query',
      v.partial(
        v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
      ),
    ),
    sValidator(
      'header',
      v.object({
        'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    sValidator('json', RecurringQuoteSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/recurring_quotes/create',
    sValidator(
      'query',
      v.partial(
        v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
      ),
    ),
    sValidator(
      'header',
      v.object({
        'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/recurring_quotes/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
      ),
    ),
    sValidator(
      'header',
      v.object({
        'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/recurring_quotes/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
      ),
    ),
    sValidator(
      'header',
      v.object({
        'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    sValidator('json', RecurringQuoteSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/recurring_quotes/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
      ),
    ),
    sValidator(
      'header',
      v.object({
        'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/recurring_quotes/:id/edit',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
      ),
    ),
    sValidator(
      'header',
      v.object({
        'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/recurring_quotes/:id/upload',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
      ),
    ),
    sValidator(
      'header',
      v.object({
        'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    sValidator(
      'form',
      v.partial(
        v.object({
          _method: v.pipe(v.string(), v.metadata({ examples: ['PUT'] })),
          documents: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.pipe(v.file(), v.description('Array of binary documents for upload'))),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/recurring_quotes/bulk',
    sValidator(
      'query',
      v.partial(v.object({ index: v.pipe(v.string(), v.metadata({ examples: ['user'] })) })),
    ),
    sValidator(
      'header',
      v.object({
        'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    sValidator('json', GenericBulkActionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/reports/contacts',
    sValidator(
      'query',
      v.partial(
        v.object({
          per_page: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.metadata({ examples: [20] }),
          ),
          page: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.metadata({ examples: [1] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      v.object({
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    sValidator('json', GenericReportSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/reports/clients',
    sValidator(
      'query',
      v.partial(
        v.object({
          per_page: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.metadata({ examples: [20] }),
          ),
          page: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.metadata({ examples: [1] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      v.object({
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    sValidator('json', GenericReportSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/reports/credits',
    sValidator(
      'header',
      v.object({
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    sValidator('json', GenericReportSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/reports/documents',
    sValidator(
      'query',
      v.partial(
        v.object({
          per_page: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.metadata({ examples: [20] }),
          ),
          page: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.metadata({ examples: [1] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      v.object({
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    sValidator('json', GenericReportSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/reports/expenses',
    sValidator(
      'header',
      v.object({
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    sValidator('json', GenericReportSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/reports/invoice_items',
    sValidator(
      'query',
      v.partial(
        v.object({
          per_page: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.metadata({ examples: [20] }),
          ),
          page: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.metadata({ examples: [1] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      v.object({
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    sValidator('json', GenericReportSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/reports/invoices',
    sValidator(
      'query',
      v.partial(
        v.object({
          per_page: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.metadata({ examples: [20] }),
          ),
          page: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.metadata({ examples: [1] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      v.object({
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    sValidator('json', GenericReportSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/reports/payments',
    sValidator(
      'query',
      v.partial(
        v.object({
          per_page: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.metadata({ examples: [20] }),
          ),
          page: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.metadata({ examples: [1] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      v.object({
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    sValidator('json', GenericReportSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/reports/products',
    sValidator(
      'query',
      v.partial(
        v.object({
          per_page: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.metadata({ examples: [20] }),
          ),
          page: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.metadata({ examples: [1] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      v.object({
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    sValidator('json', GenericReportSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/reports/product_sales',
    sValidator(
      'query',
      v.partial(
        v.object({
          per_page: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.metadata({ examples: [20] }),
          ),
          page: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.metadata({ examples: [1] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      v.object({
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    sValidator('json', GenericReportSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/reports/profitloss',
    sValidator(
      'query',
      v.partial(
        v.object({
          per_page: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.metadata({ examples: [20] }),
          ),
          page: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.metadata({ examples: [1] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      v.object({
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    sValidator('json', GenericReportSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/reports/quote_items',
    sValidator(
      'query',
      v.partial(
        v.object({
          per_page: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.metadata({ examples: [20] }),
          ),
          page: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.metadata({ examples: [1] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      v.object({
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    sValidator('json', GenericReportSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/reports/quotes',
    sValidator(
      'query',
      v.partial(
        v.object({
          per_page: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.metadata({ examples: [20] }),
          ),
          page: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.metadata({ examples: [1] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      v.object({
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    sValidator('json', GenericReportSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/reports/recurring_invoices',
    sValidator(
      'query',
      v.partial(
        v.object({
          per_page: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.metadata({ examples: [20] }),
          ),
          page: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.metadata({ examples: [1] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      v.object({
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    sValidator('json', GenericReportSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/reports/tasks',
    sValidator(
      'query',
      v.partial(
        v.object({
          per_page: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.metadata({ examples: [20] }),
          ),
          page: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.metadata({ examples: [1] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      v.object({
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    sValidator('json', GenericReportSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/reports/activities',
    sValidator(
      'header',
      v.object({
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    sValidator('json', GenericReportSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/reports/client_contacts',
    sValidator(
      'header',
      v.object({
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    sValidator('json', GenericReportSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/reports/ar_detail_report',
    sValidator(
      'header',
      v.object({
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    sValidator('json', GenericReportSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/reports/ar_summary_report',
    sValidator(
      'header',
      v.object({
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    sValidator('json', GenericReportSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/reports/client_balance_report',
    sValidator(
      'header',
      v.object({
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    sValidator('json', GenericReportSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/reports/client_sales_report',
    sValidator(
      'header',
      v.object({
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    sValidator('json', GenericReportSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/reports/tax_summary_report',
    sValidator(
      'header',
      v.object({
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    sValidator('json', GenericReportSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/reports/tax_period_report',
    sValidator(
      'header',
      v.object({
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    sValidator('json', GenericReportSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/reports/user_sales_report',
    sValidator(
      'header',
      v.object({
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    sValidator('json', GenericReportSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/reports/projects',
    sValidator(
      'header',
      v.object({
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    sValidator('json', GenericReportSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/reports/preview/:hash',
    sValidator('param', v.object({ hash: v.string() })),
    sValidator(
      'header',
      v.object({
        'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    sValidator('json', v.object({})),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/exports/preview/:hash',
    sValidator('param', v.object({ hash: v.string() })),
    sValidator(
      'header',
      v.object({
        'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    sValidator('json', v.object({})),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/self-update',
    sValidator(
      'query',
      v.partial(
        v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
      ),
    ),
    sValidator(
      'header',
      v.object({
        'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
        'x-api-password': v.pipe(v.string(), v.metadata({ examples: ['supersecretpassword'] })),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/self-update/check_version',
    sValidator(
      'header',
      v.object({
        'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/statics',
    sValidator(
      'query',
      v.partial(
        v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
      ),
    ),
    sValidator(
      'header',
      v.object({
        'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/subscriptions',
    sValidator(
      'query',
      v.partial(
        v.object({
          include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })),
          per_page: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.metadata({ examples: [20] }),
          ),
          page: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.metadata({ examples: [1] }),
          ),
          sort: v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
            v.metadata({ examples: [['created_at|desc']] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      v.object({
        'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/subscriptions',
    sValidator(
      'query',
      v.partial(
        v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
      ),
    ),
    sValidator(
      'header',
      v.object({
        'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    sValidator('json', SubscriptionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/subscriptions/create',
    sValidator(
      'query',
      v.partial(
        v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
      ),
    ),
    sValidator(
      'header',
      v.object({
        'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/subscriptions/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
      ),
    ),
    sValidator(
      'header',
      v.object({
        'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/subscriptions/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
      ),
    ),
    sValidator(
      'header',
      v.object({
        'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    sValidator('json', SubscriptionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/subscriptions/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
      ),
    ),
    sValidator(
      'header',
      v.object({
        'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/subscriptions/:id/edit',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
      ),
    ),
    sValidator(
      'header',
      v.object({
        'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/subscriptions/bulk',
    sValidator(
      'query',
      v.partial(v.object({ index: v.pipe(v.string(), v.metadata({ examples: ['user'] })) })),
    ),
    sValidator(
      'header',
      v.object({
        'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    sValidator('json', GenericBulkActionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/scheduler',
    sValidator(
      'header',
      v.object({
        'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/support/messages/send',
    sValidator(
      'header',
      v.object({
        'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    sValidator(
      'json',
      v.partial(v.object({ message: v.pipe(v.string(), v.description('The support message')) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/system_logs',
    sValidator(
      'query',
      v.partial(
        v.object({
          include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })),
          per_page: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.metadata({ examples: [20] }),
          ),
          page: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.metadata({ examples: [1] }),
          ),
          sort: v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
            v.metadata({ examples: [['created_at|desc']] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      v.object({
        'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/system_logs/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
      ),
    ),
    sValidator(
      'header',
      v.object({
        'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/task_schedulers',
    sValidator(
      'header',
      v.object({
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/task_schedulers',
    sValidator(
      'header',
      v.object({
        'x-api-secret': v.optional(v.pipe(v.string(), v.metadata({ examples: ['password'] }))),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    sValidator('json', TaskSchedulerSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/task_schedulers/create',
    sValidator(
      'query',
      v.partial(
        v.object({
          include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })),
          per_page: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.metadata({ examples: [20] }),
          ),
          page: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.metadata({ examples: [1] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      v.object({
        'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/task_schedulers/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'header',
      v.object({
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/task_schedulers/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'header',
      v.object({
        'x-api-secret': v.optional(v.pipe(v.string(), v.metadata({ examples: ['password'] }))),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    sValidator('json', TaskSchedulerSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/task_schedulers/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'header',
      v.object({
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/task_schedulers/:id/edit',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'header',
      v.object({
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/task_schedulers/bulk',
    sValidator(
      'query',
      v.partial(v.object({ index: v.pipe(v.string(), v.metadata({ examples: ['user'] })) })),
    ),
    sValidator(
      'header',
      v.object({
        'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    sValidator('json', GenericBulkActionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/task_statuses',
    sValidator(
      'query',
      v.partial(
        v.object({
          include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })),
          index: v.pipe(v.string(), v.metadata({ examples: ['user'] })),
          per_page: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.metadata({ examples: [20] }),
          ),
          page: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.metadata({ examples: [1] }),
          ),
          sort: v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
            v.metadata({ examples: [['sort_order|asc']] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      v.object({
        'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/task_statuses',
    sValidator(
      'query',
      v.partial(
        v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
      ),
    ),
    sValidator(
      'header',
      v.object({
        'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    sValidator('json', TaskStatusSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/task_statuses/create',
    sValidator(
      'query',
      v.partial(
        v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
      ),
    ),
    sValidator(
      'header',
      v.object({
        'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/task_statuses/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
      ),
    ),
    sValidator(
      'header',
      v.object({
        'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/task_statuses/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
      ),
    ),
    sValidator(
      'header',
      v.object({
        'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    sValidator('json', TaskStatusSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/task_statuses/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
      ),
    ),
    sValidator(
      'header',
      v.object({
        'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/task_statuses/:id/edit',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
      ),
    ),
    sValidator(
      'header',
      v.object({
        'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/task_statuses/bulk',
    sValidator(
      'query',
      v.partial(v.object({ index: v.pipe(v.string(), v.metadata({ examples: ['user'] })) })),
    ),
    sValidator(
      'header',
      v.object({
        'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    sValidator('json', GenericBulkActionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/tax_rates',
    sValidator(
      'query',
      v.partial(
        v.object({
          index: v.pipe(v.string(), v.metadata({ examples: ['user'] })),
          per_page: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.metadata({ examples: [20] }),
          ),
          page: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.metadata({ examples: [1] }),
          ),
          sort: v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
            v.metadata({ examples: [['name|asc']] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/tax_rates',
    sValidator(
      'header',
      v.object({
        'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    sValidator('json', TaxRateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/tax_rates/create',
    sValidator(
      'header',
      v.object({
        'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/tax_rates/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'header',
      v.object({
        'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/tax_rates/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'header',
      v.object({
        'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    sValidator('json', TaxRateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/tax_rates/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'header',
      v.object({
        'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/tax_rates/:id/edit',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'header',
      v.object({
        'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/tax_rates/bulk',
    sValidator(
      'query',
      v.partial(v.object({ index: v.pipe(v.string(), v.metadata({ examples: ['user'] })) })),
    ),
    sValidator(
      'header',
      v.object({
        'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    sValidator('json', GenericBulkActionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/templates',
    sValidator(
      'query',
      v.partial(
        v.object({
          per_page: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.metadata({ examples: [20] }),
          ),
          page: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.metadata({ examples: [1] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      v.object({
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    sValidator(
      'json',
      v.partial(
        v.object({
          subject: v.pipe(v.string(), v.description('The email template subject')),
          body: v.pipe(v.string(), v.description('The email template body')),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/templates/preview/:hash',
    sValidator('param', v.object({ hash: v.string() })),
    sValidator(
      'header',
      v.object({
        'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    sValidator('json', v.object({})),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/search',
    sValidator(
      'header',
      v.object({
        'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    sValidator('json', v.object({})),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/tokens',
    sValidator(
      'query',
      v.partial(
        v.object({
          include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })),
          index: v.pipe(v.string(), v.metadata({ examples: ['user'] })),
          per_page: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.metadata({ examples: [20] }),
          ),
          page: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.metadata({ examples: [1] }),
          ),
          sort: v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
            v.metadata({ examples: [['name|asc']] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      v.object({
        'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/tokens',
    sValidator(
      'query',
      v.partial(
        v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
      ),
    ),
    sValidator(
      'header',
      v.object({
        'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    sValidator('json', CompanyTokenSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/tokens/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
      ),
    ),
    sValidator(
      'header',
      v.object({
        'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/tokens/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
      ),
    ),
    sValidator(
      'header',
      v.object({
        'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    sValidator('json', CompanyTokenSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/tokens/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
      ),
    ),
    sValidator(
      'header',
      v.object({
        'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/tokens/:id/edit',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
      ),
    ),
    sValidator(
      'header',
      v.object({
        'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/tokens/create',
    sValidator(
      'query',
      v.partial(
        v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
      ),
    ),
    sValidator(
      'header',
      v.object({
        'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/tokens/bulk',
    sValidator(
      'query',
      v.partial(v.object({ index: v.pipe(v.string(), v.metadata({ examples: ['user'] })) })),
    ),
    sValidator(
      'header',
      v.object({
        'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    sValidator('json', GenericBulkActionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/users',
    sValidator(
      'query',
      v.partial(
        v.object({
          include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })),
          per_page: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.metadata({ examples: [20] }),
          ),
          page: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.metadata({ examples: [1] }),
          ),
          sort: v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
            v.metadata({ examples: [['first_name|asc', 'email|asc']] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      v.object({
        'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/users',
    sValidator(
      'query',
      v.partial(
        v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
      ),
    ),
    sValidator(
      'header',
      v.object({
        'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    sValidator('json', UserRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/users/create',
    sValidator(
      'query',
      v.partial(
        v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
      ),
    ),
    sValidator(
      'header',
      v.object({
        'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/users/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
      ),
    ),
    sValidator(
      'header',
      v.object({
        'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/users/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
      ),
    ),
    sValidator(
      'header',
      v.object({
        'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    sValidator('json', UserRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/users/bulk',
    sValidator(
      'query',
      v.partial(v.object({ index: v.pipe(v.string(), v.metadata({ examples: ['user'] })) })),
    ),
    sValidator(
      'header',
      v.object({
        'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    sValidator('json', GenericBulkActionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/users/:user/detach_from_company',
    sValidator('param', v.object({ user: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
      ),
    ),
    sValidator(
      'header',
      v.object({
        'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/users/:user/invite',
    sValidator('param', v.object({ user: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
      ),
    ),
    sValidator(
      'header',
      v.object({
        'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/user/:user/reconfirm',
    sValidator('param', v.object({ user: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
      ),
    ),
    sValidator(
      'header',
      v.object({
        'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/webhooks',
    sValidator(
      'query',
      v.partial(
        v.object({
          include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })),
          index: v.pipe(v.string(), v.metadata({ examples: ['user'] })),
          per_page: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.metadata({ examples: [20] }),
          ),
          page: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.metadata({ examples: [1] }),
          ),
          sort: v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
            v.metadata({ examples: [['created_at|desc']] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      v.object({
        'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/webhooks',
    sValidator(
      'query',
      v.partial(
        v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
      ),
    ),
    sValidator(
      'header',
      v.object({
        'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    sValidator('json', WebhookSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/webhooks/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
      ),
    ),
    sValidator(
      'header',
      v.object({
        'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/webhooks/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
      ),
    ),
    sValidator(
      'header',
      v.object({
        'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    sValidator('json', WebhookSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/webhooks/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
      ),
    ),
    sValidator(
      'header',
      v.object({
        'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/webhooks/:id/edit',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
      ),
    ),
    sValidator(
      'header',
      v.object({
        'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/webhooks/create',
    sValidator(
      'query',
      v.partial(
        v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
      ),
    ),
    sValidator(
      'header',
      v.object({
        'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/webhooks/bulk',
    sValidator(
      'query',
      v.partial(v.object({ index: v.pipe(v.string(), v.metadata({ examples: ['user'] })) })),
    ),
    sValidator(
      'header',
      v.object({
        'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    sValidator('json', GenericBulkActionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/reports/vendors',
    sValidator(
      'header',
      v.object({
        'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    sValidator(
      'json',
      v.partial(
        v.object({
          date_range: v.string(),
          report_keys: v.array(v.object({})),
          send_email: v.boolean(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/reports/purchase_orders',
    sValidator(
      'header',
      v.object({
        'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    sValidator(
      'json',
      v.partial(
        v.object({
          date_range: v.string(),
          report_keys: v.array(v.object({})),
          send_email: v.boolean(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/reports/purchase_order_items',
    sValidator(
      'header',
      v.object({
        'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    sValidator(
      'json',
      v.partial(
        v.object({
          date_range: v.string(),
          report_keys: v.array(v.object({})),
          send_email: v.boolean(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/reports/recurring_invoice_items',
    sValidator(
      'header',
      v.object({
        'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    sValidator(
      'json',
      v.partial(
        v.object({
          date_range: v.string(),
          report_keys: v.array(v.object({})),
          send_email: v.boolean(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/reports/locations',
    sValidator(
      'header',
      v.object({
        'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    sValidator(
      'json',
      v.partial(
        v.object({
          date_range: v.string(),
          report_keys: v.array(v.object({})),
          send_email: v.boolean(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/reports/client_locations',
    sValidator(
      'header',
      v.object({
        'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    sValidator(
      'json',
      v.partial(
        v.object({
          date_range: v.string(),
          report_keys: v.array(v.object({})),
          send_email: v.boolean(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/subscriptions/steps',
    sValidator(
      'header',
      v.object({
        'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/refresh_react',
    sValidator(
      'header',
      v.object({
        'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    sValidator(
      'json',
      v.partial(
        v.object({
          created_at: v.pipe(v.number(), v.integer()),
          updated_at: v.pipe(v.number(), v.integer()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/login/precheck',
    sValidator(
      'header',
      v.object({
        'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    sValidator('json', v.partial(v.object({ email: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/company_gateways/:company_gateway/clone',
    sValidator('param', v.object({ company_gateway: v.string() })),
    sValidator(
      'header',
      v.object({
        'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/webhooks/:webhook/retry',
    sValidator('param', v.object({ webhook: v.string() })),
    sValidator(
      'header',
      v.object({
        'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    sValidator('json', v.partial(v.object({ entity: v.string(), entity_id: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/filters/:entity',
    sValidator('param', v.object({ entity: v.string() })),
    sValidator(
      'header',
      v.object({
        'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/live_preview',
    sValidator(
      'header',
      v.object({
        'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    sValidator(
      'json',
      v.partial(
        v.object({
          entity: v.string(),
          entity_id: v.string(),
          client_id: v.string(),
          line_items: v.array(
            v.partial(
              v.object({
                product_key: v.string(),
                notes: v.string(),
                cost: v.pipe(v.number(), v.integer()),
                quantity: v.pipe(v.number(), v.integer()),
              }),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/companies/:company/logo',
    sValidator('param', v.object({ company: v.string() })),
    sValidator(
      'header',
      v.object({
        'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/documents/:document/download',
    sValidator('param', v.object({ document: v.string() })),
    sValidator(
      'header',
      v.object({
        'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/company_users/:user',
    sValidator('param', v.object({ user: v.string() })),
    sValidator(
      'header',
      v.object({
        'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    sValidator(
      'json',
      v.partial(
        v.object({
          company_user: v.partial(
            v.object({ notifications: v.partial(v.object({ email: v.array(v.string()) })) }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/company_users/:user/flutter_settings',
    sValidator('param', v.object({ user: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
      ),
    ),
    sValidator(
      'header',
      v.object({
        'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    sValidator(
      'json',
      v.object({
        flutter_settings: v.pipe(
          v.any(),
          v.metadata({
            examples: [
              {
                'dashboard.panels': ['overview|1', 'activity|0'],
                'saved_views.4f1c2e9a-5b7d-4c3e-9a1f-2d8e6b0c7a51': {
                  name: 'Overdue',
                  entity_type: 'invoice',
                },
                welcome: null,
              },
            ],
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/credits',
    sValidator(
      'query',
      v.partial(
        v.object({
          include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })),
          index: v.pipe(v.string(), v.metadata({ examples: ['user'] })),
          per_page: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.metadata({ examples: [20] }),
          ),
          page: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.metadata({ examples: [1] }),
          ),
          sort: v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
            v.metadata({ examples: [['number|asc', 'balance|desc']] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      v.object({
        'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/credits',
    sValidator(
      'query',
      v.partial(
        v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
      ),
    ),
    sValidator(
      'header',
      v.object({
        'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    sValidator('json', CreditRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/credits/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
      ),
    ),
    sValidator(
      'header',
      v.object({
        'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/credits/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
      ),
    ),
    sValidator(
      'header',
      v.object({
        'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    sValidator('json', CreditRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/credits/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
      ),
    ),
    sValidator(
      'header',
      v.object({
        'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/credits/:id/edit',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
      ),
    ),
    sValidator(
      'header',
      v.object({
        'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/credits/create',
    sValidator(
      'query',
      v.partial(
        v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
      ),
    ),
    sValidator(
      'header',
      v.object({
        'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/credits/bulk',
    sValidator(
      'query',
      v.partial(v.object({ index: v.pipe(v.string(), v.metadata({ examples: ['user'] })) })),
    ),
    sValidator(
      'header',
      v.object({
        'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    sValidator('json', GenericBulkActionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/credit/:invitation_key/download',
    sValidator('param', v.object({ invitation_key: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
      ),
    ),
    sValidator(
      'header',
      v.object({
        'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/credits/:id/upload',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
      ),
    ),
    sValidator(
      'header',
      v.object({
        'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    sValidator(
      'form',
      v.partial(
        v.object({
          _method: v.pipe(v.string(), v.metadata({ examples: ['PUT'] })),
          documents: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.pipe(v.file(), v.description('Array of binary documents for upload'))),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/credits/:credit/:action',
    sValidator(
      'param',
      v.object({
        credit: v.string(),
        action: v.picklist([
          'mark_paid',
          'clone_to_credit',
          'mark_sent',
          'archive',
          'restore',
          'delete',
          'email',
          'send_email',
          'download',
        ]),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/documents/:document',
    sValidator('param', v.object({ document: v.string() })),
    sValidator(
      'header',
      v.object({
        'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/documents/:document',
    sValidator('param', v.object({ document: v.string() })),
    sValidator(
      'header',
      v.object({
        'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    sValidator('json', DocumentUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/documents/:document',
    sValidator('param', v.object({ document: v.string() })),
    sValidator(
      'header',
      v.object({
        'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/documents/:document/edit',
    sValidator('param', v.object({ document: v.string() })),
    sValidator(
      'header',
      v.object({
        'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/documents/bulk',
    sValidator(
      'header',
      v.object({
        'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    sValidator('json', DocumentBulkRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/tags',
    sValidator(
      'query',
      v.object({
        index: v.optional(v.pipe(v.string(), v.metadata({ examples: ['user'] }))),
        per_page: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.metadata({ examples: [20] }),
          ),
        ),
        page: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.metadata({ examples: [1] }),
          ),
        ),
        entity_type: v.picklist(['task', 'project']),
        filter: v.optional(v.string()),
        sort: v.optional(v.string()),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/tags',
    sValidator(
      'header',
      v.object({
        'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    sValidator('json', TagRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/tags/create',
    sValidator(
      'header',
      v.object({
        'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/tags/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'header',
      v.object({
        'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/tags/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'header',
      v.object({
        'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    sValidator(
      'json',
      v.partial(
        v.object({
          name: v.pipe(
            v.pipe(v.string(), v.maxCodePoints(191)),
            v.metadata({ examples: ['High priority'] }),
          ),
          color: v.pipe(
            v.nullable(v.pipe(v.string(), v.regex(/^#(?:[0-9a-fA-F]{3}){1,2}$/))),
            v.metadata({ examples: ['#FF5500'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/tags/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'header',
      v.object({
        'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/tags/:id/edit',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'header',
      v.object({
        'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/tags/bulk',
    sValidator('query', v.object({ action: v.picklist(['archive', 'restore', 'delete']) })),
    sValidator(
      'header',
      v.object({
        'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    sValidator('json', TagBulkActionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/locations',
    sValidator(
      'query',
      v.partial(
        v.object({
          index: v.pipe(v.string(), v.metadata({ examples: ['user'] })),
          per_page: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.metadata({ examples: [20] }),
          ),
          page: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.metadata({ examples: [1] }),
          ),
          sort: v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
            v.metadata({ examples: [['name|desc']] }),
          ),
          name: v.string(),
        }),
      ),
    ),
    sValidator(
      'header',
      v.object({
        'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/locations',
    sValidator(
      'query',
      v.partial(v.object({ index: v.pipe(v.string(), v.metadata({ examples: ['user'] })) })),
    ),
    sValidator(
      'header',
      v.object({
        'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    sValidator('json', LocationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/locations/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.partial(v.object({ index: v.pipe(v.string(), v.metadata({ examples: ['user'] })) })),
    ),
    sValidator(
      'header',
      v.object({
        'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/locations/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.partial(v.object({ index: v.pipe(v.string(), v.metadata({ examples: ['user'] })) })),
    ),
    sValidator(
      'header',
      v.object({
        'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    sValidator('json', LocationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/locations/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'header',
      v.object({
        'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/locations/:id/edit',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.partial(v.object({ index: v.pipe(v.string(), v.metadata({ examples: ['user'] })) })),
    ),
    sValidator(
      'header',
      v.object({
        'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/locations/create',
    sValidator(
      'query',
      v.partial(v.object({ index: v.pipe(v.string(), v.metadata({ examples: ['user'] })) })),
    ),
    sValidator(
      'header',
      v.object({
        'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/locations/bulk',
    sValidator(
      'query',
      v.partial(v.object({ index: v.pipe(v.string(), v.metadata({ examples: ['user'] })) })),
    ),
    sValidator(
      'header',
      v.object({
        'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    sValidator('json', GenericBulkActionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/recurring_invoices',
    sValidator(
      'query',
      v.partial(
        v.object({
          include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })),
          index: v.pipe(v.string(), v.metadata({ examples: ['user'] })),
          per_page: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.metadata({ examples: [20] }),
          ),
          page: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.metadata({ examples: [1] }),
          ),
          sort: v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
            v.metadata({ examples: [['number|asc', 'next_send_date|desc']] }),
          ),
          client_id: v.string(),
          created_at: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          updated_at: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          is_deleted: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          filter_deleted_clients: v.string(),
          vendor_id: v.string(),
          filter: v.string(),
          client_status: v.string(),
          number: v.string(),
          product_key: v.string(),
          next_send_between: v.string(),
          frequency_id: v.string(),
        }),
      ),
    ),
    sValidator(
      'header',
      v.object({
        'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/recurring_invoices',
    sValidator(
      'query',
      v.partial(
        v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
      ),
    ),
    sValidator(
      'header',
      v.object({
        'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    sValidator('json', RecurringInvoiceRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/recurring_invoices/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
      ),
    ),
    sValidator(
      'header',
      v.object({
        'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/recurring_invoices/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
      ),
    ),
    sValidator(
      'header',
      v.object({
        'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    sValidator('json', RecurringInvoiceRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/recurring_invoices/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
      ),
    ),
    sValidator(
      'header',
      v.object({
        'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/recurring_invoices/:id/edit',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
      ),
    ),
    sValidator(
      'header',
      v.object({
        'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/recurring_invoices/create',
    sValidator(
      'query',
      v.partial(
        v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
      ),
    ),
    sValidator(
      'header',
      v.object({
        'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/recurring_invoices/bulk',
    sValidator(
      'query',
      v.partial(v.object({ index: v.pipe(v.string(), v.metadata({ examples: ['user'] })) })),
    ),
    sValidator(
      'header',
      v.object({
        'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    sValidator(
      'json',
      v.pipe(
        v.partial(
          v.object({
            action: v.pipe(
              v.string(),
              v.description(
                'The action to be performed, options include:  \n- `start`  \n  Starts (or restarts) the recurring invoice. **note** if the recurring invoice has been stopped for a long time, it will attempt to catch back up firing a new Invoice every hour per interval that has been missed.  \n  If you do not wish to have the recurring invoice catch up, you should set the next_send_date to the correct date you wish the recurring invoice to commence from.\n- `stop`  \n  Stops the recurring invoice. \n- `send_now`  \n  Force sends the recurring invoice - this option is only available when the recurring invoice is in a draft state.  \n- `restore`  \n  Restores the recurring invoice from an archived or deleted state.\n- `archive`  \n  Archives the recurring invoice. The recurring invoice will not fire in this state.\n- `delete`  \n  Deletes a recurring invoice.  \n',
              ),
            ),
            ids: v.array(
              v.pipe(
                v.string(),
                v.description(
                  "Array of hashed IDs to be bulk 'actioned - ['D2J234DFA','D2J234DFA','D2J234DFA']",
                ),
              ),
            ),
          }),
        ),
        v.metadata({
          examples: [{ action: 'start', ids: ['D2J234DFA', 'D2J234DFA', 'D2J234DFA'] }],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/recurring_invoices/:id/upload',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
      ),
    ),
    sValidator(
      'header',
      v.object({
        'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    sValidator(
      'form',
      v.partial(
        v.object({
          _method: v.pipe(v.string(), v.metadata({ examples: ['PUT'] })),
          documents: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.pipe(v.file(), v.description('Array of binary documents for upload'))),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/tasks',
    sValidator(
      'query',
      v.partial(
        v.object({
          include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })),
          index: v.pipe(v.string(), v.metadata({ examples: ['user'] })),
          per_page: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.metadata({ examples: [20] }),
          ),
          page: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.metadata({ examples: [1] }),
          ),
          sort: v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
            v.metadata({ examples: [['due_date|asc', 'id|desc']] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      v.object({
        'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/tasks',
    sValidator(
      'query',
      v.partial(
        v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
      ),
    ),
    sValidator(
      'header',
      v.object({
        'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    sValidator('json', TaskRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/tasks/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
      ),
    ),
    sValidator(
      'header',
      v.object({
        'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/tasks/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
      ),
    ),
    sValidator(
      'header',
      v.object({
        'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    sValidator('json', TaskRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/tasks/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
      ),
    ),
    sValidator(
      'header',
      v.object({
        'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/tasks/:id/edit',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
      ),
    ),
    sValidator(
      'header',
      v.object({
        'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/tasks/create',
    sValidator(
      'query',
      v.partial(
        v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
      ),
    ),
    sValidator(
      'header',
      v.object({
        'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/tasks/bulk',
    sValidator(
      'query',
      v.partial(v.object({ index: v.pipe(v.string(), v.metadata({ examples: ['user'] })) })),
    ),
    sValidator(
      'header',
      v.object({
        'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    sValidator('json', GenericBulkActionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/tasks/:id/upload',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
      ),
    ),
    sValidator(
      'header',
      v.object({
        'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    sValidator(
      'form',
      v.partial(
        v.object({
          _method: v.pipe(v.string(), v.metadata({ examples: ['PUT'] })),
          documents: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.pipe(v.file(), v.description('Array of binary documents for upload'))),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/tasks/sort',
    sValidator(
      'query',
      v.partial(
        v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
      ),
    ),
    sValidator(
      'header',
      v.object({
        'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    sValidator('json', TaskSortRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/designs/set/default',
    sValidator(
      'header',
      v.object({
        'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    sValidator('json', DesignDefaultRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/quotes',
    sValidator(
      'query',
      v.partial(
        v.object({
          include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })),
          index: v.pipe(v.string(), v.metadata({ examples: ['user'] })),
          per_page: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.metadata({ examples: [20] }),
          ),
          page: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.metadata({ examples: [1] }),
          ),
          sort: v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
            v.metadata({ examples: [['number|asc', 'id|desc']] }),
          ),
          status: v.string(),
          client_id: v.string(),
          created_at: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          updated_at: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          is_deleted: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          filter_deleted_clients: v.string(),
          vendor_id: v.string(),
          filter: v.string(),
          client_status: v.string(),
          number: v.string(),
        }),
      ),
    ),
    sValidator(
      'header',
      v.object({
        'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/quotes',
    sValidator(
      'query',
      v.partial(
        v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
      ),
    ),
    sValidator(
      'header',
      v.object({
        'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    sValidator('json', QuoteRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/quotes/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
      ),
    ),
    sValidator(
      'header',
      v.object({
        'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/quotes/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
      ),
    ),
    sValidator(
      'header',
      v.object({
        'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    sValidator('json', QuoteRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/quotes/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
      ),
    ),
    sValidator(
      'header',
      v.object({
        'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/quotes/:id/edit',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
      ),
    ),
    sValidator(
      'header',
      v.object({
        'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/quotes/create',
    sValidator(
      'query',
      v.partial(
        v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
      ),
    ),
    sValidator(
      'header',
      v.object({
        'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/quotes/bulk',
    sValidator(
      'query',
      v.partial(v.object({ index: v.pipe(v.string(), v.metadata({ examples: ['user'] })) })),
    ),
    sValidator(
      'header',
      v.object({
        'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    sValidator(
      'json',
      v.pipe(
        v.partial(
          v.object({
            action: v.pipe(
              v.string(),
              v.description(
                'The action to be performed, options include:  \n- `approve`  \n  Bulk approve an array of quotes  \n- `convert`  \n  Bulk convert an array of quotes to invoices  \n- `send_email`  \n  Bulk send an array of quotes as emails  \n- `mark_sent`  \n  Bulk mark an array of quotes as sent  \n- `restore`  \n  Restores an array of quotes  \n- `delete`  \n  Deletes an array of invoices  \n- `archive`  \n  Archives an array of invoices  \n',
              ),
            ),
            ids: v.array(
              v.pipe(
                v.string(),
                v.description(
                  "Array of hashed IDs to be bulk 'actioned - ['D2J234DFA','D2J234DFA','D2J234DFA']",
                ),
              ),
            ),
          }),
        ),
        v.metadata({
          examples: [{ action: 'convert', ids: ['D2J234DFA', 'D2J234DFA', 'D2J234DFA'] }],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/quotes/:id/:action',
    sValidator('param', v.object({ id: v.string(), action: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
      ),
    ),
    sValidator(
      'header',
      v.object({
        'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/quote/:invitation_key/download',
    sValidator('param', v.object({ invitation_key: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
      ),
    ),
    sValidator(
      'header',
      v.object({
        'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/quotes/:id/upload',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
      ),
    ),
    sValidator(
      'header',
      v.object({
        'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    sValidator(
      'form',
      v.partial(
        v.object({
          _method: v.pipe(v.string(), v.metadata({ examples: ['PUT'] })),
          documents: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.pipe(v.file(), v.description('Array of binary documents for upload'))),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/invoices',
    sValidator(
      'query',
      v.partial(
        v.object({
          include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })),
          index: v.pipe(v.string(), v.metadata({ examples: ['user'] })),
          per_page: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.metadata({ examples: [20] }),
          ),
          page: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.metadata({ examples: [1] }),
          ),
          sort: v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
            v.metadata({ examples: [['number|asc', 'balance|desc']] }),
          ),
          status: v.string(),
          client_id: v.string(),
          created_at: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          updated_at: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          is_deleted: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          filter_deleted_clients: v.string(),
          vendor_id: v.string(),
          client_status: v.string(),
          number: v.string(),
          filter: v.string(),
          without_deleted_clients: v.string(),
          overdue: v.string(),
          payable: v.string(),
          private_notes: v.string(),
          date: v.string(),
          date_range: v.string(),
          status_id: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      v.object({
        'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/invoices',
    sValidator(
      'query',
      v.partial(
        v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
      ),
    ),
    sValidator(
      'header',
      v.object({
        'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    sValidator('json', InvoiceRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/invoices/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
      ),
    ),
    sValidator(
      'header',
      v.object({
        'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/invoices/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
      ),
    ),
    sValidator(
      'header',
      v.object({
        'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    sValidator('json', InvoiceRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/invoices/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
      ),
    ),
    sValidator(
      'header',
      v.object({
        'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/invoices/:id/edit',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
      ),
    ),
    sValidator(
      'header',
      v.object({
        'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v1/invoices/create', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/v1/invoices/bulk',
    sValidator(
      'query',
      v.partial(v.object({ index: v.pipe(v.string(), v.metadata({ examples: ['user'] })) })),
    ),
    sValidator(
      'header',
      v.object({
        'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    sValidator(
      'json',
      v.pipe(
        v.partial(
          v.object({
            email_type: v.pipe(
              v.string(),
              v.description(
                'The email type to be sent, when bulk emailing invoices options include:\n- `invoice` (default)\n- `quote`\n- `credit`\n- `payment`\n- `payment_partial`\n- `statement`\n- `reminder1`\n- `reminder2`\n- `reminder3`\n- `reminder_endless`\n- `custom1`\n- `custom2`\n- `custom3`\n- `purchase_order`\n- `email_quote_template_reminder1`\n',
              ),
            ),
            action: v.pipe(
              v.string(),
              v.description(
                'The action to be performed, options include:  \n- `bulk_download`  \n  Bulk download an array of invoice PDFs (These are sent to the admin via email.)  \n- `download`  \n  Download a single PDF. (Returns a single PDF object)  \n- `bulk_print`  \n  Merges an array of Invoice PDFs for easy one click printing.  \n- `auto_bill`  \n  Attempts to automatically bill the invoices with the payment method on file.  \n- `clone_to_invoice`  \n  Returns a clone of the invoice.  \n- `clone_to_quote`  \n  Returns a quote cloned using the properties of the given invoice.  \n- `mark_paid`  \n  Marks an array of invoices as paid.  \n- `mark_sent`  \n  Marks an array of invoices as sent.  \n- `restore`  \n  Restores an array of invoices  \n- `delete`  \n  Deletes an array of invoices  \n- `archive`  \n  Archives an array of invoices  \n- `cancel`  \n  Cancels an array of invoices  \n- `email`  \n  Emails an array of invoices  \n- `send_email`  \n  Emails an array of invoices. Requires additional properties to be sent. `email_type`  \n',
              ),
            ),
            ids: v.array(
              v.pipe(
                v.string(),
                v.description(
                  "Array of hashed IDs to be bulk 'actioned - ['D2J234DFA','D2J234DFA','D2J234DFA']",
                ),
              ),
            ),
          }),
        ),
        v.metadata({
          examples: [{ action: 'bulk_download', ids: ['D2J234DFA', 'D2J234DFA', 'D2J234DFA'] }],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/invoices/:id/:action',
    sValidator('param', v.object({ id: v.string(), action: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
      ),
    ),
    sValidator(
      'header',
      v.object({
        'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/invoice/:invitation_key/download',
    sValidator('param', v.object({ invitation_key: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
      ),
    ),
    sValidator(
      'header',
      v.object({
        'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/invoices/:id/download',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'header',
      v.object({
        'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/invoices/:id/delivery_note',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
      ),
    ),
    sValidator(
      'header',
      v.object({
        'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/invoices/:id/upload',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
      ),
    ),
    sValidator(
      'header',
      v.object({
        'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    sValidator(
      'form',
      v.partial(
        v.object({
          _method: v.pipe(v.string(), v.metadata({ examples: ['PUT'] })),
          documents: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.pipe(v.file(), v.description('Array of binary documents for upload'))),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/invoices/:invoice/payment_schedule',
    sValidator('param', v.object({ invoice: v.string() })),
    sValidator(
      'header',
      v.object({
        'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    sValidator('json', InvoicePaymentScheduleRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/invoices/:invoice/payment_schedule',
    sValidator('param', v.object({ invoice: v.string() })),
    sValidator(
      'header',
      v.object({
        'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/invoices/update_reminders',
    sValidator(
      'header',
      v.object({
        'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/projects',
    sValidator(
      'query',
      v.partial(
        v.object({
          include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })),
          index: v.pipe(v.string(), v.metadata({ examples: ['user'] })),
          per_page: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.metadata({ examples: [20] }),
          ),
          page: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.metadata({ examples: [1] }),
          ),
          sort: v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
            v.metadata({ examples: [['name|asc', 'due_date|desc']] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      v.object({
        'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/projects',
    sValidator(
      'query',
      v.partial(
        v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
      ),
    ),
    sValidator(
      'header',
      v.object({
        'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    sValidator('json', ProjectRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/projects/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
      ),
    ),
    sValidator(
      'header',
      v.object({
        'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/projects/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
      ),
    ),
    sValidator(
      'header',
      v.object({
        'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    sValidator('json', ProjectRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/projects/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
      ),
    ),
    sValidator(
      'header',
      v.object({
        'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/projects/:id/edit',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
      ),
    ),
    sValidator(
      'header',
      v.object({
        'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/projects/create',
    sValidator(
      'query',
      v.partial(
        v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
      ),
    ),
    sValidator(
      'header',
      v.object({
        'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/projects/bulk',
    sValidator(
      'query',
      v.partial(v.object({ index: v.pipe(v.string(), v.metadata({ examples: ['user'] })) })),
    ),
    sValidator(
      'header',
      v.object({
        'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    sValidator('json', GenericBulkActionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/projects/:id/upload',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
      ),
    ),
    sValidator(
      'header',
      v.object({
        'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    sValidator(
      'form',
      v.partial(
        v.object({
          _method: v.pipe(v.string(), v.metadata({ examples: ['PUT'] })),
          documents: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.pipe(v.file(), v.description('Array of binary documents for upload'))),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/vendors',
    sValidator(
      'query',
      v.partial(
        v.object({
          include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })),
          index: v.pipe(v.string(), v.metadata({ examples: ['user'] })),
          per_page: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.metadata({ examples: [20] }),
          ),
          page: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.metadata({ examples: [1] }),
          ),
          sort: v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
            v.metadata({ examples: [['name|asc', 'id|desc']] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      v.object({
        'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/vendors',
    sValidator(
      'query',
      v.partial(
        v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
      ),
    ),
    sValidator(
      'header',
      v.object({
        'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    sValidator('json', VendorRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/vendors/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
      ),
    ),
    sValidator(
      'header',
      v.object({
        'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/vendors/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
      ),
    ),
    sValidator(
      'header',
      v.object({
        'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    sValidator('json', VendorRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/vendors/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
      ),
    ),
    sValidator(
      'header',
      v.object({
        'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/vendors/:id/edit',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
      ),
    ),
    sValidator(
      'header',
      v.object({
        'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/vendors/create',
    sValidator(
      'query',
      v.partial(
        v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
      ),
    ),
    sValidator(
      'header',
      v.object({
        'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/vendors/bulk',
    sValidator(
      'query',
      v.partial(v.object({ index: v.pipe(v.string(), v.metadata({ examples: ['user'] })) })),
    ),
    sValidator(
      'header',
      v.object({
        'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    sValidator('json', GenericBulkActionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/vendors/:id/upload',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
      ),
    ),
    sValidator(
      'header',
      v.object({
        'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    sValidator(
      'form',
      v.partial(
        v.object({
          _method: v.pipe(v.string(), v.metadata({ examples: ['PUT'] })),
          documents: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.pipe(v.file(), v.description('Array of binary documents for upload'))),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/payments',
    sValidator(
      'query',
      v.partial(
        v.object({
          include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })),
          index: v.pipe(v.string(), v.metadata({ examples: ['user'] })),
          per_page: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.metadata({ examples: [20] }),
          ),
          page: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.metadata({ examples: [1] }),
          ),
          sort: v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
            v.metadata({ examples: [['date|desc', 'amount|asc']] }),
          ),
          status: v.string(),
          client_id: v.string(),
          created_at: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          updated_at: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          is_deleted: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          filter_deleted_clients: v.string(),
          vendor_id: v.string(),
          filter: v.string(),
          number: v.string(),
        }),
      ),
    ),
    sValidator(
      'header',
      v.object({
        'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/payments',
    sValidator(
      'query',
      v.partial(
        v.object({
          include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })),
          email_receipt: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      v.object({
        'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    sValidator('json', PaymentRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/payments/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
      ),
    ),
    sValidator(
      'header',
      v.object({
        'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/payments/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
      ),
    ),
    sValidator(
      'header',
      v.object({
        'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    sValidator('json', PaymentRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/payments/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
      ),
    ),
    sValidator(
      'header',
      v.object({
        'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/payments/:id/edit',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
      ),
    ),
    sValidator(
      'header',
      v.object({
        'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/payments/create',
    sValidator(
      'query',
      v.partial(
        v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
      ),
    ),
    sValidator(
      'header',
      v.object({
        'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/payments/refund',
    sValidator(
      'query',
      v.partial(
        v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
      ),
    ),
    sValidator(
      'header',
      v.object({
        'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    sValidator('json', PaymentSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/payments/bulk',
    sValidator(
      'query',
      v.partial(v.object({ index: v.pipe(v.string(), v.metadata({ examples: ['user'] })) })),
    ),
    sValidator(
      'header',
      v.object({
        'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    sValidator('json', GenericBulkActionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/payments/:id/upload',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
      ),
    ),
    sValidator(
      'header',
      v.object({
        'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    sValidator(
      'form',
      v.partial(
        v.object({
          _method: v.pipe(v.string(), v.metadata({ examples: ['PUT'] })),
          documents: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.pipe(v.file(), v.description('Array of binary documents for upload'))),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/emails/clientHistory/:client',
    sValidator('param', v.object({ client: v.string() })),
    sValidator(
      'header',
      v.object({
        'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/emails/entityHistory',
    sValidator(
      'header',
      v.object({
        'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    sValidator('json', EntityEmailHistoryRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/clients',
    sValidator(
      'query',
      v.partial(
        v.object({
          include: v.string(),
          index: v.pipe(v.string(), v.metadata({ examples: ['user'] })),
          per_page: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.metadata({ examples: [20] }),
          ),
          page: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.metadata({ examples: [1] }),
          ),
          sort: v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
            v.metadata({ examples: [['name|desc', 'balance|asc']] }),
          ),
          status: v.string(),
          created_at: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          updated_at: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          is_deleted: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          filter_deleted_clients: v.string(),
          name: v.string(),
          balance: v.string(),
          between_balance: v.string(),
          email: v.string(),
          id_number: v.string(),
          number: v.string(),
          filter: v.string(),
          group: v.string(),
          client_id: v.string(),
        }),
      ),
    ),
    sValidator(
      'header',
      v.object({
        'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/clients',
    sValidator(
      'query',
      v.partial(
        v.object({
          index: v.pipe(v.string(), v.metadata({ examples: ['user'] })),
          include: v.string(),
        }),
      ),
    ),
    sValidator(
      'header',
      v.object({
        'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    sValidator('json', ClientRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/clients/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          index: v.pipe(v.string(), v.metadata({ examples: ['user'] })),
          include: v.string(),
        }),
      ),
    ),
    sValidator(
      'header',
      v.object({
        'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/clients/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          index: v.pipe(v.string(), v.metadata({ examples: ['user'] })),
          include: v.string(),
        }),
      ),
    ),
    sValidator(
      'header',
      v.object({
        'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    sValidator('json', ClientRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/clients/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          index: v.pipe(v.string(), v.metadata({ examples: ['user'] })),
          include: v.string(),
        }),
      ),
    ),
    sValidator(
      'header',
      v.object({
        'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/clients/:id/edit',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          index: v.pipe(v.string(), v.metadata({ examples: ['user'] })),
          include: v.string(),
        }),
      ),
    ),
    sValidator(
      'header',
      v.object({
        'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/clients/create',
    sValidator(
      'query',
      v.partial(
        v.object({
          index: v.pipe(v.string(), v.metadata({ examples: ['user'] })),
          include: v.string(),
        }),
      ),
    ),
    sValidator(
      'header',
      v.object({
        'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/clients/bulk',
    sValidator(
      'query',
      v.partial(
        v.object({
          index: v.pipe(v.string(), v.metadata({ examples: ['user'] })),
          include: v.string(),
        }),
      ),
    ),
    sValidator(
      'header',
      v.object({
        'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    sValidator('json', GenericBulkActionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/clients/:id/upload',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          index: v.pipe(v.string(), v.metadata({ examples: ['user'] })),
          include: v.string(),
        }),
      ),
    ),
    sValidator(
      'header',
      v.object({
        'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    sValidator(
      'form',
      v.partial(
        v.object({
          _method: v.pipe(v.string(), v.metadata({ examples: ['POST'] })),
          'documents[]': v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.pipe(v.file(), v.description('The file contents'))),
            ),
            v.description(
              "Array of files to upload. The files should be sent with the key name 'documents[]'.\n\nSupported file types:\n- PDF (.pdf)\n- Word (.doc, .docx)\n- Excel (.xls, .xlsx)\n- Images (.jpg, .jpeg, .png)\n- Text (.txt)\n\nMaximum file size: 20MB per file\n",
            ),
            v.metadata({ examples: [['@/path/to/document.pdf']] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/clients/:id/purge',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'header',
      v.object({
        'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
        'x-api-password': v.pipe(v.string(), v.metadata({ examples: ['supersecretpassword'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/clients/:id/:mergeable_client_hashed_id/merge',
    sValidator('param', v.object({ id: v.string(), mergeable_client_hashed_id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          index: v.pipe(v.string(), v.metadata({ examples: ['user'] })),
          include: v.string(),
        }),
      ),
    ),
    sValidator(
      'header',
      v.object({
        'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
        'x-api-password': v.pipe(v.string(), v.metadata({ examples: ['supersecretpassword'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/client_statement',
    sValidator(
      'query',
      v.object({
        index: v.optional(v.pipe(v.string(), v.metadata({ examples: ['user'] }))),
        include: v.optional(v.string()),
        send_email: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    sValidator(
      'json',
      v.partial(
        v.object({
          start_date: v.pipe(
            v.string(),
            v.description('The start date of the statement period - format Y-m-d'),
          ),
          end_date: v.pipe(
            v.string(),
            v.description('The start date of the statement period - format Y-m-d'),
          ),
          client_id: v.pipe(v.string(), v.description('The hashed ID of the client')),
          show_payments_table: v.pipe(
            v.boolean(),
            v.description('Flag which determines if the payments table is shown'),
          ),
          show_credits_table: v.pipe(
            v.boolean(),
            v.description('Flag which determines if the credits table is shown'),
          ),
          show_aging_table: v.pipe(
            v.boolean(),
            v.description('Flag which determines if the aging table is shown'),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/reactivate_email/:bounce_id',
    sValidator('param', v.object({ bounce_id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          index: v.pipe(v.string(), v.metadata({ examples: ['user'] })),
          include: v.string(),
        }),
      ),
    ),
    sValidator(
      'header',
      v.object({
        'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/clients/:client/updateTaxData',
    sValidator('param', v.object({ client: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          index: v.pipe(v.string(), v.metadata({ examples: ['user'] })),
          include: v.string(),
        }),
      ),
    ),
    sValidator(
      'header',
      v.object({
        'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/clients/:client/documents',
    sValidator('param', v.object({ client: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          per_page: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.metadata({ examples: [20] }),
          ),
          page: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.metadata({ examples: [1] }),
          ),
          filter: v.string(),
          sort: v.string(),
        }),
      ),
    ),
    sValidator(
      'header',
      v.object({
        'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/clients/:client/show_settings',
    sValidator('param', v.object({ client: v.string() })),
    sValidator(
      'header',
      v.object({
        'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/clients/:client/vat_status',
    sValidator('param', v.object({ client: v.string() })),
    sValidator(
      'header',
      v.object({
        'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/purchase_orders',
    sValidator(
      'query',
      v.partial(
        v.object({
          include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })),
          index: v.pipe(v.string(), v.metadata({ examples: ['user'] })),
          per_page: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.metadata({ examples: [20] }),
          ),
          page: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.metadata({ examples: [1] }),
          ),
          sort: v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
            v.metadata({ examples: [['number|asc', 'date|desc']] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      v.object({
        'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/purchase_orders',
    sValidator(
      'query',
      v.partial(
        v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
      ),
    ),
    sValidator(
      'header',
      v.object({
        'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    sValidator('json', PurchaseOrderRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/purchase_orders/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
      ),
    ),
    sValidator(
      'header',
      v.object({
        'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/purchase_orders/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
      ),
    ),
    sValidator(
      'header',
      v.object({
        'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    sValidator('json', PurchaseOrderRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/purchase_orders/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
      ),
    ),
    sValidator(
      'header',
      v.object({
        'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/purchase_orders/:id/edit',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
      ),
    ),
    sValidator(
      'header',
      v.object({
        'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/purchase_orders/create',
    sValidator(
      'query',
      v.partial(
        v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
      ),
    ),
    sValidator(
      'header',
      v.object({
        'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/purchase_orders/bulk',
    sValidator(
      'query',
      v.partial(v.object({ index: v.pipe(v.string(), v.metadata({ examples: ['user'] })) })),
    ),
    sValidator(
      'header',
      v.object({
        'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    sValidator('json', GenericBulkActionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/purchase_orders/:id/:action',
    sValidator('param', v.object({ id: v.string(), action: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
      ),
    ),
    sValidator(
      'header',
      v.object({
        'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/purchase_orders/:id/upload',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
      ),
    ),
    sValidator(
      'header',
      v.object({
        'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    sValidator(
      'form',
      v.partial(
        v.object({
          _method: v.pipe(v.string(), v.metadata({ examples: ['PUT'] })),
          documents: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.pipe(v.file(), v.description('Array of binary documents for upload'))),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/purchase_order/:invitation_key/download',
    sValidator('param', v.object({ invitation_key: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
      ),
    ),
    sValidator(
      'header',
      v.object({
        'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/charts/chart_summary',
    sValidator(
      'header',
      v.object({
        'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    sValidator('json', ChartDateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/charts/entity_totals',
    sValidator(
      'header',
      v.object({
        'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    sValidator(
      'json',
      v.object({
        entity: v.pipe(
          v.picklist([
            'clients',
            'invoices',
            'quotes',
            'credits',
            'payments',
            'recurring_invoices',
            'purchase_orders',
            'expenses',
            'recurring_expenses',
          ]),
          v.description(
            'clients: balance. invoices: balance of sent and partial invoices. quotes: amount of sent and approved quotes that are not converted or expired. credits: balance of sent and partial credits. payments: unapplied amount, less refunds of it, of completed and partially refunded payments. recurring_invoices: amount of active recurring invoices. purchase_orders: balance of sent and accepted purchase orders. expenses: amount with exclusive taxes of expenses to be invoiced that are not invoiced. recurring_expenses: amount with exclusive taxes of active recurring expenses with cycles remaining.',
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/charts/analytics_summary',
    sValidator(
      'header',
      v.object({
        'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    sValidator('json', ChartDateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/charts/analytics_totals',
    sValidator(
      'header',
      v.object({
        'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    sValidator('json', ChartDateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/charts/cashflow_forecast',
    sValidator(
      'header',
      v.object({
        'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    sValidator('json', ChartForecastRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/charts/client_payment_analytics',
    sValidator(
      'header',
      v.object({
        'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    sValidator('json', ChartDateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/charts/project_analytics/:project',
    sValidator('param', v.object({ project: v.string() })),
    sValidator(
      'header',
      v.object({
        'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    sValidator('json', ChartDateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/charts/project_burnup/:project',
    sValidator('param', v.object({ project: v.string() })),
    sValidator(
      'header',
      v.object({
        'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    sValidator('json', ProjectBurnupRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/products',
    sValidator(
      'query',
      v.partial(
        v.object({
          include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })),
          index: v.pipe(v.string(), v.metadata({ examples: ['user'] })),
          per_page: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.metadata({ examples: [20] }),
          ),
          page: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.metadata({ examples: [1] }),
          ),
          sort: v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
            v.metadata({ examples: [['product_key|asc', 'id|desc']] }),
          ),
          status: v.string(),
          client_id: v.string(),
          created_at: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          updated_at: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          is_deleted: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          filter_deleted_clients: v.string(),
          vendor_id: v.string(),
          filter: v.string(),
          product_key: v.string(),
        }),
      ),
    ),
    sValidator(
      'header',
      v.object({
        'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/products',
    sValidator(
      'query',
      v.partial(
        v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
      ),
    ),
    sValidator(
      'header',
      v.object({
        'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    sValidator('json', ProductRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/products/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
      ),
    ),
    sValidator(
      'header',
      v.object({
        'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/products/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
      ),
    ),
    sValidator(
      'header',
      v.object({
        'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    sValidator('json', ProductRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/products/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
      ),
    ),
    sValidator(
      'header',
      v.object({
        'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/products/:id/edit',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
      ),
    ),
    sValidator(
      'header',
      v.object({
        'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/products/create',
    sValidator(
      'query',
      v.partial(
        v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
      ),
    ),
    sValidator(
      'header',
      v.object({
        'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/products/bulk',
    sValidator(
      'query',
      v.partial(v.object({ index: v.pipe(v.string(), v.metadata({ examples: ['user'] })) })),
    ),
    sValidator(
      'header',
      v.object({
        'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    sValidator('json', ProductBulkActionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/products/:id/upload',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('query', v.partial(v.object({ include: v.string() }))),
    sValidator(
      'header',
      v.object({
        'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
        'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
      }),
    ),
    sValidator(
      'form',
      v.partial(
        v.object({
          _method: v.pipe(v.string(), v.metadata({ examples: ['POST'] })),
          documents: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.any()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
