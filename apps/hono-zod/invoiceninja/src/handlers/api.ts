import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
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
      z.object({
        include: z.string().exactOptional(),
        include_static: z
          .string()
          .meta({ examples: ['include_static=true'] })
          .exactOptional(),
        clear_cache: z
          .string()
          .meta({ examples: ['clear_cache=true'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-api-secret': z
          .string()
          .meta({ examples: ['password'] })
          .exactOptional(),
        'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    sValidator(
      'json',
      z.object({
        email: z
          .string()
          .meta({ description: 'The users email address.', examples: ['demo@invoiceninja.com'] }),
        password: z
          .string()
          .meta({
            description: 'The user password. Optional when performing passkey passwordless login.',
            examples: ['Password0'],
          })
          .exactOptional(),
        one_time_password: z
          .string()
          .meta({ description: 'The one time password if 2FA is enabled', examples: ['123456'] })
          .exactOptional(),
        passkey_challenge_token: z
          .string()
          .meta({
            description:
              'Challenge token returned by passkey login options or second-factor challenge.',
            examples: ['f8f0cf1f4f6c4de5b6d6c5d4a0f8e5b2b89e1f1a'],
          })
          .exactOptional(),
        passkey_authentication: z
          .any()
          .meta({ description: 'WebAuthn assertion payload.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/activities',
    sValidator(
      'query',
      z.object({
        include: z.string().exactOptional(),
        index: z
          .string()
          .meta({ examples: ['user'] })
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [20] })
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [1] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/activities/download_entity/:activity_id',
    sValidator('param', z.object({ activity_id: z.string() })),
    sValidator('query', z.object({ include: z.string().exactOptional() })),
    sValidator(
      'header',
      z.object({
        'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/activities/entity',
    sValidator(
      'header',
      z.object({
        'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    sValidator('json', z.object({})),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/activities/notes',
    sValidator(
      'header',
      z.object({
        'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    sValidator('json', z.object({})),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/passkeys/login/options',
    sValidator(
      'json',
      z.object({ email: z.string().meta({ examples: ['demo@invoiceninja.com'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/settings/passkeys',
    sValidator('header', z.object({ 'x-api-token': z.string().meta({ examples: ['TOKEN'] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/settings/passkeys',
    sValidator('header', z.object({ 'x-api-token': z.string().meta({ examples: ['TOKEN'] }) })),
    sValidator(
      'json',
      z.object({
        challenge_token: z.string(),
        credential: z.any(),
        name: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/settings/passkeys/options',
    sValidator('header', z.object({ 'x-api-token': z.string().meta({ examples: ['TOKEN'] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/settings/passkeys/:passkey',
    sValidator('param', z.object({ passkey: z.string() })),
    sValidator('header', z.object({ 'x-api-token': z.string().meta({ examples: ['TOKEN'] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/refresh',
    sValidator(
      'query',
      z.object({
        updated_at: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
        include_static: z
          .string()
          .meta({ examples: ['include_static=true'] })
          .exactOptional(),
        clear_cache: z
          .string()
          .meta({ examples: ['clear_cache=true'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    sValidator(
      'json',
      z.object({
        updated_at: z
          .int()
          .meta({
            description:
              'Return only data changed since this Unix timestamp; 0 or absent returns everything',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/yodlee/refresh',
    sValidator(
      'header',
      z.object({
        'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/bank_integrations',
    sValidator(
      'query',
      z.object({
        include: z.string().exactOptional(),
        index: z
          .string()
          .meta({ examples: ['user'] })
          .exactOptional(),
        rows: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [20] })
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        sort: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .meta({ examples: [['id|desc']] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/bank_integrations',
    sValidator(
      'query',
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    sValidator('json', BankIntegrationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/bank_integrations/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/bank_integrations/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    sValidator('json', BankIntegrationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/bank_integrations/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/bank_integrations/:id/edit',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/bank_integrations/create',
    sValidator(
      'query',
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/bank_integrations/bulk',
    sValidator(
      'query',
      z.object({
        index: z
          .string()
          .meta({ examples: ['user'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    sValidator('json', GenericBulkActionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/bank_integrations/refresh_accounts',
    sValidator(
      'query',
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/bank_integrations/remove_account/:acc_id',
    sValidator('param', z.object({ acc_id: z.string() })),
    sValidator(
      'query',
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/bank_integrations/get_transactions/:acc_id',
    sValidator('param', z.object({ acc_id: z.string() })),
    sValidator(
      'query',
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/bank_transactions',
    sValidator(
      'query',
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
        index: z
          .string()
          .meta({ examples: ['user'] })
          .exactOptional(),
        rows: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [20] })
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        sort: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .meta({ examples: [['date|desc', 'amount|asc']] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/bank_transactions',
    sValidator(
      'query',
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    sValidator('json', BankTransactionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/bank_transactions/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/bank_transactions/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    sValidator('json', BankTransactionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/bank_transactions/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/bank_transactions/:id/edit',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/bank_transactions/create',
    sValidator(
      'query',
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/bank_transactions/bulk',
    sValidator(
      'query',
      z.object({
        index: z
          .string()
          .meta({ examples: ['user'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    sValidator('json', GenericBulkActionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/bank_transactions/match',
    sValidator(
      'query',
      z.object({
        index: z
          .string()
          .meta({ examples: ['user'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    sValidator(
      'json',
      z.object({
        transactions: z.array(
          z.object({
            id: z.string().meta({ description: 'The hashed id of the bank transaction' }),
            invoice_ids: z
              .string()
              .nullable()
              .meta({
                description: 'Comma separated hashed invoice ids to pay with a credit transaction',
              })
              .exactOptional(),
            payment_id: z
              .string()
              .nullable()
              .meta({ description: 'The hashed id of an existing payment to link' })
              .exactOptional(),
            expense_id: z
              .string()
              .nullable()
              .meta({
                description:
                  'Comma separated hashed ids of existing expenses to link to a debit transaction',
              })
              .exactOptional(),
            vendor_id: z
              .string()
              .nullable()
              .meta({
                description:
                  'The hashed vendor id for the expense created from a debit transaction',
              })
              .exactOptional(),
            ninja_category_id: z
              .string()
              .nullable()
              .meta({ description: 'The hashed expense category id for the created expense' })
              .exactOptional(),
            client_id: z
              .string()
              .nullable()
              .meta({ description: 'The hashed client id for the created expense' })
              .exactOptional(),
            project_id: z
              .string()
              .nullable()
              .meta({ description: 'The hashed project id for the created expense' })
              .exactOptional(),
            should_be_invoiced: z
              .boolean()
              .meta({ description: 'Whether the created expense should be invoiced' })
              .exactOptional(),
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
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
        index: z
          .string()
          .meta({ examples: ['user'] })
          .exactOptional(),
        rows: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [20] })
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        sort: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .meta({ examples: [['id|desc']] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/bank_transaction_rules',
    sValidator(
      'query',
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    sValidator('json', BankTransactionRuleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/bank_transaction_rules/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/bank_transaction_rules/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    sValidator('json', BankTransactionRuleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/bank_transaction_rules/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/bank_transaction_rules/:id/edit',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/bank_transaction_rules/create',
    sValidator(
      'query',
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/bank_transaction_rules/bulk',
    sValidator(
      'query',
      z.object({
        index: z
          .string()
          .meta({ examples: ['user'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    sValidator('json', GenericBulkActionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/charts/totals',
    sValidator(
      'query',
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
        index: z
          .string()
          .meta({ examples: ['user'] })
          .exactOptional(),
        rows: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    sValidator(
      'json',
      z.object({
        date_range: z
          .enum([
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
          ])
          .meta({
            description:
              'Accepted for every listed value, but totals only acts on all_time, which starts the range at the first chart date; other values use start_date and end_date',
          })
          .exactOptional(),
        start_date: z.iso
          .date()
          .meta({ examples: ['2026-01-01'] })
          .exactOptional(),
        end_date: z.iso
          .date()
          .meta({ examples: ['2026-12-31'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/charts/totals_v2',
    sValidator(
      'header',
      z.object({
        'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    sValidator('json', z.object({})),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/charts/chart_summary_v2',
    sValidator(
      'header',
      z.object({
        'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    sValidator('json', z.object({})),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/charts/calculated_fields',
    sValidator(
      'header',
      z.object({
        'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    sValidator('json', z.object({})),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/client_gateway_tokens',
    sValidator(
      'query',
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
        index: z
          .string()
          .meta({ examples: ['user'] })
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [20] })
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [1] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/client_gateway_tokens',
    sValidator(
      'query',
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    sValidator('json', ClientGatewayTokenRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/client_gateway_tokens/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/client_gateway_tokens/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    sValidator('json', ClientGatewayTokenRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/client_gateway_tokens/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/client_gateway_tokens/:id/edit',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/client_gateway_tokens/create',
    sValidator(
      'query',
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/companies',
    sValidator(
      'query',
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [20] })
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [1] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/companies',
    sValidator(
      'query',
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/companies/create',
    sValidator(
      'query',
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/companies/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/companies/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    sValidator('json', CompanyRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/companies/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/companies/:id/edit',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/companies/:id/upload',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    sValidator(
      'form',
      z.object({
        _method: z
          .string()
          .meta({ examples: ['PUT'] })
          .exactOptional(),
        documents: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.file().meta({ description: 'Array of binary documents for upload' })),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/companies/:company/default',
    sValidator('param', z.object({ company: z.string() })),
    sValidator(
      'query',
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/companies/current',
    sValidator(
      'query',
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/company_gateways',
    sValidator(
      'query',
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [20] })
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        sort: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .meta({ examples: [['label|asc']] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/company_gateways',
    sValidator(
      'query',
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    sValidator('json', CompanyGatewaySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/company_gateways/create',
    sValidator(
      'query',
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/company_gateways/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/company_gateways/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    sValidator('json', CompanyGatewaySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/company_gateways/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/company_gateways/:id/edit',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/company_gateways/bulk',
    sValidator(
      'query',
      z.object({
        index: z
          .string()
          .meta({ examples: ['user'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    sValidator('json', GenericBulkActionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/company_ledger',
    sValidator(
      'query',
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/connected_account',
    sValidator(
      'query',
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
        include_static: z
          .string()
          .meta({ examples: ['include_static=true'] })
          .exactOptional(),
        clear_cache: z
          .string()
          .meta({ examples: ['clear_cache=true'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/designs',
    sValidator(
      'query',
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
        index: z
          .string()
          .meta({ examples: ['user'] })
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [20] })
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        sort: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .meta({ examples: [['name|asc']] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/designs',
    sValidator(
      'query',
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    sValidator('json', DesignSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/designs/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/designs/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    sValidator('json', DesignSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/designs/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/designs/:id/edit',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/designs/create',
    sValidator(
      'query',
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/designs/bulk',
    sValidator(
      'query',
      z.object({
        index: z
          .string()
          .meta({ examples: ['user'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    sValidator('json', GenericBulkActionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/documents',
    sValidator(
      'query',
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
        index: z
          .string()
          .meta({ examples: ['user'] })
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [20] })
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        sort: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .meta({ examples: [['created_at|desc']] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/emails',
    sValidator(
      'header',
      z.object({ 'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }) }),
    ),
    sValidator(
      'json',
      z.object({
        subject: z.string().meta({ description: 'The email subject' }).exactOptional(),
        body: z.string().meta({ description: 'The email body' }).exactOptional(),
        entity: z.string().meta({ description: 'The entity name' }),
        entity_id: z.string().meta({ description: 'The entity_id' }),
        cc_email: z
          .string()
          .meta({ description: "The email address of a user to be CC'd on the email" })
          .exactOptional(),
        template: z
          .enum([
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
          ])
          .meta({ description: 'The template required', examples: ['email_template_invoice'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/expense_categories',
    sValidator(
      'query',
      z.object({
        index: z
          .string()
          .meta({ examples: ['user'] })
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [20] })
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        sort: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .meta({ examples: [['name|asc']] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/expense_categories',
    sValidator(
      'query',
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    sValidator('json', ExpenseCategorySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/expense_categories/create',
    sValidator(
      'header',
      z.object({
        'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/expense_categories/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'header',
      z.object({
        'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/expense_categories/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'header',
      z.object({
        'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    sValidator('json', ExpenseCategorySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/expense_categories/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'header',
      z.object({
        'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/expense_categories/:id/edit',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'header',
      z.object({
        'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/expense_categories/bulk',
    sValidator(
      'query',
      z.object({
        index: z
          .string()
          .meta({ examples: ['user'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    sValidator('json', GenericBulkActionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/expenses',
    sValidator(
      'query',
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
        index: z
          .string()
          .meta({ examples: ['user'] })
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [20] })
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        sort: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .meta({ examples: [['date|desc', 'amount|asc']] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/expenses',
    sValidator(
      'query',
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    sValidator('json', ExpenseRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/expenses/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/expenses/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    sValidator('json', ExpenseRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/expenses/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/expenses/:id/edit',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/expenses/create',
    sValidator(
      'query',
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/expenses/bulk',
    sValidator(
      'query',
      z.object({
        index: z
          .string()
          .meta({ examples: ['user'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    sValidator('json', GenericBulkActionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/expenses/:id/upload',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    sValidator(
      'form',
      z.object({
        _method: z
          .string()
          .meta({ examples: ['PUT'] })
          .exactOptional(),
        documents: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.file().meta({ description: 'Array of binary documents for upload' })),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/export',
    sValidator(
      'header',
      z.object({ 'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/group_settings',
    sValidator(
      'query',
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [20] })
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        sort: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .meta({ examples: [['id|desc']] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/group_settings',
    sValidator(
      'query',
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    sValidator('json', GroupSettingSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/group_settings/create',
    sValidator(
      'query',
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/group_settings/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/group_settings/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    sValidator('json', GroupSettingSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/group_settings/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/group_settings/:id/edit',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/group_settings/bulk',
    sValidator(
      'query',
      z.object({
        index: z
          .string()
          .meta({ examples: ['user'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    sValidator('json', GenericBulkActionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/group_settings/:id/upload',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    sValidator(
      'form',
      z.object({
        _method: z
          .string()
          .meta({ examples: ['PUT'] })
          .exactOptional(),
        documents: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.file().meta({ description: 'Array of binary documents for upload' })),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/preimport',
    sValidator(
      'query',
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    sValidator(
      'form',
      z.object({
        import_type: z
          .string()
          .meta({ description: 'The type of import being performed', examples: ['invoice'] }),
        'files[invoice]': z.file().meta({ description: 'CSV file for invoices' }).exactOptional(),
        'files[client]': z.file().meta({ description: 'CSV file for clients' }).exactOptional(),
        'files[product]': z.file().meta({ description: 'CSV file for products' }).exactOptional(),
        'files[payment]': z.file().meta({ description: 'CSV file for payments' }).exactOptional(),
        'files[vendor]': z.file().meta({ description: 'CSV file for vendors' }).exactOptional(),
        'files[expense]': z.file().meta({ description: 'CSV file for expenses' }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/import',
    sValidator(
      'query',
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    sValidator(
      'json',
      z.object({
        hash: z
          .string()
          .meta({
            description: 'The unique file reference returned by the preimport endpoint.',
            examples: ['MvKeSwMnhAfgkzdYKgxM5ummxGbLIdNm'],
          }),
        import_type: z
          .string()
          .meta({ description: 'The source format of the import.', examples: ['csv'] }),
        skip_header: z
          .boolean()
          .default(true)
          .meta({
            description:
              'When true, the first row of the CSV is treated as a header row and skipped during import.',
            examples: [true],
          })
          .exactOptional(),
        column_map: z
          .record(
            z.string(),
            z.object({
              mapping: z
                .record(z.string(), z.string())
                .meta({
                  description:
                    'Maps CSV column indices (as string keys) to system field names from the `available` array. Use an empty string to skip a column.',
                  examples: [
                    {
                      '0': 'client.name',
                      '1': 'client.email',
                      '2': '',
                      '3': 'invoice.number',
                      '4': 'invoice.amount',
                    },
                  ],
                })
                .exactOptional(),
            }),
          )
          .meta({
            description:
              'An object keyed by entity type. Each entity contains a mapping of CSV column indices to system fields.',
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/import_json',
    sValidator(
      'header',
      z.object({ 'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/confirm_purchase',
    sValidator(
      'query',
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/process_webhook',
    sValidator(
      'query',
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/claim_license',
    sValidator('query', z.object({ license_key: z.string(), product_id: z.string() })),
    sValidator(
      'header',
      z.object({ 'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/logout',
    sValidator(
      'query',
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
        index: z
          .string()
          .meta({ examples: ['user'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/companies/purge/:company',
    sValidator('param', z.object({ company: z.string() })),
    sValidator(
      'header',
      z.object({
        'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/companies/purge_save_settings/:company',
    sValidator('param', z.object({ company: z.string() })),
    sValidator(
      'header',
      z.object({
        'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/one_time_token',
    sValidator(
      'header',
      z.object({ 'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }) }),
    ),
    sValidator(
      'json',
      z.object({
        context: z
          .string()
          .meta({
            description: 'What the token is for, stored with it and returned when it is redeemed',
          }),
        platform: z
          .enum(['flutter_native', 'flutter_web', 'react'])
          .nullable()
          .meta({ description: 'The client app requesting the token' })
          .exactOptional(),
        institution_id: z
          .string()
          .meta({ description: 'Bank institution id, for bank integration tokens' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/payment_terms',
    sValidator(
      'query',
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
        index: z
          .string()
          .meta({ examples: ['user'] })
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [20] })
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        sort: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .meta({ examples: [['number_of_days|asc']] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/payment_terms',
    sValidator(
      'query',
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    sValidator('json', PaymentTermSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/payment_terms/create',
    sValidator(
      'query',
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/payment_terms/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/payment_terms/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    sValidator('json', PaymentTermSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/payment_terms/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/payment_terms/:id/edit',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/payment_terms/bulk',
    sValidator(
      'query',
      z.object({
        index: z
          .string()
          .meta({ examples: ['user'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    sValidator('json', GenericBulkActionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/ping',
    sValidator(
      'header',
      z.object({ 'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/health_check',
    sValidator(
      'header',
      z.object({ 'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/last_error',
    sValidator(
      'header',
      z.object({
        'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/postmark_webhook',
    sValidator(
      'query',
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/preview',
    sValidator(
      'header',
      z.object({ 'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }) }),
    ),
    sValidator(
      'json',
      z.object({
        entity: z
          .enum(['invoice', 'quote', 'credit', 'recurring_invoice'])
          .meta({ description: 'The entity type to render' })
          .exactOptional(),
        entity_id: z
          .string()
          .meta({
            description:
              'The hashed id of the entity to render; -1 or absent renders a blank entity',
          })
          .exactOptional(),
        design: z
          .object({})
          .meta({
            description:
              'The design to render with, as stored on a Design (its design property holds body, header, footer, includes, product and task)',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/preview/purchase_order',
    sValidator(
      'header',
      z.object({ 'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }) }),
    ),
    sValidator(
      'json',
      z.object({
        entity: z
          .literal('purchase_order')
          .meta({ description: 'The entity type to render' })
          .exactOptional(),
        entity_id: z
          .string()
          .meta({
            description:
              'The hashed id of the purchase order to render; -1 or absent renders a blank entity',
          })
          .exactOptional(),
        design: z
          .object({})
          .meta({
            description:
              'The design to render with, as stored on a Design (its design property holds body, header, footer, includes, product and task)',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/recurring_expenses',
    sValidator(
      'query',
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
        index: z
          .string()
          .meta({ examples: ['user'] })
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [20] })
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        sort: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .meta({ examples: [['next_send_date|asc']] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/recurring_expenses',
    sValidator(
      'query',
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    sValidator('json', RecurringExpenseRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/recurring_expenses/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/recurring_expenses/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    sValidator('json', RecurringExpenseRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/recurring_expenses/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/recurring_expenses/:id/edit',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/recurring_expenses/create',
    sValidator(
      'query',
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/recurring_expenses/bulk',
    sValidator(
      'query',
      z.object({
        index: z
          .string()
          .meta({ examples: ['user'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    sValidator('json', GenericBulkActionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/recurring_expenses/:id/upload',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    sValidator(
      'form',
      z.object({
        _method: z
          .string()
          .meta({ examples: ['PUT'] })
          .exactOptional(),
        documents: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.file().meta({ description: 'Array of binary documents for upload' })),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/recurring_quotes',
    sValidator(
      'query',
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [20] })
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        sort: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .meta({ examples: [['number|asc']] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/recurring_quotes',
    sValidator(
      'query',
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    sValidator('json', RecurringQuoteSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/recurring_quotes/create',
    sValidator(
      'query',
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/recurring_quotes/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/recurring_quotes/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    sValidator('json', RecurringQuoteSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/recurring_quotes/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/recurring_quotes/:id/edit',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/recurring_quotes/:id/upload',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    sValidator(
      'form',
      z.object({
        _method: z
          .string()
          .meta({ examples: ['PUT'] })
          .exactOptional(),
        documents: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.file().meta({ description: 'Array of binary documents for upload' })),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/recurring_quotes/bulk',
    sValidator(
      'query',
      z.object({
        index: z
          .string()
          .meta({ examples: ['user'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    sValidator('json', GenericBulkActionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/reports/contacts',
    sValidator(
      'query',
      z.object({
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [20] })
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [1] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({ 'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }) }),
    ),
    sValidator('json', GenericReportSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/reports/clients',
    sValidator(
      'query',
      z.object({
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [20] })
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [1] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({ 'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }) }),
    ),
    sValidator('json', GenericReportSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/reports/credits',
    sValidator(
      'header',
      z.object({ 'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }) }),
    ),
    sValidator('json', GenericReportSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/reports/documents',
    sValidator(
      'query',
      z.object({
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [20] })
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [1] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({ 'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }) }),
    ),
    sValidator('json', GenericReportSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/reports/expenses',
    sValidator(
      'header',
      z.object({ 'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }) }),
    ),
    sValidator('json', GenericReportSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/reports/invoice_items',
    sValidator(
      'query',
      z.object({
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [20] })
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [1] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({ 'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }) }),
    ),
    sValidator('json', GenericReportSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/reports/invoices',
    sValidator(
      'query',
      z.object({
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [20] })
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [1] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({ 'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }) }),
    ),
    sValidator('json', GenericReportSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/reports/payments',
    sValidator(
      'query',
      z.object({
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [20] })
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [1] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({ 'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }) }),
    ),
    sValidator('json', GenericReportSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/reports/products',
    sValidator(
      'query',
      z.object({
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [20] })
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [1] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({ 'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }) }),
    ),
    sValidator('json', GenericReportSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/reports/product_sales',
    sValidator(
      'query',
      z.object({
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [20] })
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [1] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({ 'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }) }),
    ),
    sValidator('json', GenericReportSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/reports/profitloss',
    sValidator(
      'query',
      z.object({
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [20] })
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [1] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({ 'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }) }),
    ),
    sValidator('json', GenericReportSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/reports/quote_items',
    sValidator(
      'query',
      z.object({
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [20] })
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [1] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({ 'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }) }),
    ),
    sValidator('json', GenericReportSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/reports/quotes',
    sValidator(
      'query',
      z.object({
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [20] })
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [1] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({ 'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }) }),
    ),
    sValidator('json', GenericReportSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/reports/recurring_invoices',
    sValidator(
      'query',
      z.object({
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [20] })
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [1] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({ 'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }) }),
    ),
    sValidator('json', GenericReportSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/reports/tasks',
    sValidator(
      'query',
      z.object({
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [20] })
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [1] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({ 'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }) }),
    ),
    sValidator('json', GenericReportSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/reports/activities',
    sValidator(
      'header',
      z.object({ 'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }) }),
    ),
    sValidator('json', GenericReportSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/reports/client_contacts',
    sValidator(
      'header',
      z.object({ 'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }) }),
    ),
    sValidator('json', GenericReportSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/reports/ar_detail_report',
    sValidator(
      'header',
      z.object({ 'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }) }),
    ),
    sValidator('json', GenericReportSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/reports/ar_summary_report',
    sValidator(
      'header',
      z.object({ 'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }) }),
    ),
    sValidator('json', GenericReportSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/reports/client_balance_report',
    sValidator(
      'header',
      z.object({ 'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }) }),
    ),
    sValidator('json', GenericReportSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/reports/client_sales_report',
    sValidator(
      'header',
      z.object({ 'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }) }),
    ),
    sValidator('json', GenericReportSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/reports/tax_summary_report',
    sValidator(
      'header',
      z.object({ 'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }) }),
    ),
    sValidator('json', GenericReportSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/reports/tax_period_report',
    sValidator(
      'header',
      z.object({ 'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }) }),
    ),
    sValidator('json', GenericReportSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/reports/user_sales_report',
    sValidator(
      'header',
      z.object({ 'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }) }),
    ),
    sValidator('json', GenericReportSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/reports/projects',
    sValidator(
      'header',
      z.object({ 'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }) }),
    ),
    sValidator('json', GenericReportSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/reports/preview/:hash',
    sValidator('param', z.object({ hash: z.string() })),
    sValidator(
      'header',
      z.object({
        'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    sValidator('json', z.object({})),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/exports/preview/:hash',
    sValidator('param', z.object({ hash: z.string() })),
    sValidator(
      'header',
      z.object({
        'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    sValidator('json', z.object({})),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/self-update',
    sValidator(
      'query',
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
        'x-api-password': z.string().meta({ examples: ['supersecretpassword'] }),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/self-update/check_version',
    sValidator(
      'header',
      z.object({
        'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/statics',
    sValidator(
      'query',
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/subscriptions',
    sValidator(
      'query',
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [20] })
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        sort: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .meta({ examples: [['created_at|desc']] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/subscriptions',
    sValidator(
      'query',
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    sValidator('json', SubscriptionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/subscriptions/create',
    sValidator(
      'query',
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/subscriptions/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/subscriptions/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    sValidator('json', SubscriptionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/subscriptions/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/subscriptions/:id/edit',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/subscriptions/bulk',
    sValidator(
      'query',
      z.object({
        index: z
          .string()
          .meta({ examples: ['user'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    sValidator('json', GenericBulkActionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/scheduler',
    sValidator(
      'header',
      z.object({
        'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/support/messages/send',
    sValidator(
      'header',
      z.object({
        'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    sValidator(
      'json',
      z.object({
        message: z.string().meta({ description: 'The support message' }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/system_logs',
    sValidator(
      'query',
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [20] })
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        sort: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .meta({ examples: [['created_at|desc']] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/system_logs/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/task_schedulers',
    sValidator(
      'header',
      z.object({ 'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/task_schedulers',
    sValidator(
      'header',
      z.object({
        'x-api-secret': z
          .string()
          .meta({ examples: ['password'] })
          .exactOptional(),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    sValidator('json', TaskSchedulerSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/task_schedulers/create',
    sValidator(
      'query',
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [20] })
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [1] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/task_schedulers/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'header',
      z.object({ 'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/task_schedulers/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'header',
      z.object({
        'x-api-secret': z
          .string()
          .meta({ examples: ['password'] })
          .exactOptional(),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    sValidator('json', TaskSchedulerSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/task_schedulers/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'header',
      z.object({ 'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/task_schedulers/:id/edit',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'header',
      z.object({ 'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/task_schedulers/bulk',
    sValidator(
      'query',
      z.object({
        index: z
          .string()
          .meta({ examples: ['user'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    sValidator('json', GenericBulkActionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/task_statuses',
    sValidator(
      'query',
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
        index: z
          .string()
          .meta({ examples: ['user'] })
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [20] })
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        sort: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .meta({ examples: [['sort_order|asc']] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/task_statuses',
    sValidator(
      'query',
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    sValidator('json', TaskStatusSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/task_statuses/create',
    sValidator(
      'query',
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/task_statuses/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/task_statuses/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    sValidator('json', TaskStatusSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/task_statuses/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/task_statuses/:id/edit',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/task_statuses/bulk',
    sValidator(
      'query',
      z.object({
        index: z
          .string()
          .meta({ examples: ['user'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    sValidator('json', GenericBulkActionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/tax_rates',
    sValidator(
      'query',
      z.object({
        index: z
          .string()
          .meta({ examples: ['user'] })
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [20] })
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        sort: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .meta({ examples: [['name|asc']] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/tax_rates',
    sValidator(
      'header',
      z.object({
        'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    sValidator('json', TaxRateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/tax_rates/create',
    sValidator(
      'header',
      z.object({
        'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/tax_rates/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'header',
      z.object({
        'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/tax_rates/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'header',
      z.object({
        'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    sValidator('json', TaxRateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/tax_rates/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'header',
      z.object({
        'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/tax_rates/:id/edit',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'header',
      z.object({
        'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/tax_rates/bulk',
    sValidator(
      'query',
      z.object({
        index: z
          .string()
          .meta({ examples: ['user'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    sValidator('json', GenericBulkActionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/templates',
    sValidator(
      'query',
      z.object({
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [20] })
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [1] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({ 'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }) }),
    ),
    sValidator(
      'json',
      z.object({
        subject: z.string().meta({ description: 'The email template subject' }).exactOptional(),
        body: z.string().meta({ description: 'The email template body' }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/templates/preview/:hash',
    sValidator('param', z.object({ hash: z.string() })),
    sValidator(
      'header',
      z.object({
        'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    sValidator('json', z.object({})),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/search',
    sValidator(
      'header',
      z.object({
        'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    sValidator('json', z.object({})),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/tokens',
    sValidator(
      'query',
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
        index: z
          .string()
          .meta({ examples: ['user'] })
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [20] })
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        sort: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .meta({ examples: [['name|asc']] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/tokens',
    sValidator(
      'query',
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    sValidator('json', CompanyTokenSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/tokens/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/tokens/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    sValidator('json', CompanyTokenSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/tokens/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/tokens/:id/edit',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/tokens/create',
    sValidator(
      'query',
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/tokens/bulk',
    sValidator(
      'query',
      z.object({
        index: z
          .string()
          .meta({ examples: ['user'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    sValidator('json', GenericBulkActionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/users',
    sValidator(
      'query',
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [20] })
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        sort: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .meta({ examples: [['first_name|asc', 'email|asc']] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/users',
    sValidator(
      'query',
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    sValidator('json', UserRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/users/create',
    sValidator(
      'query',
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/users/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/users/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    sValidator('json', UserRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/users/bulk',
    sValidator(
      'query',
      z.object({
        index: z
          .string()
          .meta({ examples: ['user'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    sValidator('json', GenericBulkActionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/users/:user/detach_from_company',
    sValidator('param', z.object({ user: z.string() })),
    sValidator(
      'query',
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/users/:user/invite',
    sValidator('param', z.object({ user: z.string() })),
    sValidator(
      'query',
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/user/:user/reconfirm',
    sValidator('param', z.object({ user: z.string() })),
    sValidator(
      'query',
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/webhooks',
    sValidator(
      'query',
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
        index: z
          .string()
          .meta({ examples: ['user'] })
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [20] })
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        sort: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .meta({ examples: [['created_at|desc']] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/webhooks',
    sValidator(
      'query',
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    sValidator('json', WebhookSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/webhooks/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/webhooks/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    sValidator('json', WebhookSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/webhooks/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/webhooks/:id/edit',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/webhooks/create',
    sValidator(
      'query',
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/webhooks/bulk',
    sValidator(
      'query',
      z.object({
        index: z
          .string()
          .meta({ examples: ['user'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    sValidator('json', GenericBulkActionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/reports/vendors',
    sValidator(
      'header',
      z.object({
        'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    sValidator(
      'json',
      z.object({
        date_range: z.string().exactOptional(),
        report_keys: z.array(z.object({})).exactOptional(),
        send_email: z.boolean().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/reports/purchase_orders',
    sValidator(
      'header',
      z.object({
        'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    sValidator(
      'json',
      z.object({
        date_range: z.string().exactOptional(),
        report_keys: z.array(z.object({})).exactOptional(),
        send_email: z.boolean().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/reports/purchase_order_items',
    sValidator(
      'header',
      z.object({
        'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    sValidator(
      'json',
      z.object({
        date_range: z.string().exactOptional(),
        report_keys: z.array(z.object({})).exactOptional(),
        send_email: z.boolean().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/reports/recurring_invoice_items',
    sValidator(
      'header',
      z.object({
        'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    sValidator(
      'json',
      z.object({
        date_range: z.string().exactOptional(),
        report_keys: z.array(z.object({})).exactOptional(),
        send_email: z.boolean().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/reports/locations',
    sValidator(
      'header',
      z.object({
        'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    sValidator(
      'json',
      z.object({
        date_range: z.string().exactOptional(),
        report_keys: z.array(z.object({})).exactOptional(),
        send_email: z.boolean().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/reports/client_locations',
    sValidator(
      'header',
      z.object({
        'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    sValidator(
      'json',
      z.object({
        date_range: z.string().exactOptional(),
        report_keys: z.array(z.object({})).exactOptional(),
        send_email: z.boolean().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/subscriptions/steps',
    sValidator(
      'header',
      z.object({
        'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/refresh_react',
    sValidator(
      'header',
      z.object({
        'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    sValidator(
      'json',
      z.object({ created_at: z.int().exactOptional(), updated_at: z.int().exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/login/precheck',
    sValidator(
      'header',
      z.object({
        'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    sValidator('json', z.object({ email: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/company_gateways/:company_gateway/clone',
    sValidator('param', z.object({ company_gateway: z.string() })),
    sValidator(
      'header',
      z.object({
        'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/webhooks/:webhook/retry',
    sValidator('param', z.object({ webhook: z.string() })),
    sValidator(
      'header',
      z.object({
        'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    sValidator(
      'json',
      z.object({ entity: z.string().exactOptional(), entity_id: z.string().exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/filters/:entity',
    sValidator('param', z.object({ entity: z.string() })),
    sValidator(
      'header',
      z.object({
        'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/live_preview',
    sValidator(
      'header',
      z.object({
        'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    sValidator(
      'json',
      z.object({
        entity: z.string().exactOptional(),
        entity_id: z.string().exactOptional(),
        client_id: z.string().exactOptional(),
        line_items: z
          .array(
            z.object({
              product_key: z.string().exactOptional(),
              notes: z.string().exactOptional(),
              cost: z.int().exactOptional(),
              quantity: z.int().exactOptional(),
            }),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/companies/:company/logo',
    sValidator('param', z.object({ company: z.string() })),
    sValidator(
      'header',
      z.object({
        'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/documents/:document/download',
    sValidator('param', z.object({ document: z.string() })),
    sValidator(
      'header',
      z.object({
        'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/company_users/:user',
    sValidator('param', z.object({ user: z.string() })),
    sValidator(
      'header',
      z.object({
        'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    sValidator(
      'json',
      z.object({
        company_user: z
          .object({
            notifications: z.object({ email: z.array(z.string()).exactOptional() }).exactOptional(),
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/company_users/:user/flutter_settings',
    sValidator('param', z.object({ user: z.string() })),
    sValidator(
      'query',
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    sValidator(
      'json',
      z.object({
        flutter_settings: z
          .any()
          .meta({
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/credits',
    sValidator(
      'query',
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
        index: z
          .string()
          .meta({ examples: ['user'] })
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [20] })
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        sort: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .meta({ examples: [['number|asc', 'balance|desc']] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/credits',
    sValidator(
      'query',
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    sValidator('json', CreditRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/credits/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/credits/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    sValidator('json', CreditRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/credits/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/credits/:id/edit',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/credits/create',
    sValidator(
      'query',
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/credits/bulk',
    sValidator(
      'query',
      z.object({
        index: z
          .string()
          .meta({ examples: ['user'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    sValidator('json', GenericBulkActionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/credit/:invitation_key/download',
    sValidator('param', z.object({ invitation_key: z.string() })),
    sValidator(
      'query',
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/credits/:id/upload',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    sValidator(
      'form',
      z.object({
        _method: z
          .string()
          .meta({ examples: ['PUT'] })
          .exactOptional(),
        documents: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.file().meta({ description: 'Array of binary documents for upload' })),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/credits/:credit/:action',
    sValidator(
      'param',
      z.object({
        credit: z.string(),
        action: z.enum([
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
      z.object({
        'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/documents/:document',
    sValidator('param', z.object({ document: z.string() })),
    sValidator(
      'header',
      z.object({
        'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/documents/:document',
    sValidator('param', z.object({ document: z.string() })),
    sValidator(
      'header',
      z.object({
        'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    sValidator('json', DocumentUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/documents/:document',
    sValidator('param', z.object({ document: z.string() })),
    sValidator(
      'header',
      z.object({
        'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/documents/:document/edit',
    sValidator('param', z.object({ document: z.string() })),
    sValidator(
      'header',
      z.object({
        'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/documents/bulk',
    sValidator(
      'header',
      z.object({
        'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    sValidator('json', DocumentBulkRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/tags',
    sValidator(
      'query',
      z.object({
        index: z
          .string()
          .meta({ examples: ['user'] })
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [20] })
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        entity_type: z.enum(['task', 'project']),
        filter: z.string().exactOptional(),
        sort: z.string().exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/tags',
    sValidator(
      'header',
      z.object({
        'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    sValidator('json', TagRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/tags/create',
    sValidator(
      'header',
      z.object({
        'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/tags/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'header',
      z.object({
        'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/tags/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'header',
      z.object({
        'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    sValidator(
      'json',
      z.object({
        name: z
          .string()
          .max(191)
          .meta({ examples: ['High priority'] })
          .exactOptional(),
        color: z
          .string()
          .regex(/^#(?:[0-9a-fA-F]{3}){1,2}$/)
          .nullable()
          .meta({ examples: ['#FF5500'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/tags/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'header',
      z.object({
        'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/tags/:id/edit',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'header',
      z.object({
        'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/tags/bulk',
    sValidator('query', z.object({ action: z.enum(['archive', 'restore', 'delete']) })),
    sValidator(
      'header',
      z.object({
        'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    sValidator('json', TagBulkActionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/locations',
    sValidator(
      'query',
      z.object({
        index: z
          .string()
          .meta({ examples: ['user'] })
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [20] })
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        sort: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .meta({ examples: [['name|desc']] })
          .exactOptional(),
        name: z.string().exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/locations',
    sValidator(
      'query',
      z.object({
        index: z
          .string()
          .meta({ examples: ['user'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    sValidator('json', LocationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/locations/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        index: z
          .string()
          .meta({ examples: ['user'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/locations/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        index: z
          .string()
          .meta({ examples: ['user'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    sValidator('json', LocationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/locations/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'header',
      z.object({
        'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/locations/:id/edit',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        index: z
          .string()
          .meta({ examples: ['user'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/locations/create',
    sValidator(
      'query',
      z.object({
        index: z
          .string()
          .meta({ examples: ['user'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/locations/bulk',
    sValidator(
      'query',
      z.object({
        index: z
          .string()
          .meta({ examples: ['user'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    sValidator('json', GenericBulkActionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/recurring_invoices',
    sValidator(
      'query',
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
        index: z
          .string()
          .meta({ examples: ['user'] })
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [20] })
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        sort: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .meta({ examples: [['number|asc', 'next_send_date|desc']] })
          .exactOptional(),
        client_id: z.string().exactOptional(),
        created_at: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        updated_at: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        is_deleted: z.stringbool().exactOptional(),
        filter_deleted_clients: z.string().exactOptional(),
        vendor_id: z.string().exactOptional(),
        filter: z.string().exactOptional(),
        client_status: z.string().exactOptional(),
        number: z.string().exactOptional(),
        product_key: z.string().exactOptional(),
        next_send_between: z.string().exactOptional(),
        frequency_id: z.string().exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/recurring_invoices',
    sValidator(
      'query',
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    sValidator('json', RecurringInvoiceRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/recurring_invoices/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/recurring_invoices/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    sValidator('json', RecurringInvoiceRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/recurring_invoices/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/recurring_invoices/:id/edit',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/recurring_invoices/create',
    sValidator(
      'query',
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/recurring_invoices/bulk',
    sValidator(
      'query',
      z.object({
        index: z
          .string()
          .meta({ examples: ['user'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    sValidator(
      'json',
      z
        .object({
          action: z
            .string()
            .meta({
              description:
                'The action to be performed, options include:  \n- `start`  \n  Starts (or restarts) the recurring invoice. **note** if the recurring invoice has been stopped for a long time, it will attempt to catch back up firing a new Invoice every hour per interval that has been missed.  \n  If you do not wish to have the recurring invoice catch up, you should set the next_send_date to the correct date you wish the recurring invoice to commence from.\n- `stop`  \n  Stops the recurring invoice. \n- `send_now`  \n  Force sends the recurring invoice - this option is only available when the recurring invoice is in a draft state.  \n- `restore`  \n  Restores the recurring invoice from an archived or deleted state.\n- `archive`  \n  Archives the recurring invoice. The recurring invoice will not fire in this state.\n- `delete`  \n  Deletes a recurring invoice.  \n',
            })
            .exactOptional(),
          ids: z
            .array(
              z
                .string()
                .meta({
                  description:
                    "Array of hashed IDs to be bulk 'actioned - ['D2J234DFA','D2J234DFA','D2J234DFA']",
                }),
            )
            .exactOptional(),
        })
        .meta({ examples: [{ action: 'start', ids: ['D2J234DFA', 'D2J234DFA', 'D2J234DFA'] }] }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/recurring_invoices/:id/upload',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    sValidator(
      'form',
      z.object({
        _method: z
          .string()
          .meta({ examples: ['PUT'] })
          .exactOptional(),
        documents: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.file().meta({ description: 'Array of binary documents for upload' })),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/tasks',
    sValidator(
      'query',
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
        index: z
          .string()
          .meta({ examples: ['user'] })
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [20] })
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        sort: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .meta({ examples: [['due_date|asc', 'id|desc']] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/tasks',
    sValidator(
      'query',
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    sValidator('json', TaskRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/tasks/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/tasks/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    sValidator('json', TaskRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/tasks/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/tasks/:id/edit',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/tasks/create',
    sValidator(
      'query',
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/tasks/bulk',
    sValidator(
      'query',
      z.object({
        index: z
          .string()
          .meta({ examples: ['user'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    sValidator('json', GenericBulkActionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/tasks/:id/upload',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    sValidator(
      'form',
      z.object({
        _method: z
          .string()
          .meta({ examples: ['PUT'] })
          .exactOptional(),
        documents: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.file().meta({ description: 'Array of binary documents for upload' })),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/tasks/sort',
    sValidator(
      'query',
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    sValidator('json', TaskSortRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/designs/set/default',
    sValidator(
      'header',
      z.object({
        'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    sValidator('json', DesignDefaultRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/quotes',
    sValidator(
      'query',
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
        index: z
          .string()
          .meta({ examples: ['user'] })
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [20] })
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        sort: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .meta({ examples: [['number|asc', 'id|desc']] })
          .exactOptional(),
        status: z.string().exactOptional(),
        client_id: z.string().exactOptional(),
        created_at: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        updated_at: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        is_deleted: z.stringbool().exactOptional(),
        filter_deleted_clients: z.string().exactOptional(),
        vendor_id: z.string().exactOptional(),
        filter: z.string().exactOptional(),
        client_status: z.string().exactOptional(),
        number: z.string().exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/quotes',
    sValidator(
      'query',
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    sValidator('json', QuoteRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/quotes/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/quotes/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    sValidator('json', QuoteRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/quotes/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/quotes/:id/edit',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/quotes/create',
    sValidator(
      'query',
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/quotes/bulk',
    sValidator(
      'query',
      z.object({
        index: z
          .string()
          .meta({ examples: ['user'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    sValidator(
      'json',
      z
        .object({
          action: z
            .string()
            .meta({
              description:
                'The action to be performed, options include:  \n- `approve`  \n  Bulk approve an array of quotes  \n- `convert`  \n  Bulk convert an array of quotes to invoices  \n- `send_email`  \n  Bulk send an array of quotes as emails  \n- `mark_sent`  \n  Bulk mark an array of quotes as sent  \n- `restore`  \n  Restores an array of quotes  \n- `delete`  \n  Deletes an array of invoices  \n- `archive`  \n  Archives an array of invoices  \n',
            })
            .exactOptional(),
          ids: z
            .array(
              z
                .string()
                .meta({
                  description:
                    "Array of hashed IDs to be bulk 'actioned - ['D2J234DFA','D2J234DFA','D2J234DFA']",
                }),
            )
            .exactOptional(),
        })
        .meta({ examples: [{ action: 'convert', ids: ['D2J234DFA', 'D2J234DFA', 'D2J234DFA'] }] }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/quotes/:id/:action',
    sValidator('param', z.object({ id: z.string(), action: z.string() })),
    sValidator(
      'query',
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/quote/:invitation_key/download',
    sValidator('param', z.object({ invitation_key: z.string() })),
    sValidator(
      'query',
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/quotes/:id/upload',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    sValidator(
      'form',
      z.object({
        _method: z
          .string()
          .meta({ examples: ['PUT'] })
          .exactOptional(),
        documents: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.file().meta({ description: 'Array of binary documents for upload' })),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/invoices',
    sValidator(
      'query',
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
        index: z
          .string()
          .meta({ examples: ['user'] })
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [20] })
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        sort: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .meta({ examples: [['number|asc', 'balance|desc']] })
          .exactOptional(),
        status: z.string().exactOptional(),
        client_id: z.string().exactOptional(),
        created_at: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        updated_at: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        is_deleted: z.stringbool().exactOptional(),
        filter_deleted_clients: z.string().exactOptional(),
        vendor_id: z.string().exactOptional(),
        client_status: z.string().exactOptional(),
        number: z.string().exactOptional(),
        filter: z.string().exactOptional(),
        without_deleted_clients: z.string().exactOptional(),
        overdue: z.string().exactOptional(),
        payable: z.string().exactOptional(),
        private_notes: z.string().exactOptional(),
        date: z.string().exactOptional(),
        date_range: z.string().exactOptional(),
        status_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/invoices',
    sValidator(
      'query',
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    sValidator('json', InvoiceRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/invoices/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/invoices/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    sValidator('json', InvoiceRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/invoices/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/invoices/:id/edit',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v1/invoices/create', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/v1/invoices/bulk',
    sValidator(
      'query',
      z.object({
        index: z
          .string()
          .meta({ examples: ['user'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    sValidator(
      'json',
      z
        .object({
          email_type: z
            .string()
            .meta({
              description:
                'The email type to be sent, when bulk emailing invoices options include:\n- `invoice` (default)\n- `quote`\n- `credit`\n- `payment`\n- `payment_partial`\n- `statement`\n- `reminder1`\n- `reminder2`\n- `reminder3`\n- `reminder_endless`\n- `custom1`\n- `custom2`\n- `custom3`\n- `purchase_order`\n- `email_quote_template_reminder1`\n',
            })
            .exactOptional(),
          action: z
            .string()
            .meta({
              description:
                'The action to be performed, options include:  \n- `bulk_download`  \n  Bulk download an array of invoice PDFs (These are sent to the admin via email.)  \n- `download`  \n  Download a single PDF. (Returns a single PDF object)  \n- `bulk_print`  \n  Merges an array of Invoice PDFs for easy one click printing.  \n- `auto_bill`  \n  Attempts to automatically bill the invoices with the payment method on file.  \n- `clone_to_invoice`  \n  Returns a clone of the invoice.  \n- `clone_to_quote`  \n  Returns a quote cloned using the properties of the given invoice.  \n- `mark_paid`  \n  Marks an array of invoices as paid.  \n- `mark_sent`  \n  Marks an array of invoices as sent.  \n- `restore`  \n  Restores an array of invoices  \n- `delete`  \n  Deletes an array of invoices  \n- `archive`  \n  Archives an array of invoices  \n- `cancel`  \n  Cancels an array of invoices  \n- `email`  \n  Emails an array of invoices  \n- `send_email`  \n  Emails an array of invoices. Requires additional properties to be sent. `email_type`  \n',
            })
            .exactOptional(),
          ids: z
            .array(
              z
                .string()
                .meta({
                  description:
                    "Array of hashed IDs to be bulk 'actioned - ['D2J234DFA','D2J234DFA','D2J234DFA']",
                }),
            )
            .exactOptional(),
        })
        .meta({
          examples: [{ action: 'bulk_download', ids: ['D2J234DFA', 'D2J234DFA', 'D2J234DFA'] }],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/invoices/:id/:action',
    sValidator('param', z.object({ id: z.string(), action: z.string() })),
    sValidator(
      'query',
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/invoice/:invitation_key/download',
    sValidator('param', z.object({ invitation_key: z.string() })),
    sValidator(
      'query',
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/invoices/:id/download',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'header',
      z.object({
        'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/invoices/:id/delivery_note',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/invoices/:id/upload',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    sValidator(
      'form',
      z.object({
        _method: z
          .string()
          .meta({ examples: ['PUT'] })
          .exactOptional(),
        documents: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.file().meta({ description: 'Array of binary documents for upload' })),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/invoices/:invoice/payment_schedule',
    sValidator('param', z.object({ invoice: z.string() })),
    sValidator(
      'header',
      z.object({
        'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    sValidator('json', InvoicePaymentScheduleRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/invoices/:invoice/payment_schedule',
    sValidator('param', z.object({ invoice: z.string() })),
    sValidator(
      'header',
      z.object({
        'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/invoices/update_reminders',
    sValidator(
      'header',
      z.object({
        'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/projects',
    sValidator(
      'query',
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
        index: z
          .string()
          .meta({ examples: ['user'] })
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [20] })
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        sort: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .meta({ examples: [['name|asc', 'due_date|desc']] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/projects',
    sValidator(
      'query',
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    sValidator('json', ProjectRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/projects/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/projects/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    sValidator('json', ProjectRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/projects/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/projects/:id/edit',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/projects/create',
    sValidator(
      'query',
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/projects/bulk',
    sValidator(
      'query',
      z.object({
        index: z
          .string()
          .meta({ examples: ['user'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    sValidator('json', GenericBulkActionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/projects/:id/upload',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    sValidator(
      'form',
      z.object({
        _method: z
          .string()
          .meta({ examples: ['PUT'] })
          .exactOptional(),
        documents: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.file().meta({ description: 'Array of binary documents for upload' })),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/vendors',
    sValidator(
      'query',
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
        index: z
          .string()
          .meta({ examples: ['user'] })
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [20] })
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        sort: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .meta({ examples: [['name|asc', 'id|desc']] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/vendors',
    sValidator(
      'query',
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    sValidator('json', VendorRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/vendors/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/vendors/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    sValidator('json', VendorRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/vendors/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/vendors/:id/edit',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/vendors/create',
    sValidator(
      'query',
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/vendors/bulk',
    sValidator(
      'query',
      z.object({
        index: z
          .string()
          .meta({ examples: ['user'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    sValidator('json', GenericBulkActionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/vendors/:id/upload',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    sValidator(
      'form',
      z.object({
        _method: z
          .string()
          .meta({ examples: ['PUT'] })
          .exactOptional(),
        documents: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.file().meta({ description: 'Array of binary documents for upload' })),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/payments',
    sValidator(
      'query',
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
        index: z
          .string()
          .meta({ examples: ['user'] })
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [20] })
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        sort: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .meta({ examples: [['date|desc', 'amount|asc']] })
          .exactOptional(),
        status: z.string().exactOptional(),
        client_id: z.string().exactOptional(),
        created_at: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        updated_at: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        is_deleted: z.stringbool().exactOptional(),
        filter_deleted_clients: z.string().exactOptional(),
        vendor_id: z.string().exactOptional(),
        filter: z.string().exactOptional(),
        number: z.string().exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/payments',
    sValidator(
      'query',
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
        email_receipt: z.stringbool().exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    sValidator('json', PaymentRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/payments/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/payments/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    sValidator('json', PaymentRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/payments/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/payments/:id/edit',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/payments/create',
    sValidator(
      'query',
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/payments/refund',
    sValidator(
      'query',
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    sValidator('json', PaymentSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/payments/bulk',
    sValidator(
      'query',
      z.object({
        index: z
          .string()
          .meta({ examples: ['user'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    sValidator('json', GenericBulkActionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/payments/:id/upload',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    sValidator(
      'form',
      z.object({
        _method: z
          .string()
          .meta({ examples: ['PUT'] })
          .exactOptional(),
        documents: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.file().meta({ description: 'Array of binary documents for upload' })),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/emails/clientHistory/:client',
    sValidator('param', z.object({ client: z.string() })),
    sValidator(
      'header',
      z.object({
        'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/emails/entityHistory',
    sValidator(
      'header',
      z.object({
        'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    sValidator('json', EntityEmailHistoryRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/clients',
    sValidator(
      'query',
      z.object({
        include: z.string().exactOptional(),
        index: z
          .string()
          .meta({ examples: ['user'] })
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [20] })
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        sort: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .meta({ examples: [['name|desc', 'balance|asc']] })
          .exactOptional(),
        status: z.string().exactOptional(),
        created_at: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        updated_at: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        is_deleted: z.stringbool().exactOptional(),
        filter_deleted_clients: z.string().exactOptional(),
        name: z.string().exactOptional(),
        balance: z.string().exactOptional(),
        between_balance: z.string().exactOptional(),
        email: z.string().exactOptional(),
        id_number: z.string().exactOptional(),
        number: z.string().exactOptional(),
        filter: z.string().exactOptional(),
        group: z.string().exactOptional(),
        client_id: z.string().exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/clients',
    sValidator(
      'query',
      z.object({
        index: z
          .string()
          .meta({ examples: ['user'] })
          .exactOptional(),
        include: z.string().exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    sValidator('json', ClientRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/clients/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        index: z
          .string()
          .meta({ examples: ['user'] })
          .exactOptional(),
        include: z.string().exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/clients/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        index: z
          .string()
          .meta({ examples: ['user'] })
          .exactOptional(),
        include: z.string().exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    sValidator('json', ClientRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/clients/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        index: z
          .string()
          .meta({ examples: ['user'] })
          .exactOptional(),
        include: z.string().exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/clients/:id/edit',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        index: z
          .string()
          .meta({ examples: ['user'] })
          .exactOptional(),
        include: z.string().exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/clients/create',
    sValidator(
      'query',
      z.object({
        index: z
          .string()
          .meta({ examples: ['user'] })
          .exactOptional(),
        include: z.string().exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/clients/bulk',
    sValidator(
      'query',
      z.object({
        index: z
          .string()
          .meta({ examples: ['user'] })
          .exactOptional(),
        include: z.string().exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    sValidator('json', GenericBulkActionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/clients/:id/upload',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        index: z
          .string()
          .meta({ examples: ['user'] })
          .exactOptional(),
        include: z.string().exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    sValidator(
      'form',
      z.object({
        _method: z
          .string()
          .meta({ examples: ['POST'] })
          .exactOptional(),
        'documents[]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.file().meta({ description: 'The file contents' })),
          )
          .meta({
            description:
              "Array of files to upload. The files should be sent with the key name 'documents[]'.\n\nSupported file types:\n- PDF (.pdf)\n- Word (.doc, .docx)\n- Excel (.xls, .xlsx)\n- Images (.jpg, .jpeg, .png)\n- Text (.txt)\n\nMaximum file size: 20MB per file\n",
            examples: [['@/path/to/document.pdf']],
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/clients/:id/purge',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'header',
      z.object({
        'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
        'x-api-password': z.string().meta({ examples: ['supersecretpassword'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/clients/:id/:mergeable_client_hashed_id/merge',
    sValidator('param', z.object({ id: z.string(), mergeable_client_hashed_id: z.string() })),
    sValidator(
      'query',
      z.object({
        index: z
          .string()
          .meta({ examples: ['user'] })
          .exactOptional(),
        include: z.string().exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
        'x-api-password': z.string().meta({ examples: ['supersecretpassword'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/client_statement',
    sValidator(
      'query',
      z.object({
        index: z
          .string()
          .meta({ examples: ['user'] })
          .exactOptional(),
        include: z.string().exactOptional(),
        send_email: z.stringbool().default(false).exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    sValidator(
      'json',
      z.object({
        start_date: z
          .string()
          .meta({ description: 'The start date of the statement period - format Y-m-d' })
          .exactOptional(),
        end_date: z
          .string()
          .meta({ description: 'The start date of the statement period - format Y-m-d' })
          .exactOptional(),
        client_id: z.string().meta({ description: 'The hashed ID of the client' }).exactOptional(),
        show_payments_table: z
          .boolean()
          .meta({ description: 'Flag which determines if the payments table is shown' })
          .exactOptional(),
        show_credits_table: z
          .boolean()
          .meta({ description: 'Flag which determines if the credits table is shown' })
          .exactOptional(),
        show_aging_table: z
          .boolean()
          .meta({ description: 'Flag which determines if the aging table is shown' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/reactivate_email/:bounce_id',
    sValidator('param', z.object({ bounce_id: z.string() })),
    sValidator(
      'query',
      z.object({
        index: z
          .string()
          .meta({ examples: ['user'] })
          .exactOptional(),
        include: z.string().exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/clients/:client/updateTaxData',
    sValidator('param', z.object({ client: z.string() })),
    sValidator(
      'query',
      z.object({
        index: z
          .string()
          .meta({ examples: ['user'] })
          .exactOptional(),
        include: z.string().exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/clients/:client/documents',
    sValidator('param', z.object({ client: z.string() })),
    sValidator(
      'query',
      z.object({
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [20] })
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        filter: z.string().exactOptional(),
        sort: z.string().exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/clients/:client/show_settings',
    sValidator('param', z.object({ client: z.string() })),
    sValidator(
      'header',
      z.object({
        'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/clients/:client/vat_status',
    sValidator('param', z.object({ client: z.string() })),
    sValidator(
      'header',
      z.object({
        'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/purchase_orders',
    sValidator(
      'query',
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
        index: z
          .string()
          .meta({ examples: ['user'] })
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [20] })
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        sort: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .meta({ examples: [['number|asc', 'date|desc']] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/purchase_orders',
    sValidator(
      'query',
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    sValidator('json', PurchaseOrderRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/purchase_orders/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/purchase_orders/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    sValidator('json', PurchaseOrderRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/purchase_orders/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/purchase_orders/:id/edit',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/purchase_orders/create',
    sValidator(
      'query',
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/purchase_orders/bulk',
    sValidator(
      'query',
      z.object({
        index: z
          .string()
          .meta({ examples: ['user'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    sValidator('json', GenericBulkActionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/purchase_orders/:id/:action',
    sValidator('param', z.object({ id: z.string(), action: z.string() })),
    sValidator(
      'query',
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/purchase_orders/:id/upload',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    sValidator(
      'form',
      z.object({
        _method: z
          .string()
          .meta({ examples: ['PUT'] })
          .exactOptional(),
        documents: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.file().meta({ description: 'Array of binary documents for upload' })),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/purchase_order/:invitation_key/download',
    sValidator('param', z.object({ invitation_key: z.string() })),
    sValidator(
      'query',
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/charts/chart_summary',
    sValidator(
      'header',
      z.object({
        'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    sValidator('json', ChartDateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/charts/entity_totals',
    sValidator(
      'header',
      z.object({
        'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    sValidator(
      'json',
      z.object({
        entity: z
          .enum([
            'clients',
            'invoices',
            'quotes',
            'credits',
            'payments',
            'recurring_invoices',
            'purchase_orders',
            'expenses',
            'recurring_expenses',
          ])
          .meta({
            description:
              'clients: balance. invoices: balance of sent and partial invoices. quotes: amount of sent and approved quotes that are not converted or expired. credits: balance of sent and partial credits. payments: unapplied amount, less refunds of it, of completed and partially refunded payments. recurring_invoices: amount of active recurring invoices. purchase_orders: balance of sent and accepted purchase orders. expenses: amount with exclusive taxes of expenses to be invoiced that are not invoiced. recurring_expenses: amount with exclusive taxes of active recurring expenses with cycles remaining.',
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/charts/analytics_summary',
    sValidator(
      'header',
      z.object({
        'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    sValidator('json', ChartDateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/charts/analytics_totals',
    sValidator(
      'header',
      z.object({
        'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    sValidator('json', ChartDateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/charts/cashflow_forecast',
    sValidator(
      'header',
      z.object({
        'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    sValidator('json', ChartForecastRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/charts/client_payment_analytics',
    sValidator(
      'header',
      z.object({
        'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    sValidator('json', ChartDateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/charts/project_analytics/:project',
    sValidator('param', z.object({ project: z.string() })),
    sValidator(
      'header',
      z.object({
        'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    sValidator('json', ChartDateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/charts/project_burnup/:project',
    sValidator('param', z.object({ project: z.string() })),
    sValidator(
      'header',
      z.object({
        'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    sValidator('json', ProjectBurnupRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/products',
    sValidator(
      'query',
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
        index: z
          .string()
          .meta({ examples: ['user'] })
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [20] })
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        sort: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .meta({ examples: [['product_key|asc', 'id|desc']] })
          .exactOptional(),
        status: z.string().exactOptional(),
        client_id: z.string().exactOptional(),
        created_at: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        updated_at: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        is_deleted: z.stringbool().exactOptional(),
        filter_deleted_clients: z.string().exactOptional(),
        vendor_id: z.string().exactOptional(),
        filter: z.string().exactOptional(),
        product_key: z.string().exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/products',
    sValidator(
      'query',
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    sValidator('json', ProductRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/products/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/products/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    sValidator('json', ProductRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/products/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/products/:id/edit',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/products/create',
    sValidator(
      'query',
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/products/bulk',
    sValidator(
      'query',
      z.object({
        index: z
          .string()
          .meta({ examples: ['user'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    sValidator('json', ProductBulkActionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/products/:id/upload',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('query', z.object({ include: z.string().exactOptional() })),
    sValidator(
      'header',
      z.object({
        'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
        'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    sValidator(
      'form',
      z.object({
        _method: z
          .string()
          .meta({ examples: ['POST'] })
          .exactOptional(),
        documents: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.any()),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
