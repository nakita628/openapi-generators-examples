import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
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
    tbValidator(
      'query',
      Type.Object({
        include: Type.Optional(Type.String()),
        include_static: Type.Optional(Type.String({ examples: ['include_static=true'] })),
        clear_cache: Type.Optional(Type.String({ examples: ['clear_cache=true'] })),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-api-secret': Type.Optional(Type.String({ examples: ['password'] })),
        'x-api-token': Type.String({ examples: ['TOKEN'] }),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        email: Type.String({
          description: 'The users email address.',
          examples: ['demo@invoiceninja.com'],
        }),
        password: Type.Optional(
          Type.String({
            description: 'The user password. Optional when performing passkey passwordless login.',
            examples: ['Password0'],
          }),
        ),
        one_time_password: Type.Optional(
          Type.String({
            description: 'The one time password if 2FA is enabled',
            examples: ['123456'],
          }),
        ),
        passkey_challenge_token: Type.Optional(
          Type.String({
            description:
              'Challenge token returned by passkey login options or second-factor challenge.',
            examples: ['f8f0cf1f4f6c4de5b6d6c5d4a0f8e5b2b89e1f1a'],
          }),
        ),
        passkey_authentication: Type.Optional(
          Type.Any({ description: 'WebAuthn assertion payload.' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/activities',
    tbValidator(
      'query',
      Type.Object({
        include: Type.Optional(Type.String()),
        index: Type.Optional(Type.String({ examples: ['user'] })),
        per_page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-api-token': Type.String({ examples: ['TOKEN'] }),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/activities/download_entity/:activity_id',
    tbValidator('param', Type.Object({ activity_id: Type.String() })),
    tbValidator('query', Type.Object({ include: Type.Optional(Type.String()) })),
    tbValidator(
      'header',
      Type.Object({
        'x-api-token': Type.String({ examples: ['TOKEN'] }),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/activities/entity',
    tbValidator(
      'header',
      Type.Object({
        'x-api-token': Type.String({ examples: ['TOKEN'] }),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    tbValidator('json', Type.Object({})),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/activities/notes',
    tbValidator(
      'header',
      Type.Object({
        'x-api-token': Type.String({ examples: ['TOKEN'] }),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    tbValidator('json', Type.Object({})),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/passkeys/login/options',
    tbValidator(
      'json',
      Type.Object({ email: Type.String({ examples: ['demo@invoiceninja.com'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/settings/passkeys',
    tbValidator('header', Type.Object({ 'x-api-token': Type.String({ examples: ['TOKEN'] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/settings/passkeys',
    tbValidator('header', Type.Object({ 'x-api-token': Type.String({ examples: ['TOKEN'] }) })),
    tbValidator(
      'json',
      Type.Object({
        challenge_token: Type.String(),
        credential: Type.Any(),
        name: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/settings/passkeys/options',
    tbValidator('header', Type.Object({ 'x-api-token': Type.String({ examples: ['TOKEN'] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/settings/passkeys/:passkey',
    tbValidator('param', Type.Object({ passkey: Type.String() })),
    tbValidator('header', Type.Object({ 'x-api-token': Type.String({ examples: ['TOKEN'] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/refresh',
    tbValidator(
      'query',
      Type.Object({
        updated_at: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        include: Type.Optional(Type.String({ examples: ['first_load'] })),
        include_static: Type.Optional(Type.String({ examples: ['include_static=true'] })),
        clear_cache: Type.Optional(Type.String({ examples: ['clear_cache=true'] })),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-api-token': Type.String({ examples: ['TOKEN'] }),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        updated_at: Type.Optional(
          Type.Integer({
            description:
              'Return only data changed since this Unix timestamp; 0 or absent returns everything',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/yodlee/refresh',
    tbValidator(
      'header',
      Type.Object({
        'x-api-token': Type.String({ examples: ['TOKEN'] }),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/bank_integrations',
    tbValidator(
      'query',
      Type.Object({
        include: Type.Optional(Type.String()),
        index: Type.Optional(Type.String({ examples: ['user'] })),
        rows: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        per_page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        sort: Type.Optional(Type.Array(Type.String(), { examples: [['id|desc']] })),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-api-token': Type.String({ examples: ['TOKEN'] }),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/bank_integrations',
    tbValidator(
      'query',
      Type.Object({ include: Type.Optional(Type.String({ examples: ['first_load'] })) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-api-token': Type.String({ examples: ['TOKEN'] }),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    tbValidator('json', BankIntegrationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/bank_integrations/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({ include: Type.Optional(Type.String({ examples: ['first_load'] })) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-api-token': Type.String({ examples: ['TOKEN'] }),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/bank_integrations/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({ include: Type.Optional(Type.String({ examples: ['first_load'] })) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-api-token': Type.String({ examples: ['TOKEN'] }),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    tbValidator('json', BankIntegrationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/bank_integrations/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({ include: Type.Optional(Type.String({ examples: ['first_load'] })) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-api-token': Type.String({ examples: ['TOKEN'] }),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/bank_integrations/:id/edit',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({ include: Type.Optional(Type.String({ examples: ['first_load'] })) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-api-token': Type.String({ examples: ['TOKEN'] }),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/bank_integrations/create',
    tbValidator(
      'query',
      Type.Object({ include: Type.Optional(Type.String({ examples: ['first_load'] })) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-api-token': Type.String({ examples: ['TOKEN'] }),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/bank_integrations/bulk',
    tbValidator(
      'query',
      Type.Object({ index: Type.Optional(Type.String({ examples: ['user'] })) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-api-token': Type.String({ examples: ['TOKEN'] }),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    tbValidator('json', GenericBulkActionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/bank_integrations/refresh_accounts',
    tbValidator(
      'query',
      Type.Object({ include: Type.Optional(Type.String({ examples: ['first_load'] })) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-api-token': Type.String({ examples: ['TOKEN'] }),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/bank_integrations/remove_account/:acc_id',
    tbValidator('param', Type.Object({ acc_id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({ include: Type.Optional(Type.String({ examples: ['first_load'] })) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-api-token': Type.String({ examples: ['TOKEN'] }),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/bank_integrations/get_transactions/:acc_id',
    tbValidator('param', Type.Object({ acc_id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({ include: Type.Optional(Type.String({ examples: ['first_load'] })) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-api-token': Type.String({ examples: ['TOKEN'] }),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/bank_transactions',
    tbValidator(
      'query',
      Type.Object({
        include: Type.Optional(Type.String({ examples: ['first_load'] })),
        index: Type.Optional(Type.String({ examples: ['user'] })),
        rows: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        per_page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        sort: Type.Optional(Type.Array(Type.String(), { examples: [['date|desc', 'amount|asc']] })),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-api-token': Type.String({ examples: ['TOKEN'] }),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/bank_transactions',
    tbValidator(
      'query',
      Type.Object({ include: Type.Optional(Type.String({ examples: ['first_load'] })) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-api-token': Type.String({ examples: ['TOKEN'] }),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    tbValidator('json', BankTransactionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/bank_transactions/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({ include: Type.Optional(Type.String({ examples: ['first_load'] })) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-api-token': Type.String({ examples: ['TOKEN'] }),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/bank_transactions/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({ include: Type.Optional(Type.String({ examples: ['first_load'] })) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-api-token': Type.String({ examples: ['TOKEN'] }),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    tbValidator('json', BankTransactionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/bank_transactions/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({ include: Type.Optional(Type.String({ examples: ['first_load'] })) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-api-token': Type.String({ examples: ['TOKEN'] }),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/bank_transactions/:id/edit',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({ include: Type.Optional(Type.String({ examples: ['first_load'] })) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-api-token': Type.String({ examples: ['TOKEN'] }),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/bank_transactions/create',
    tbValidator(
      'query',
      Type.Object({ include: Type.Optional(Type.String({ examples: ['first_load'] })) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-api-token': Type.String({ examples: ['TOKEN'] }),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/bank_transactions/bulk',
    tbValidator(
      'query',
      Type.Object({ index: Type.Optional(Type.String({ examples: ['user'] })) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-api-token': Type.String({ examples: ['TOKEN'] }),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    tbValidator('json', GenericBulkActionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/bank_transactions/match',
    tbValidator(
      'query',
      Type.Object({ index: Type.Optional(Type.String({ examples: ['user'] })) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-api-token': Type.String({ examples: ['TOKEN'] }),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        transactions: Type.Array(
          Type.Object({
            id: Type.String({ description: 'The hashed id of the bank transaction' }),
            invoice_ids: Type.Optional(
              Type.Union([
                Type.String({
                  description:
                    'Comma separated hashed invoice ids to pay with a credit transaction',
                }),
                Type.Null(),
              ]),
            ),
            payment_id: Type.Optional(
              Type.Union([
                Type.String({ description: 'The hashed id of an existing payment to link' }),
                Type.Null(),
              ]),
            ),
            expense_id: Type.Optional(
              Type.Union([
                Type.String({
                  description:
                    'Comma separated hashed ids of existing expenses to link to a debit transaction',
                }),
                Type.Null(),
              ]),
            ),
            vendor_id: Type.Optional(
              Type.Union([
                Type.String({
                  description:
                    'The hashed vendor id for the expense created from a debit transaction',
                }),
                Type.Null(),
              ]),
            ),
            ninja_category_id: Type.Optional(
              Type.Union([
                Type.String({
                  description: 'The hashed expense category id for the created expense',
                }),
                Type.Null(),
              ]),
            ),
            client_id: Type.Optional(
              Type.Union([
                Type.String({ description: 'The hashed client id for the created expense' }),
                Type.Null(),
              ]),
            ),
            project_id: Type.Optional(
              Type.Union([
                Type.String({ description: 'The hashed project id for the created expense' }),
                Type.Null(),
              ]),
            ),
            should_be_invoiced: Type.Optional(
              Type.Boolean({ description: 'Whether the created expense should be invoiced' }),
            ),
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/bank_transaction_rules',
    tbValidator(
      'query',
      Type.Object({
        include: Type.Optional(Type.String({ examples: ['first_load'] })),
        index: Type.Optional(Type.String({ examples: ['user'] })),
        rows: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        per_page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        sort: Type.Optional(Type.Array(Type.String(), { examples: [['id|desc']] })),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-api-token': Type.String({ examples: ['TOKEN'] }),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/bank_transaction_rules',
    tbValidator(
      'query',
      Type.Object({ include: Type.Optional(Type.String({ examples: ['first_load'] })) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-api-token': Type.String({ examples: ['TOKEN'] }),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    tbValidator('json', BankTransactionRuleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/bank_transaction_rules/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({ include: Type.Optional(Type.String({ examples: ['first_load'] })) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-api-token': Type.String({ examples: ['TOKEN'] }),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/bank_transaction_rules/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({ include: Type.Optional(Type.String({ examples: ['first_load'] })) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-api-token': Type.String({ examples: ['TOKEN'] }),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    tbValidator('json', BankTransactionRuleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/bank_transaction_rules/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({ include: Type.Optional(Type.String({ examples: ['first_load'] })) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-api-token': Type.String({ examples: ['TOKEN'] }),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/bank_transaction_rules/:id/edit',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({ include: Type.Optional(Type.String({ examples: ['first_load'] })) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-api-token': Type.String({ examples: ['TOKEN'] }),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/bank_transaction_rules/create',
    tbValidator(
      'query',
      Type.Object({ include: Type.Optional(Type.String({ examples: ['first_load'] })) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-api-token': Type.String({ examples: ['TOKEN'] }),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/bank_transaction_rules/bulk',
    tbValidator(
      'query',
      Type.Object({ index: Type.Optional(Type.String({ examples: ['user'] })) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-api-token': Type.String({ examples: ['TOKEN'] }),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    tbValidator('json', GenericBulkActionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/charts/totals',
    tbValidator(
      'query',
      Type.Object({
        include: Type.Optional(Type.String({ examples: ['first_load'] })),
        index: Type.Optional(Type.String({ examples: ['user'] })),
        rows: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-api-token': Type.String({ examples: ['TOKEN'] }),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        date_range: Type.Optional(
          Type.Union(
            [
              Type.Literal('last7_days'),
              Type.Literal('last30_days'),
              Type.Literal('last365_days'),
              Type.Literal('this_month'),
              Type.Literal('last_month'),
              Type.Literal('this_quarter'),
              Type.Literal('last_quarter'),
              Type.Literal('this_year'),
              Type.Literal('last_year'),
              Type.Literal('all_time'),
              Type.Literal('custom'),
            ],
            {
              description:
                'Accepted for every listed value, but totals only acts on all_time, which starts the range at the first chart date; other values use start_date and end_date',
            },
          ),
        ),
        start_date: Type.Optional(Type.String({ format: 'date', examples: ['2026-01-01'] })),
        end_date: Type.Optional(Type.String({ format: 'date', examples: ['2026-12-31'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/charts/totals_v2',
    tbValidator(
      'header',
      Type.Object({
        'x-api-token': Type.String({ examples: ['TOKEN'] }),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    tbValidator('json', Type.Object({})),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/charts/chart_summary_v2',
    tbValidator(
      'header',
      Type.Object({
        'x-api-token': Type.String({ examples: ['TOKEN'] }),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    tbValidator('json', Type.Object({})),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/charts/calculated_fields',
    tbValidator(
      'header',
      Type.Object({
        'x-api-token': Type.String({ examples: ['TOKEN'] }),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    tbValidator('json', Type.Object({})),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/client_gateway_tokens',
    tbValidator(
      'query',
      Type.Object({
        include: Type.Optional(Type.String({ examples: ['first_load'] })),
        index: Type.Optional(Type.String({ examples: ['user'] })),
        per_page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-api-token': Type.String({ examples: ['TOKEN'] }),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/client_gateway_tokens',
    tbValidator(
      'query',
      Type.Object({ include: Type.Optional(Type.String({ examples: ['first_load'] })) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-api-token': Type.String({ examples: ['TOKEN'] }),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    tbValidator('json', ClientGatewayTokenRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/client_gateway_tokens/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({ include: Type.Optional(Type.String({ examples: ['first_load'] })) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-api-token': Type.String({ examples: ['TOKEN'] }),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/client_gateway_tokens/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({ include: Type.Optional(Type.String({ examples: ['first_load'] })) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-api-token': Type.String({ examples: ['TOKEN'] }),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    tbValidator('json', ClientGatewayTokenRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/client_gateway_tokens/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({ include: Type.Optional(Type.String({ examples: ['first_load'] })) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-api-token': Type.String({ examples: ['TOKEN'] }),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/client_gateway_tokens/:id/edit',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({ include: Type.Optional(Type.String({ examples: ['first_load'] })) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-api-token': Type.String({ examples: ['TOKEN'] }),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/client_gateway_tokens/create',
    tbValidator(
      'query',
      Type.Object({ include: Type.Optional(Type.String({ examples: ['first_load'] })) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-api-token': Type.String({ examples: ['TOKEN'] }),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/companies',
    tbValidator(
      'query',
      Type.Object({
        include: Type.Optional(Type.String({ examples: ['first_load'] })),
        per_page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-api-token': Type.String({ examples: ['TOKEN'] }),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/companies',
    tbValidator(
      'query',
      Type.Object({ include: Type.Optional(Type.String({ examples: ['first_load'] })) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-api-token': Type.String({ examples: ['TOKEN'] }),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/companies/create',
    tbValidator(
      'query',
      Type.Object({ include: Type.Optional(Type.String({ examples: ['first_load'] })) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-api-token': Type.String({ examples: ['TOKEN'] }),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/companies/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({ include: Type.Optional(Type.String({ examples: ['first_load'] })) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-api-token': Type.String({ examples: ['TOKEN'] }),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/companies/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({ include: Type.Optional(Type.String({ examples: ['first_load'] })) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-api-token': Type.String({ examples: ['TOKEN'] }),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    tbValidator('json', CompanyRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/companies/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({ include: Type.Optional(Type.String({ examples: ['first_load'] })) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-api-token': Type.String({ examples: ['TOKEN'] }),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/companies/:id/edit',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({ include: Type.Optional(Type.String({ examples: ['first_load'] })) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-api-token': Type.String({ examples: ['TOKEN'] }),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/companies/:id/upload',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({ include: Type.Optional(Type.String({ examples: ['first_load'] })) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-api-token': Type.String({ examples: ['TOKEN'] }),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    tbValidator(
      'form',
      Type.Object({
        _method: Type.Optional(Type.String({ examples: ['PUT'] })),
        documents: Type.Optional(
          Type.Array(Type.String({ description: 'Array of binary documents for upload' })),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/companies/:company/default',
    tbValidator('param', Type.Object({ company: Type.String() })),
    tbValidator(
      'query',
      Type.Object({ include: Type.Optional(Type.String({ examples: ['first_load'] })) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-api-token': Type.String({ examples: ['TOKEN'] }),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/companies/current',
    tbValidator(
      'query',
      Type.Object({ include: Type.Optional(Type.String({ examples: ['first_load'] })) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-api-token': Type.String({ examples: ['TOKEN'] }),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/company_gateways',
    tbValidator(
      'query',
      Type.Object({
        include: Type.Optional(Type.String({ examples: ['first_load'] })),
        per_page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        sort: Type.Optional(Type.Array(Type.String(), { examples: [['label|asc']] })),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-api-token': Type.String({ examples: ['TOKEN'] }),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/company_gateways',
    tbValidator(
      'query',
      Type.Object({ include: Type.Optional(Type.String({ examples: ['first_load'] })) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-api-token': Type.String({ examples: ['TOKEN'] }),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    tbValidator('json', CompanyGatewaySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/company_gateways/create',
    tbValidator(
      'query',
      Type.Object({ include: Type.Optional(Type.String({ examples: ['first_load'] })) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-api-token': Type.String({ examples: ['TOKEN'] }),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/company_gateways/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({ include: Type.Optional(Type.String({ examples: ['first_load'] })) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-api-token': Type.String({ examples: ['TOKEN'] }),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/company_gateways/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({ include: Type.Optional(Type.String({ examples: ['first_load'] })) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-api-token': Type.String({ examples: ['TOKEN'] }),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    tbValidator('json', CompanyGatewaySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/company_gateways/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({ include: Type.Optional(Type.String({ examples: ['first_load'] })) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-api-token': Type.String({ examples: ['TOKEN'] }),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/company_gateways/:id/edit',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({ include: Type.Optional(Type.String({ examples: ['first_load'] })) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-api-token': Type.String({ examples: ['TOKEN'] }),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/company_gateways/bulk',
    tbValidator(
      'query',
      Type.Object({ index: Type.Optional(Type.String({ examples: ['user'] })) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-api-token': Type.String({ examples: ['TOKEN'] }),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    tbValidator('json', GenericBulkActionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/company_ledger',
    tbValidator(
      'query',
      Type.Object({ include: Type.Optional(Type.String({ examples: ['first_load'] })) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-api-token': Type.String({ examples: ['TOKEN'] }),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/connected_account',
    tbValidator(
      'query',
      Type.Object({
        include: Type.Optional(Type.String({ examples: ['first_load'] })),
        include_static: Type.Optional(Type.String({ examples: ['include_static=true'] })),
        clear_cache: Type.Optional(Type.String({ examples: ['clear_cache=true'] })),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-api-token': Type.String({ examples: ['TOKEN'] }),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/designs',
    tbValidator(
      'query',
      Type.Object({
        include: Type.Optional(Type.String({ examples: ['first_load'] })),
        index: Type.Optional(Type.String({ examples: ['user'] })),
        per_page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        sort: Type.Optional(Type.Array(Type.String(), { examples: [['name|asc']] })),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-api-token': Type.String({ examples: ['TOKEN'] }),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/designs',
    tbValidator(
      'query',
      Type.Object({ include: Type.Optional(Type.String({ examples: ['first_load'] })) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-api-token': Type.String({ examples: ['TOKEN'] }),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    tbValidator('json', DesignSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/designs/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({ include: Type.Optional(Type.String({ examples: ['first_load'] })) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-api-token': Type.String({ examples: ['TOKEN'] }),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/designs/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({ include: Type.Optional(Type.String({ examples: ['first_load'] })) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-api-token': Type.String({ examples: ['TOKEN'] }),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    tbValidator('json', DesignSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/designs/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({ include: Type.Optional(Type.String({ examples: ['first_load'] })) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-api-token': Type.String({ examples: ['TOKEN'] }),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/designs/:id/edit',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({ include: Type.Optional(Type.String({ examples: ['first_load'] })) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-api-token': Type.String({ examples: ['TOKEN'] }),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/designs/create',
    tbValidator(
      'query',
      Type.Object({ include: Type.Optional(Type.String({ examples: ['first_load'] })) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-api-token': Type.String({ examples: ['TOKEN'] }),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/designs/bulk',
    tbValidator(
      'query',
      Type.Object({ index: Type.Optional(Type.String({ examples: ['user'] })) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-api-token': Type.String({ examples: ['TOKEN'] }),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    tbValidator('json', GenericBulkActionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/documents',
    tbValidator(
      'query',
      Type.Object({
        include: Type.Optional(Type.String({ examples: ['first_load'] })),
        index: Type.Optional(Type.String({ examples: ['user'] })),
        per_page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        sort: Type.Optional(Type.Array(Type.String(), { examples: [['created_at|desc']] })),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-api-token': Type.String({ examples: ['TOKEN'] }),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/emails',
    tbValidator(
      'header',
      Type.Object({ 'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }) }),
    ),
    tbValidator(
      'json',
      Type.Object({
        subject: Type.Optional(Type.String({ description: 'The email subject' })),
        body: Type.Optional(Type.String({ description: 'The email body' })),
        entity: Type.String({ description: 'The entity name' }),
        entity_id: Type.String({ description: 'The entity_id' }),
        cc_email: Type.Optional(
          Type.String({ description: "The email address of a user to be CC'd on the email" }),
        ),
        template: Type.Union(
          [
            Type.Literal('email_template_invoice'),
            Type.Literal('email_template_quote'),
            Type.Literal('email_template_credit'),
            Type.Literal('email_template_payment'),
            Type.Literal('email_template_payment_partial'),
            Type.Literal('email_template_statement'),
            Type.Literal('email_template_reminder1'),
            Type.Literal('email_template_reminder2'),
            Type.Literal('email_template_reminder3'),
            Type.Literal('email_template_reminder_endless'),
            Type.Literal('email_template_custom1'),
            Type.Literal('email_template_custom2'),
            Type.Literal('email_template_custom3'),
            Type.Literal('email_template_purchase_order'),
            Type.Literal('email_quote_template_reminder1'),
          ],
          { description: 'The template required', examples: ['email_template_invoice'] },
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/expense_categories',
    tbValidator(
      'query',
      Type.Object({
        index: Type.Optional(Type.String({ examples: ['user'] })),
        per_page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        sort: Type.Optional(Type.Array(Type.String(), { examples: [['name|asc']] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/expense_categories',
    tbValidator(
      'query',
      Type.Object({ include: Type.Optional(Type.String({ examples: ['first_load'] })) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-api-token': Type.String({ examples: ['TOKEN'] }),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    tbValidator('json', ExpenseCategorySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/expense_categories/create',
    tbValidator(
      'header',
      Type.Object({
        'x-api-token': Type.String({ examples: ['TOKEN'] }),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/expense_categories/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'x-api-token': Type.String({ examples: ['TOKEN'] }),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/expense_categories/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'x-api-token': Type.String({ examples: ['TOKEN'] }),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    tbValidator('json', ExpenseCategorySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/expense_categories/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'x-api-token': Type.String({ examples: ['TOKEN'] }),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/expense_categories/:id/edit',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'x-api-token': Type.String({ examples: ['TOKEN'] }),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/expense_categories/bulk',
    tbValidator(
      'query',
      Type.Object({ index: Type.Optional(Type.String({ examples: ['user'] })) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-api-token': Type.String({ examples: ['TOKEN'] }),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    tbValidator('json', GenericBulkActionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/expenses',
    tbValidator(
      'query',
      Type.Object({
        include: Type.Optional(Type.String({ examples: ['first_load'] })),
        index: Type.Optional(Type.String({ examples: ['user'] })),
        per_page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        sort: Type.Optional(Type.Array(Type.String(), { examples: [['date|desc', 'amount|asc']] })),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-api-token': Type.String({ examples: ['TOKEN'] }),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/expenses',
    tbValidator(
      'query',
      Type.Object({ include: Type.Optional(Type.String({ examples: ['first_load'] })) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-api-token': Type.String({ examples: ['TOKEN'] }),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    tbValidator('json', ExpenseRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/expenses/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({ include: Type.Optional(Type.String({ examples: ['first_load'] })) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-api-token': Type.String({ examples: ['TOKEN'] }),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/expenses/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({ include: Type.Optional(Type.String({ examples: ['first_load'] })) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-api-token': Type.String({ examples: ['TOKEN'] }),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    tbValidator('json', ExpenseRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/expenses/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({ include: Type.Optional(Type.String({ examples: ['first_load'] })) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-api-token': Type.String({ examples: ['TOKEN'] }),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/expenses/:id/edit',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({ include: Type.Optional(Type.String({ examples: ['first_load'] })) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-api-token': Type.String({ examples: ['TOKEN'] }),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/expenses/create',
    tbValidator(
      'query',
      Type.Object({ include: Type.Optional(Type.String({ examples: ['first_load'] })) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-api-token': Type.String({ examples: ['TOKEN'] }),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/expenses/bulk',
    tbValidator(
      'query',
      Type.Object({ index: Type.Optional(Type.String({ examples: ['user'] })) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-api-token': Type.String({ examples: ['TOKEN'] }),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    tbValidator('json', GenericBulkActionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/expenses/:id/upload',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({ include: Type.Optional(Type.String({ examples: ['first_load'] })) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-api-token': Type.String({ examples: ['TOKEN'] }),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    tbValidator(
      'form',
      Type.Object({
        _method: Type.Optional(Type.String({ examples: ['PUT'] })),
        documents: Type.Optional(
          Type.Array(Type.String({ description: 'Array of binary documents for upload' })),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/export',
    tbValidator(
      'header',
      Type.Object({ 'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/group_settings',
    tbValidator(
      'query',
      Type.Object({
        include: Type.Optional(Type.String({ examples: ['first_load'] })),
        per_page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        sort: Type.Optional(Type.Array(Type.String(), { examples: [['id|desc']] })),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-api-token': Type.String({ examples: ['TOKEN'] }),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/group_settings',
    tbValidator(
      'query',
      Type.Object({ include: Type.Optional(Type.String({ examples: ['first_load'] })) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-api-token': Type.String({ examples: ['TOKEN'] }),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    tbValidator('json', GroupSettingSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/group_settings/create',
    tbValidator(
      'query',
      Type.Object({ include: Type.Optional(Type.String({ examples: ['first_load'] })) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-api-token': Type.String({ examples: ['TOKEN'] }),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/group_settings/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({ include: Type.Optional(Type.String({ examples: ['first_load'] })) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-api-token': Type.String({ examples: ['TOKEN'] }),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/group_settings/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({ include: Type.Optional(Type.String({ examples: ['first_load'] })) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-api-token': Type.String({ examples: ['TOKEN'] }),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    tbValidator('json', GroupSettingSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/group_settings/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({ include: Type.Optional(Type.String({ examples: ['first_load'] })) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-api-token': Type.String({ examples: ['TOKEN'] }),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/group_settings/:id/edit',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({ include: Type.Optional(Type.String({ examples: ['first_load'] })) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-api-token': Type.String({ examples: ['TOKEN'] }),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/group_settings/bulk',
    tbValidator(
      'query',
      Type.Object({ index: Type.Optional(Type.String({ examples: ['user'] })) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-api-token': Type.String({ examples: ['TOKEN'] }),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    tbValidator('json', GenericBulkActionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/group_settings/:id/upload',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({ include: Type.Optional(Type.String({ examples: ['first_load'] })) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-api-token': Type.String({ examples: ['TOKEN'] }),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    tbValidator(
      'form',
      Type.Object({
        _method: Type.Optional(Type.String({ examples: ['PUT'] })),
        documents: Type.Optional(
          Type.Array(Type.String({ description: 'Array of binary documents for upload' })),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/preimport',
    tbValidator(
      'query',
      Type.Object({ include: Type.Optional(Type.String({ examples: ['first_load'] })) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-api-token': Type.String({ examples: ['TOKEN'] }),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    tbValidator(
      'form',
      Type.Object({
        import_type: Type.String({
          description: 'The type of import being performed',
          examples: ['invoice'],
        }),
        'files[invoice]': Type.Optional(Type.String({ description: 'CSV file for invoices' })),
        'files[client]': Type.Optional(Type.String({ description: 'CSV file for clients' })),
        'files[product]': Type.Optional(Type.String({ description: 'CSV file for products' })),
        'files[payment]': Type.Optional(Type.String({ description: 'CSV file for payments' })),
        'files[vendor]': Type.Optional(Type.String({ description: 'CSV file for vendors' })),
        'files[expense]': Type.Optional(Type.String({ description: 'CSV file for expenses' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/import',
    tbValidator(
      'query',
      Type.Object({ include: Type.Optional(Type.String({ examples: ['first_load'] })) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-api-token': Type.String({ examples: ['TOKEN'] }),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        hash: Type.String({
          description: 'The unique file reference returned by the preimport endpoint.',
          examples: ['MvKeSwMnhAfgkzdYKgxM5ummxGbLIdNm'],
        }),
        import_type: Type.String({
          description: 'The source format of the import.',
          examples: ['csv'],
        }),
        skip_header: Type.Optional(
          Type.Boolean({
            description:
              'When true, the first row of the CSV is treated as a header row and skipped during import.',
            examples: [true],
            default: true,
          }),
        ),
        column_map: Type.Record(
          Type.String(),
          Type.Object({
            mapping: Type.Optional(
              Type.Record(Type.String(), Type.String(), {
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
              }),
            ),
          }),
          {
            description:
              'An object keyed by entity type. Each entity contains a mapping of CSV column indices to system fields.',
          },
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/import_json',
    tbValidator(
      'header',
      Type.Object({ 'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/confirm_purchase',
    tbValidator(
      'query',
      Type.Object({ include: Type.Optional(Type.String({ examples: ['first_load'] })) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-api-token': Type.String({ examples: ['TOKEN'] }),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/process_webhook',
    tbValidator(
      'query',
      Type.Object({ include: Type.Optional(Type.String({ examples: ['first_load'] })) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-api-token': Type.String({ examples: ['TOKEN'] }),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/claim_license',
    tbValidator('query', Type.Object({ license_key: Type.String(), product_id: Type.String() })),
    tbValidator(
      'header',
      Type.Object({ 'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/logout',
    tbValidator(
      'query',
      Type.Object({
        include: Type.Optional(Type.String({ examples: ['first_load'] })),
        index: Type.Optional(Type.String({ examples: ['user'] })),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-api-token': Type.String({ examples: ['TOKEN'] }),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/companies/purge/:company',
    tbValidator('param', Type.Object({ company: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'x-api-token': Type.String({ examples: ['TOKEN'] }),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/companies/purge_save_settings/:company',
    tbValidator('param', Type.Object({ company: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'x-api-token': Type.String({ examples: ['TOKEN'] }),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/one_time_token',
    tbValidator(
      'header',
      Type.Object({ 'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }) }),
    ),
    tbValidator(
      'json',
      Type.Object({
        context: Type.String({
          description: 'What the token is for, stored with it and returned when it is redeemed',
        }),
        platform: Type.Optional(
          Type.Union([
            Type.Union(
              [Type.Literal('flutter_native'), Type.Literal('flutter_web'), Type.Literal('react')],
              { description: 'The client app requesting the token' },
            ),
            Type.Null(),
          ]),
        ),
        institution_id: Type.Optional(
          Type.String({ description: 'Bank institution id, for bank integration tokens' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/payment_terms',
    tbValidator(
      'query',
      Type.Object({
        include: Type.Optional(Type.String({ examples: ['first_load'] })),
        index: Type.Optional(Type.String({ examples: ['user'] })),
        per_page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        sort: Type.Optional(Type.Array(Type.String(), { examples: [['number_of_days|asc']] })),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-api-token': Type.String({ examples: ['TOKEN'] }),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/payment_terms',
    tbValidator(
      'query',
      Type.Object({ include: Type.Optional(Type.String({ examples: ['first_load'] })) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-api-token': Type.String({ examples: ['TOKEN'] }),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    tbValidator('json', PaymentTermSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/payment_terms/create',
    tbValidator(
      'query',
      Type.Object({ include: Type.Optional(Type.String({ examples: ['first_load'] })) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-api-token': Type.String({ examples: ['TOKEN'] }),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/payment_terms/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({ include: Type.Optional(Type.String({ examples: ['first_load'] })) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-api-token': Type.String({ examples: ['TOKEN'] }),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/payment_terms/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({ include: Type.Optional(Type.String({ examples: ['first_load'] })) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-api-token': Type.String({ examples: ['TOKEN'] }),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    tbValidator('json', PaymentTermSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/payment_terms/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({ include: Type.Optional(Type.String({ examples: ['first_load'] })) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-api-token': Type.String({ examples: ['TOKEN'] }),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/payment_terms/:id/edit',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({ include: Type.Optional(Type.String({ examples: ['first_load'] })) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-api-token': Type.String({ examples: ['TOKEN'] }),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/payment_terms/bulk',
    tbValidator(
      'query',
      Type.Object({ index: Type.Optional(Type.String({ examples: ['user'] })) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-api-token': Type.String({ examples: ['TOKEN'] }),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    tbValidator('json', GenericBulkActionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/ping',
    tbValidator(
      'header',
      Type.Object({ 'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/health_check',
    tbValidator(
      'header',
      Type.Object({ 'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/last_error',
    tbValidator(
      'header',
      Type.Object({
        'x-api-token': Type.String({ examples: ['TOKEN'] }),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/postmark_webhook',
    tbValidator(
      'query',
      Type.Object({ include: Type.Optional(Type.String({ examples: ['first_load'] })) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-api-token': Type.String({ examples: ['TOKEN'] }),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/preview',
    tbValidator(
      'header',
      Type.Object({ 'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }) }),
    ),
    tbValidator(
      'json',
      Type.Object({
        entity: Type.Optional(
          Type.Union(
            [
              Type.Literal('invoice'),
              Type.Literal('quote'),
              Type.Literal('credit'),
              Type.Literal('recurring_invoice'),
            ],
            { description: 'The entity type to render' },
          ),
        ),
        entity_id: Type.Optional(
          Type.String({
            description:
              'The hashed id of the entity to render; -1 or absent renders a blank entity',
          }),
        ),
        design: Type.Optional(
          Type.Object(
            {},
            {
              description:
                'The design to render with, as stored on a Design (its design property holds body, header, footer, includes, product and task)',
            },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/preview/purchase_order',
    tbValidator(
      'header',
      Type.Object({ 'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }) }),
    ),
    tbValidator(
      'json',
      Type.Object({
        entity: Type.Optional(
          Type.Literal('purchase_order', { description: 'The entity type to render' }),
        ),
        entity_id: Type.Optional(
          Type.String({
            description:
              'The hashed id of the purchase order to render; -1 or absent renders a blank entity',
          }),
        ),
        design: Type.Optional(
          Type.Object(
            {},
            {
              description:
                'The design to render with, as stored on a Design (its design property holds body, header, footer, includes, product and task)',
            },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/recurring_expenses',
    tbValidator(
      'query',
      Type.Object({
        include: Type.Optional(Type.String({ examples: ['first_load'] })),
        index: Type.Optional(Type.String({ examples: ['user'] })),
        per_page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        sort: Type.Optional(Type.Array(Type.String(), { examples: [['next_send_date|asc']] })),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-api-token': Type.String({ examples: ['TOKEN'] }),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/recurring_expenses',
    tbValidator(
      'query',
      Type.Object({ include: Type.Optional(Type.String({ examples: ['first_load'] })) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-api-token': Type.String({ examples: ['TOKEN'] }),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    tbValidator('json', RecurringExpenseRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/recurring_expenses/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({ include: Type.Optional(Type.String({ examples: ['first_load'] })) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-api-token': Type.String({ examples: ['TOKEN'] }),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/recurring_expenses/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({ include: Type.Optional(Type.String({ examples: ['first_load'] })) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-api-token': Type.String({ examples: ['TOKEN'] }),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    tbValidator('json', RecurringExpenseRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/recurring_expenses/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({ include: Type.Optional(Type.String({ examples: ['first_load'] })) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-api-token': Type.String({ examples: ['TOKEN'] }),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/recurring_expenses/:id/edit',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({ include: Type.Optional(Type.String({ examples: ['first_load'] })) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-api-token': Type.String({ examples: ['TOKEN'] }),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/recurring_expenses/create',
    tbValidator(
      'query',
      Type.Object({ include: Type.Optional(Type.String({ examples: ['first_load'] })) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-api-token': Type.String({ examples: ['TOKEN'] }),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/recurring_expenses/bulk',
    tbValidator(
      'query',
      Type.Object({ index: Type.Optional(Type.String({ examples: ['user'] })) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-api-token': Type.String({ examples: ['TOKEN'] }),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    tbValidator('json', GenericBulkActionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/recurring_expenses/:id/upload',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({ include: Type.Optional(Type.String({ examples: ['first_load'] })) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-api-token': Type.String({ examples: ['TOKEN'] }),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    tbValidator(
      'form',
      Type.Object({
        _method: Type.Optional(Type.String({ examples: ['PUT'] })),
        documents: Type.Optional(
          Type.Array(Type.String({ description: 'Array of binary documents for upload' })),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/recurring_quotes',
    tbValidator(
      'query',
      Type.Object({
        include: Type.Optional(Type.String({ examples: ['first_load'] })),
        per_page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        sort: Type.Optional(Type.Array(Type.String(), { examples: [['number|asc']] })),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-api-token': Type.String({ examples: ['TOKEN'] }),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/recurring_quotes',
    tbValidator(
      'query',
      Type.Object({ include: Type.Optional(Type.String({ examples: ['first_load'] })) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-api-token': Type.String({ examples: ['TOKEN'] }),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    tbValidator('json', RecurringQuoteSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/recurring_quotes/create',
    tbValidator(
      'query',
      Type.Object({ include: Type.Optional(Type.String({ examples: ['first_load'] })) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-api-token': Type.String({ examples: ['TOKEN'] }),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/recurring_quotes/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({ include: Type.Optional(Type.String({ examples: ['first_load'] })) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-api-token': Type.String({ examples: ['TOKEN'] }),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/recurring_quotes/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({ include: Type.Optional(Type.String({ examples: ['first_load'] })) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-api-token': Type.String({ examples: ['TOKEN'] }),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    tbValidator('json', RecurringQuoteSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/recurring_quotes/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({ include: Type.Optional(Type.String({ examples: ['first_load'] })) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-api-token': Type.String({ examples: ['TOKEN'] }),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/recurring_quotes/:id/edit',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({ include: Type.Optional(Type.String({ examples: ['first_load'] })) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-api-token': Type.String({ examples: ['TOKEN'] }),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/recurring_quotes/:id/upload',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({ include: Type.Optional(Type.String({ examples: ['first_load'] })) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-api-token': Type.String({ examples: ['TOKEN'] }),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    tbValidator(
      'form',
      Type.Object({
        _method: Type.Optional(Type.String({ examples: ['PUT'] })),
        documents: Type.Optional(
          Type.Array(Type.String({ description: 'Array of binary documents for upload' })),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/recurring_quotes/bulk',
    tbValidator(
      'query',
      Type.Object({ index: Type.Optional(Type.String({ examples: ['user'] })) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-api-token': Type.String({ examples: ['TOKEN'] }),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    tbValidator('json', GenericBulkActionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/reports/contacts',
    tbValidator(
      'query',
      Type.Object({
        per_page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({ 'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }) }),
    ),
    tbValidator('json', GenericReportSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/reports/clients',
    tbValidator(
      'query',
      Type.Object({
        per_page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({ 'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }) }),
    ),
    tbValidator('json', GenericReportSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/reports/credits',
    tbValidator(
      'header',
      Type.Object({ 'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }) }),
    ),
    tbValidator('json', GenericReportSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/reports/documents',
    tbValidator(
      'query',
      Type.Object({
        per_page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({ 'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }) }),
    ),
    tbValidator('json', GenericReportSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/reports/expenses',
    tbValidator(
      'header',
      Type.Object({ 'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }) }),
    ),
    tbValidator('json', GenericReportSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/reports/invoice_items',
    tbValidator(
      'query',
      Type.Object({
        per_page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({ 'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }) }),
    ),
    tbValidator('json', GenericReportSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/reports/invoices',
    tbValidator(
      'query',
      Type.Object({
        per_page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({ 'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }) }),
    ),
    tbValidator('json', GenericReportSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/reports/payments',
    tbValidator(
      'query',
      Type.Object({
        per_page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({ 'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }) }),
    ),
    tbValidator('json', GenericReportSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/reports/products',
    tbValidator(
      'query',
      Type.Object({
        per_page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({ 'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }) }),
    ),
    tbValidator('json', GenericReportSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/reports/product_sales',
    tbValidator(
      'query',
      Type.Object({
        per_page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({ 'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }) }),
    ),
    tbValidator('json', GenericReportSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/reports/profitloss',
    tbValidator(
      'query',
      Type.Object({
        per_page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({ 'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }) }),
    ),
    tbValidator('json', GenericReportSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/reports/quote_items',
    tbValidator(
      'query',
      Type.Object({
        per_page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({ 'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }) }),
    ),
    tbValidator('json', GenericReportSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/reports/quotes',
    tbValidator(
      'query',
      Type.Object({
        per_page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({ 'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }) }),
    ),
    tbValidator('json', GenericReportSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/reports/recurring_invoices',
    tbValidator(
      'query',
      Type.Object({
        per_page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({ 'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }) }),
    ),
    tbValidator('json', GenericReportSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/reports/tasks',
    tbValidator(
      'query',
      Type.Object({
        per_page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({ 'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }) }),
    ),
    tbValidator('json', GenericReportSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/reports/activities',
    tbValidator(
      'header',
      Type.Object({ 'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }) }),
    ),
    tbValidator('json', GenericReportSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/reports/client_contacts',
    tbValidator(
      'header',
      Type.Object({ 'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }) }),
    ),
    tbValidator('json', GenericReportSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/reports/ar_detail_report',
    tbValidator(
      'header',
      Type.Object({ 'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }) }),
    ),
    tbValidator('json', GenericReportSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/reports/ar_summary_report',
    tbValidator(
      'header',
      Type.Object({ 'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }) }),
    ),
    tbValidator('json', GenericReportSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/reports/client_balance_report',
    tbValidator(
      'header',
      Type.Object({ 'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }) }),
    ),
    tbValidator('json', GenericReportSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/reports/client_sales_report',
    tbValidator(
      'header',
      Type.Object({ 'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }) }),
    ),
    tbValidator('json', GenericReportSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/reports/tax_summary_report',
    tbValidator(
      'header',
      Type.Object({ 'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }) }),
    ),
    tbValidator('json', GenericReportSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/reports/tax_period_report',
    tbValidator(
      'header',
      Type.Object({ 'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }) }),
    ),
    tbValidator('json', GenericReportSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/reports/user_sales_report',
    tbValidator(
      'header',
      Type.Object({ 'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }) }),
    ),
    tbValidator('json', GenericReportSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/reports/projects',
    tbValidator(
      'header',
      Type.Object({ 'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }) }),
    ),
    tbValidator('json', GenericReportSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/reports/preview/:hash',
    tbValidator('param', Type.Object({ hash: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'x-api-token': Type.String({ examples: ['TOKEN'] }),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    tbValidator('json', Type.Object({})),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/exports/preview/:hash',
    tbValidator('param', Type.Object({ hash: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'x-api-token': Type.String({ examples: ['TOKEN'] }),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    tbValidator('json', Type.Object({})),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/self-update',
    tbValidator(
      'query',
      Type.Object({ include: Type.Optional(Type.String({ examples: ['first_load'] })) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-api-token': Type.String({ examples: ['TOKEN'] }),
        'x-api-password': Type.String({ examples: ['supersecretpassword'] }),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/self-update/check_version',
    tbValidator(
      'header',
      Type.Object({
        'x-api-token': Type.String({ examples: ['TOKEN'] }),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/statics',
    tbValidator(
      'query',
      Type.Object({ include: Type.Optional(Type.String({ examples: ['first_load'] })) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-api-token': Type.String({ examples: ['TOKEN'] }),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/subscriptions',
    tbValidator(
      'query',
      Type.Object({
        include: Type.Optional(Type.String({ examples: ['first_load'] })),
        per_page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        sort: Type.Optional(Type.Array(Type.String(), { examples: [['created_at|desc']] })),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-api-token': Type.String({ examples: ['TOKEN'] }),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/subscriptions',
    tbValidator(
      'query',
      Type.Object({ include: Type.Optional(Type.String({ examples: ['first_load'] })) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-api-token': Type.String({ examples: ['TOKEN'] }),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    tbValidator('json', SubscriptionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/subscriptions/create',
    tbValidator(
      'query',
      Type.Object({ include: Type.Optional(Type.String({ examples: ['first_load'] })) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-api-token': Type.String({ examples: ['TOKEN'] }),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/subscriptions/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({ include: Type.Optional(Type.String({ examples: ['first_load'] })) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-api-token': Type.String({ examples: ['TOKEN'] }),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/subscriptions/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({ include: Type.Optional(Type.String({ examples: ['first_load'] })) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-api-token': Type.String({ examples: ['TOKEN'] }),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    tbValidator('json', SubscriptionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/subscriptions/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({ include: Type.Optional(Type.String({ examples: ['first_load'] })) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-api-token': Type.String({ examples: ['TOKEN'] }),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/subscriptions/:id/edit',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({ include: Type.Optional(Type.String({ examples: ['first_load'] })) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-api-token': Type.String({ examples: ['TOKEN'] }),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/subscriptions/bulk',
    tbValidator(
      'query',
      Type.Object({ index: Type.Optional(Type.String({ examples: ['user'] })) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-api-token': Type.String({ examples: ['TOKEN'] }),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    tbValidator('json', GenericBulkActionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/scheduler',
    tbValidator(
      'header',
      Type.Object({
        'x-api-token': Type.String({ examples: ['TOKEN'] }),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/support/messages/send',
    tbValidator(
      'header',
      Type.Object({
        'x-api-token': Type.String({ examples: ['TOKEN'] }),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({ message: Type.Optional(Type.String({ description: 'The support message' })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/system_logs',
    tbValidator(
      'query',
      Type.Object({
        include: Type.Optional(Type.String({ examples: ['first_load'] })),
        per_page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        sort: Type.Optional(Type.Array(Type.String(), { examples: [['created_at|desc']] })),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-api-token': Type.String({ examples: ['TOKEN'] }),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/system_logs/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({ include: Type.Optional(Type.String({ examples: ['first_load'] })) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-api-token': Type.String({ examples: ['TOKEN'] }),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/task_schedulers',
    tbValidator(
      'header',
      Type.Object({ 'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/task_schedulers',
    tbValidator(
      'header',
      Type.Object({
        'x-api-secret': Type.Optional(Type.String({ examples: ['password'] })),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    tbValidator('json', TaskSchedulerSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/task_schedulers/create',
    tbValidator(
      'query',
      Type.Object({
        include: Type.Optional(Type.String({ examples: ['first_load'] })),
        per_page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-api-token': Type.String({ examples: ['TOKEN'] }),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/task_schedulers/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'header',
      Type.Object({ 'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/task_schedulers/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'x-api-secret': Type.Optional(Type.String({ examples: ['password'] })),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    tbValidator('json', TaskSchedulerSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/task_schedulers/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'header',
      Type.Object({ 'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/task_schedulers/:id/edit',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'header',
      Type.Object({ 'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/task_schedulers/bulk',
    tbValidator(
      'query',
      Type.Object({ index: Type.Optional(Type.String({ examples: ['user'] })) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-api-token': Type.String({ examples: ['TOKEN'] }),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    tbValidator('json', GenericBulkActionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/task_statuses',
    tbValidator(
      'query',
      Type.Object({
        include: Type.Optional(Type.String({ examples: ['first_load'] })),
        index: Type.Optional(Type.String({ examples: ['user'] })),
        per_page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        sort: Type.Optional(Type.Array(Type.String(), { examples: [['sort_order|asc']] })),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-api-token': Type.String({ examples: ['TOKEN'] }),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/task_statuses',
    tbValidator(
      'query',
      Type.Object({ include: Type.Optional(Type.String({ examples: ['first_load'] })) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-api-token': Type.String({ examples: ['TOKEN'] }),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    tbValidator('json', TaskStatusSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/task_statuses/create',
    tbValidator(
      'query',
      Type.Object({ include: Type.Optional(Type.String({ examples: ['first_load'] })) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-api-token': Type.String({ examples: ['TOKEN'] }),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/task_statuses/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({ include: Type.Optional(Type.String({ examples: ['first_load'] })) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-api-token': Type.String({ examples: ['TOKEN'] }),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/task_statuses/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({ include: Type.Optional(Type.String({ examples: ['first_load'] })) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-api-token': Type.String({ examples: ['TOKEN'] }),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    tbValidator('json', TaskStatusSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/task_statuses/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({ include: Type.Optional(Type.String({ examples: ['first_load'] })) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-api-token': Type.String({ examples: ['TOKEN'] }),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/task_statuses/:id/edit',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({ include: Type.Optional(Type.String({ examples: ['first_load'] })) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-api-token': Type.String({ examples: ['TOKEN'] }),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/task_statuses/bulk',
    tbValidator(
      'query',
      Type.Object({ index: Type.Optional(Type.String({ examples: ['user'] })) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-api-token': Type.String({ examples: ['TOKEN'] }),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    tbValidator('json', GenericBulkActionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/tax_rates',
    tbValidator(
      'query',
      Type.Object({
        index: Type.Optional(Type.String({ examples: ['user'] })),
        per_page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        sort: Type.Optional(Type.Array(Type.String(), { examples: [['name|asc']] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/tax_rates',
    tbValidator(
      'header',
      Type.Object({
        'x-api-token': Type.String({ examples: ['TOKEN'] }),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    tbValidator('json', TaxRateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/tax_rates/create',
    tbValidator(
      'header',
      Type.Object({
        'x-api-token': Type.String({ examples: ['TOKEN'] }),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/tax_rates/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'x-api-token': Type.String({ examples: ['TOKEN'] }),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/tax_rates/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'x-api-token': Type.String({ examples: ['TOKEN'] }),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    tbValidator('json', TaxRateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/tax_rates/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'x-api-token': Type.String({ examples: ['TOKEN'] }),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/tax_rates/:id/edit',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'x-api-token': Type.String({ examples: ['TOKEN'] }),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/tax_rates/bulk',
    tbValidator(
      'query',
      Type.Object({ index: Type.Optional(Type.String({ examples: ['user'] })) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-api-token': Type.String({ examples: ['TOKEN'] }),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    tbValidator('json', GenericBulkActionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/templates',
    tbValidator(
      'query',
      Type.Object({
        per_page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({ 'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }) }),
    ),
    tbValidator(
      'json',
      Type.Object({
        subject: Type.Optional(Type.String({ description: 'The email template subject' })),
        body: Type.Optional(Type.String({ description: 'The email template body' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/templates/preview/:hash',
    tbValidator('param', Type.Object({ hash: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'x-api-token': Type.String({ examples: ['TOKEN'] }),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    tbValidator('json', Type.Object({})),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/search',
    tbValidator(
      'header',
      Type.Object({
        'x-api-token': Type.String({ examples: ['TOKEN'] }),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    tbValidator('json', Type.Object({})),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/tokens',
    tbValidator(
      'query',
      Type.Object({
        include: Type.Optional(Type.String({ examples: ['first_load'] })),
        index: Type.Optional(Type.String({ examples: ['user'] })),
        per_page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        sort: Type.Optional(Type.Array(Type.String(), { examples: [['name|asc']] })),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-api-token': Type.String({ examples: ['TOKEN'] }),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/tokens',
    tbValidator(
      'query',
      Type.Object({ include: Type.Optional(Type.String({ examples: ['first_load'] })) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-api-token': Type.String({ examples: ['TOKEN'] }),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    tbValidator('json', CompanyTokenSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/tokens/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({ include: Type.Optional(Type.String({ examples: ['first_load'] })) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-api-token': Type.String({ examples: ['TOKEN'] }),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/tokens/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({ include: Type.Optional(Type.String({ examples: ['first_load'] })) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-api-token': Type.String({ examples: ['TOKEN'] }),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    tbValidator('json', CompanyTokenSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/tokens/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({ include: Type.Optional(Type.String({ examples: ['first_load'] })) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-api-token': Type.String({ examples: ['TOKEN'] }),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/tokens/:id/edit',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({ include: Type.Optional(Type.String({ examples: ['first_load'] })) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-api-token': Type.String({ examples: ['TOKEN'] }),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/tokens/create',
    tbValidator(
      'query',
      Type.Object({ include: Type.Optional(Type.String({ examples: ['first_load'] })) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-api-token': Type.String({ examples: ['TOKEN'] }),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/tokens/bulk',
    tbValidator(
      'query',
      Type.Object({ index: Type.Optional(Type.String({ examples: ['user'] })) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-api-token': Type.String({ examples: ['TOKEN'] }),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    tbValidator('json', GenericBulkActionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/users',
    tbValidator(
      'query',
      Type.Object({
        include: Type.Optional(Type.String({ examples: ['first_load'] })),
        per_page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        sort: Type.Optional(
          Type.Array(Type.String(), { examples: [['first_name|asc', 'email|asc']] }),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-api-token': Type.String({ examples: ['TOKEN'] }),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/users',
    tbValidator(
      'query',
      Type.Object({ include: Type.Optional(Type.String({ examples: ['first_load'] })) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-api-token': Type.String({ examples: ['TOKEN'] }),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    tbValidator('json', UserRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/users/create',
    tbValidator(
      'query',
      Type.Object({ include: Type.Optional(Type.String({ examples: ['first_load'] })) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-api-token': Type.String({ examples: ['TOKEN'] }),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/users/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({ include: Type.Optional(Type.String({ examples: ['first_load'] })) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-api-token': Type.String({ examples: ['TOKEN'] }),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/users/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({ include: Type.Optional(Type.String({ examples: ['first_load'] })) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-api-token': Type.String({ examples: ['TOKEN'] }),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    tbValidator('json', UserRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/users/bulk',
    tbValidator(
      'query',
      Type.Object({ index: Type.Optional(Type.String({ examples: ['user'] })) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-api-token': Type.String({ examples: ['TOKEN'] }),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    tbValidator('json', GenericBulkActionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/users/:user/detach_from_company',
    tbValidator('param', Type.Object({ user: Type.String() })),
    tbValidator(
      'query',
      Type.Object({ include: Type.Optional(Type.String({ examples: ['first_load'] })) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-api-token': Type.String({ examples: ['TOKEN'] }),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/users/:user/invite',
    tbValidator('param', Type.Object({ user: Type.String() })),
    tbValidator(
      'query',
      Type.Object({ include: Type.Optional(Type.String({ examples: ['first_load'] })) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-api-token': Type.String({ examples: ['TOKEN'] }),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/user/:user/reconfirm',
    tbValidator('param', Type.Object({ user: Type.String() })),
    tbValidator(
      'query',
      Type.Object({ include: Type.Optional(Type.String({ examples: ['first_load'] })) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-api-token': Type.String({ examples: ['TOKEN'] }),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/webhooks',
    tbValidator(
      'query',
      Type.Object({
        include: Type.Optional(Type.String({ examples: ['first_load'] })),
        index: Type.Optional(Type.String({ examples: ['user'] })),
        per_page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        sort: Type.Optional(Type.Array(Type.String(), { examples: [['created_at|desc']] })),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-api-token': Type.String({ examples: ['TOKEN'] }),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/webhooks',
    tbValidator(
      'query',
      Type.Object({ include: Type.Optional(Type.String({ examples: ['first_load'] })) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-api-token': Type.String({ examples: ['TOKEN'] }),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    tbValidator('json', WebhookSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/webhooks/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({ include: Type.Optional(Type.String({ examples: ['first_load'] })) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-api-token': Type.String({ examples: ['TOKEN'] }),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/webhooks/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({ include: Type.Optional(Type.String({ examples: ['first_load'] })) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-api-token': Type.String({ examples: ['TOKEN'] }),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    tbValidator('json', WebhookSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/webhooks/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({ include: Type.Optional(Type.String({ examples: ['first_load'] })) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-api-token': Type.String({ examples: ['TOKEN'] }),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/webhooks/:id/edit',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({ include: Type.Optional(Type.String({ examples: ['first_load'] })) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-api-token': Type.String({ examples: ['TOKEN'] }),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/webhooks/create',
    tbValidator(
      'query',
      Type.Object({ include: Type.Optional(Type.String({ examples: ['first_load'] })) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-api-token': Type.String({ examples: ['TOKEN'] }),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/webhooks/bulk',
    tbValidator(
      'query',
      Type.Object({ index: Type.Optional(Type.String({ examples: ['user'] })) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-api-token': Type.String({ examples: ['TOKEN'] }),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    tbValidator('json', GenericBulkActionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/reports/vendors',
    tbValidator(
      'header',
      Type.Object({
        'x-api-token': Type.String({ examples: ['TOKEN'] }),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        date_range: Type.Optional(Type.String()),
        report_keys: Type.Optional(Type.Array(Type.Object({}))),
        send_email: Type.Optional(Type.Boolean()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/reports/purchase_orders',
    tbValidator(
      'header',
      Type.Object({
        'x-api-token': Type.String({ examples: ['TOKEN'] }),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        date_range: Type.Optional(Type.String()),
        report_keys: Type.Optional(Type.Array(Type.Object({}))),
        send_email: Type.Optional(Type.Boolean()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/reports/purchase_order_items',
    tbValidator(
      'header',
      Type.Object({
        'x-api-token': Type.String({ examples: ['TOKEN'] }),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        date_range: Type.Optional(Type.String()),
        report_keys: Type.Optional(Type.Array(Type.Object({}))),
        send_email: Type.Optional(Type.Boolean()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/reports/recurring_invoice_items',
    tbValidator(
      'header',
      Type.Object({
        'x-api-token': Type.String({ examples: ['TOKEN'] }),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        date_range: Type.Optional(Type.String()),
        report_keys: Type.Optional(Type.Array(Type.Object({}))),
        send_email: Type.Optional(Type.Boolean()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/reports/locations',
    tbValidator(
      'header',
      Type.Object({
        'x-api-token': Type.String({ examples: ['TOKEN'] }),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        date_range: Type.Optional(Type.String()),
        report_keys: Type.Optional(Type.Array(Type.Object({}))),
        send_email: Type.Optional(Type.Boolean()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/reports/client_locations',
    tbValidator(
      'header',
      Type.Object({
        'x-api-token': Type.String({ examples: ['TOKEN'] }),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        date_range: Type.Optional(Type.String()),
        report_keys: Type.Optional(Type.Array(Type.Object({}))),
        send_email: Type.Optional(Type.Boolean()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/subscriptions/steps',
    tbValidator(
      'header',
      Type.Object({
        'x-api-token': Type.String({ examples: ['TOKEN'] }),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/refresh_react',
    tbValidator(
      'header',
      Type.Object({
        'x-api-token': Type.String({ examples: ['TOKEN'] }),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        created_at: Type.Optional(Type.Integer()),
        updated_at: Type.Optional(Type.Integer()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/login/precheck',
    tbValidator(
      'header',
      Type.Object({
        'x-api-token': Type.String({ examples: ['TOKEN'] }),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    tbValidator('json', Type.Object({ email: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/company_gateways/:company_gateway/clone',
    tbValidator('param', Type.Object({ company_gateway: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'x-api-token': Type.String({ examples: ['TOKEN'] }),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/webhooks/:webhook/retry',
    tbValidator('param', Type.Object({ webhook: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'x-api-token': Type.String({ examples: ['TOKEN'] }),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        entity: Type.Optional(Type.String()),
        entity_id: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/filters/:entity',
    tbValidator('param', Type.Object({ entity: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'x-api-token': Type.String({ examples: ['TOKEN'] }),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/live_preview',
    tbValidator(
      'header',
      Type.Object({
        'x-api-token': Type.String({ examples: ['TOKEN'] }),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        entity: Type.Optional(Type.String()),
        entity_id: Type.Optional(Type.String()),
        client_id: Type.Optional(Type.String()),
        line_items: Type.Optional(
          Type.Array(
            Type.Object({
              product_key: Type.Optional(Type.String()),
              notes: Type.Optional(Type.String()),
              cost: Type.Optional(Type.Integer()),
              quantity: Type.Optional(Type.Integer()),
            }),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/companies/:company/logo',
    tbValidator('param', Type.Object({ company: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'x-api-token': Type.String({ examples: ['TOKEN'] }),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/documents/:document/download',
    tbValidator('param', Type.Object({ document: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'x-api-token': Type.String({ examples: ['TOKEN'] }),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/company_users/:user',
    tbValidator('param', Type.Object({ user: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'x-api-token': Type.String({ examples: ['TOKEN'] }),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        company_user: Type.Optional(
          Type.Object({
            notifications: Type.Optional(
              Type.Object({ email: Type.Optional(Type.Array(Type.String())) }),
            ),
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/company_users/:user/flutter_settings',
    tbValidator('param', Type.Object({ user: Type.String() })),
    tbValidator(
      'query',
      Type.Object({ include: Type.Optional(Type.String({ examples: ['first_load'] })) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-api-token': Type.String({ examples: ['TOKEN'] }),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        flutter_settings: Type.Any({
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
    tbValidator(
      'query',
      Type.Object({
        include: Type.Optional(Type.String({ examples: ['first_load'] })),
        index: Type.Optional(Type.String({ examples: ['user'] })),
        per_page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        sort: Type.Optional(
          Type.Array(Type.String(), { examples: [['number|asc', 'balance|desc']] }),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-api-token': Type.String({ examples: ['TOKEN'] }),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/credits',
    tbValidator(
      'query',
      Type.Object({ include: Type.Optional(Type.String({ examples: ['first_load'] })) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-api-token': Type.String({ examples: ['TOKEN'] }),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    tbValidator('json', CreditRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/credits/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({ include: Type.Optional(Type.String({ examples: ['first_load'] })) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-api-token': Type.String({ examples: ['TOKEN'] }),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/credits/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({ include: Type.Optional(Type.String({ examples: ['first_load'] })) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-api-token': Type.String({ examples: ['TOKEN'] }),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    tbValidator('json', CreditRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/credits/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({ include: Type.Optional(Type.String({ examples: ['first_load'] })) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-api-token': Type.String({ examples: ['TOKEN'] }),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/credits/:id/edit',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({ include: Type.Optional(Type.String({ examples: ['first_load'] })) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-api-token': Type.String({ examples: ['TOKEN'] }),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/credits/create',
    tbValidator(
      'query',
      Type.Object({ include: Type.Optional(Type.String({ examples: ['first_load'] })) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-api-token': Type.String({ examples: ['TOKEN'] }),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/credits/bulk',
    tbValidator(
      'query',
      Type.Object({ index: Type.Optional(Type.String({ examples: ['user'] })) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-api-token': Type.String({ examples: ['TOKEN'] }),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    tbValidator('json', GenericBulkActionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/credit/:invitation_key/download',
    tbValidator('param', Type.Object({ invitation_key: Type.String() })),
    tbValidator(
      'query',
      Type.Object({ include: Type.Optional(Type.String({ examples: ['first_load'] })) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-api-token': Type.String({ examples: ['TOKEN'] }),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/credits/:id/upload',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({ include: Type.Optional(Type.String({ examples: ['first_load'] })) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-api-token': Type.String({ examples: ['TOKEN'] }),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    tbValidator(
      'form',
      Type.Object({
        _method: Type.Optional(Type.String({ examples: ['PUT'] })),
        documents: Type.Optional(
          Type.Array(Type.String({ description: 'Array of binary documents for upload' })),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/credits/:credit/:action',
    tbValidator(
      'param',
      Type.Object({
        credit: Type.String(),
        action: Type.Union([
          Type.Literal('mark_paid'),
          Type.Literal('clone_to_credit'),
          Type.Literal('mark_sent'),
          Type.Literal('archive'),
          Type.Literal('restore'),
          Type.Literal('delete'),
          Type.Literal('email'),
          Type.Literal('send_email'),
          Type.Literal('download'),
        ]),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-api-token': Type.String({ examples: ['TOKEN'] }),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/documents/:document',
    tbValidator('param', Type.Object({ document: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'x-api-token': Type.String({ examples: ['TOKEN'] }),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/documents/:document',
    tbValidator('param', Type.Object({ document: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'x-api-token': Type.String({ examples: ['TOKEN'] }),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    tbValidator('json', DocumentUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/documents/:document',
    tbValidator('param', Type.Object({ document: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'x-api-token': Type.String({ examples: ['TOKEN'] }),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/documents/:document/edit',
    tbValidator('param', Type.Object({ document: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'x-api-token': Type.String({ examples: ['TOKEN'] }),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/documents/bulk',
    tbValidator(
      'header',
      Type.Object({
        'x-api-token': Type.String({ examples: ['TOKEN'] }),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    tbValidator('json', DocumentBulkRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/tags',
    tbValidator(
      'query',
      Type.Object({
        index: Type.Optional(Type.String({ examples: ['user'] })),
        per_page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        entity_type: Type.Union([Type.Literal('task'), Type.Literal('project')]),
        filter: Type.Optional(Type.String()),
        sort: Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-api-token': Type.String({ examples: ['TOKEN'] }),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/tags',
    tbValidator(
      'header',
      Type.Object({
        'x-api-token': Type.String({ examples: ['TOKEN'] }),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    tbValidator('json', TagRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/tags/create',
    tbValidator(
      'header',
      Type.Object({
        'x-api-token': Type.String({ examples: ['TOKEN'] }),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/tags/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'x-api-token': Type.String({ examples: ['TOKEN'] }),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/tags/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'x-api-token': Type.String({ examples: ['TOKEN'] }),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        name: Type.Optional(Type.String({ maxLength: 191, examples: ['High priority'] })),
        color: Type.Optional(
          Type.Union([
            Type.String({ pattern: '^#(?:[0-9a-fA-F]{3}){1,2}$', examples: ['#FF5500'] }),
            Type.Null(),
          ]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/tags/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'x-api-token': Type.String({ examples: ['TOKEN'] }),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/tags/:id/edit',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'x-api-token': Type.String({ examples: ['TOKEN'] }),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/tags/bulk',
    tbValidator(
      'query',
      Type.Object({
        action: Type.Union([
          Type.Literal('archive'),
          Type.Literal('restore'),
          Type.Literal('delete'),
        ]),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-api-token': Type.String({ examples: ['TOKEN'] }),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    tbValidator('json', TagBulkActionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/locations',
    tbValidator(
      'query',
      Type.Object({
        index: Type.Optional(Type.String({ examples: ['user'] })),
        per_page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        sort: Type.Optional(Type.Array(Type.String(), { examples: [['name|desc']] })),
        name: Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-api-token': Type.String({ examples: ['TOKEN'] }),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/locations',
    tbValidator(
      'query',
      Type.Object({ index: Type.Optional(Type.String({ examples: ['user'] })) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-api-token': Type.String({ examples: ['TOKEN'] }),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    tbValidator('json', LocationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/locations/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({ index: Type.Optional(Type.String({ examples: ['user'] })) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-api-token': Type.String({ examples: ['TOKEN'] }),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/locations/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({ index: Type.Optional(Type.String({ examples: ['user'] })) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-api-token': Type.String({ examples: ['TOKEN'] }),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    tbValidator('json', LocationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/locations/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'x-api-token': Type.String({ examples: ['TOKEN'] }),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/locations/:id/edit',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({ index: Type.Optional(Type.String({ examples: ['user'] })) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-api-token': Type.String({ examples: ['TOKEN'] }),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/locations/create',
    tbValidator(
      'query',
      Type.Object({ index: Type.Optional(Type.String({ examples: ['user'] })) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-api-token': Type.String({ examples: ['TOKEN'] }),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/locations/bulk',
    tbValidator(
      'query',
      Type.Object({ index: Type.Optional(Type.String({ examples: ['user'] })) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-api-token': Type.String({ examples: ['TOKEN'] }),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    tbValidator('json', GenericBulkActionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/recurring_invoices',
    tbValidator(
      'query',
      Type.Object({
        include: Type.Optional(Type.String({ examples: ['first_load'] })),
        index: Type.Optional(Type.String({ examples: ['user'] })),
        per_page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        sort: Type.Optional(
          Type.Array(Type.String(), { examples: [['number|asc', 'next_send_date|desc']] }),
        ),
        client_id: Type.Optional(Type.String()),
        created_at: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        updated_at: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        is_deleted: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        filter_deleted_clients: Type.Optional(Type.String()),
        vendor_id: Type.Optional(Type.String()),
        filter: Type.Optional(Type.String()),
        client_status: Type.Optional(Type.String()),
        number: Type.Optional(Type.String()),
        product_key: Type.Optional(Type.String()),
        next_send_between: Type.Optional(Type.String()),
        frequency_id: Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-api-token': Type.String({ examples: ['TOKEN'] }),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/recurring_invoices',
    tbValidator(
      'query',
      Type.Object({ include: Type.Optional(Type.String({ examples: ['first_load'] })) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-api-token': Type.String({ examples: ['TOKEN'] }),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    tbValidator('json', RecurringInvoiceRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/recurring_invoices/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({ include: Type.Optional(Type.String({ examples: ['first_load'] })) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-api-token': Type.String({ examples: ['TOKEN'] }),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/recurring_invoices/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({ include: Type.Optional(Type.String({ examples: ['first_load'] })) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-api-token': Type.String({ examples: ['TOKEN'] }),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    tbValidator('json', RecurringInvoiceRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/recurring_invoices/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({ include: Type.Optional(Type.String({ examples: ['first_load'] })) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-api-token': Type.String({ examples: ['TOKEN'] }),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/recurring_invoices/:id/edit',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({ include: Type.Optional(Type.String({ examples: ['first_load'] })) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-api-token': Type.String({ examples: ['TOKEN'] }),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/recurring_invoices/create',
    tbValidator(
      'query',
      Type.Object({ include: Type.Optional(Type.String({ examples: ['first_load'] })) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-api-token': Type.String({ examples: ['TOKEN'] }),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/recurring_invoices/bulk',
    tbValidator(
      'query',
      Type.Object({ index: Type.Optional(Type.String({ examples: ['user'] })) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-api-token': Type.String({ examples: ['TOKEN'] }),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    tbValidator(
      'json',
      Type.Object(
        {
          action: Type.Optional(
            Type.String({
              description:
                'The action to be performed, options include:  \n- `start`  \n  Starts (or restarts) the recurring invoice. **note** if the recurring invoice has been stopped for a long time, it will attempt to catch back up firing a new Invoice every hour per interval that has been missed.  \n  If you do not wish to have the recurring invoice catch up, you should set the next_send_date to the correct date you wish the recurring invoice to commence from.\n- `stop`  \n  Stops the recurring invoice. \n- `send_now`  \n  Force sends the recurring invoice - this option is only available when the recurring invoice is in a draft state.  \n- `restore`  \n  Restores the recurring invoice from an archived or deleted state.\n- `archive`  \n  Archives the recurring invoice. The recurring invoice will not fire in this state.\n- `delete`  \n  Deletes a recurring invoice.  \n',
            }),
          ),
          ids: Type.Optional(
            Type.Array(
              Type.String({
                description:
                  "Array of hashed IDs to be bulk 'actioned - ['D2J234DFA','D2J234DFA','D2J234DFA']",
              }),
            ),
          ),
        },
        { examples: [{ action: 'start', ids: ['D2J234DFA', 'D2J234DFA', 'D2J234DFA'] }] },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/recurring_invoices/:id/upload',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({ include: Type.Optional(Type.String({ examples: ['first_load'] })) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-api-token': Type.String({ examples: ['TOKEN'] }),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    tbValidator(
      'form',
      Type.Object({
        _method: Type.Optional(Type.String({ examples: ['PUT'] })),
        documents: Type.Optional(
          Type.Array(Type.String({ description: 'Array of binary documents for upload' })),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/tasks',
    tbValidator(
      'query',
      Type.Object({
        include: Type.Optional(Type.String({ examples: ['first_load'] })),
        index: Type.Optional(Type.String({ examples: ['user'] })),
        per_page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        sort: Type.Optional(Type.Array(Type.String(), { examples: [['due_date|asc', 'id|desc']] })),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-api-token': Type.String({ examples: ['TOKEN'] }),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/tasks',
    tbValidator(
      'query',
      Type.Object({ include: Type.Optional(Type.String({ examples: ['first_load'] })) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-api-token': Type.String({ examples: ['TOKEN'] }),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    tbValidator('json', TaskRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/tasks/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({ include: Type.Optional(Type.String({ examples: ['first_load'] })) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-api-token': Type.String({ examples: ['TOKEN'] }),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/tasks/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({ include: Type.Optional(Type.String({ examples: ['first_load'] })) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-api-token': Type.String({ examples: ['TOKEN'] }),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    tbValidator('json', TaskRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/tasks/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({ include: Type.Optional(Type.String({ examples: ['first_load'] })) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-api-token': Type.String({ examples: ['TOKEN'] }),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/tasks/:id/edit',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({ include: Type.Optional(Type.String({ examples: ['first_load'] })) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-api-token': Type.String({ examples: ['TOKEN'] }),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/tasks/create',
    tbValidator(
      'query',
      Type.Object({ include: Type.Optional(Type.String({ examples: ['first_load'] })) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-api-token': Type.String({ examples: ['TOKEN'] }),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/tasks/bulk',
    tbValidator(
      'query',
      Type.Object({ index: Type.Optional(Type.String({ examples: ['user'] })) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-api-token': Type.String({ examples: ['TOKEN'] }),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    tbValidator('json', GenericBulkActionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/tasks/:id/upload',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({ include: Type.Optional(Type.String({ examples: ['first_load'] })) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-api-token': Type.String({ examples: ['TOKEN'] }),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    tbValidator(
      'form',
      Type.Object({
        _method: Type.Optional(Type.String({ examples: ['PUT'] })),
        documents: Type.Optional(
          Type.Array(Type.String({ description: 'Array of binary documents for upload' })),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/tasks/sort',
    tbValidator(
      'query',
      Type.Object({ include: Type.Optional(Type.String({ examples: ['first_load'] })) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-api-token': Type.String({ examples: ['TOKEN'] }),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    tbValidator('json', TaskSortRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/designs/set/default',
    tbValidator(
      'header',
      Type.Object({
        'x-api-token': Type.String({ examples: ['TOKEN'] }),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    tbValidator('json', DesignDefaultRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/quotes',
    tbValidator(
      'query',
      Type.Object({
        include: Type.Optional(Type.String({ examples: ['first_load'] })),
        index: Type.Optional(Type.String({ examples: ['user'] })),
        per_page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        sort: Type.Optional(Type.Array(Type.String(), { examples: [['number|asc', 'id|desc']] })),
        status: Type.Optional(Type.String()),
        client_id: Type.Optional(Type.String()),
        created_at: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        updated_at: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        is_deleted: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        filter_deleted_clients: Type.Optional(Type.String()),
        vendor_id: Type.Optional(Type.String()),
        filter: Type.Optional(Type.String()),
        client_status: Type.Optional(Type.String()),
        number: Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-api-token': Type.String({ examples: ['TOKEN'] }),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/quotes',
    tbValidator(
      'query',
      Type.Object({ include: Type.Optional(Type.String({ examples: ['first_load'] })) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-api-token': Type.String({ examples: ['TOKEN'] }),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    tbValidator('json', QuoteRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/quotes/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({ include: Type.Optional(Type.String({ examples: ['first_load'] })) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-api-token': Type.String({ examples: ['TOKEN'] }),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/quotes/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({ include: Type.Optional(Type.String({ examples: ['first_load'] })) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-api-token': Type.String({ examples: ['TOKEN'] }),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    tbValidator('json', QuoteRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/quotes/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({ include: Type.Optional(Type.String({ examples: ['first_load'] })) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-api-token': Type.String({ examples: ['TOKEN'] }),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/quotes/:id/edit',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({ include: Type.Optional(Type.String({ examples: ['first_load'] })) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-api-token': Type.String({ examples: ['TOKEN'] }),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/quotes/create',
    tbValidator(
      'query',
      Type.Object({ include: Type.Optional(Type.String({ examples: ['first_load'] })) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-api-token': Type.String({ examples: ['TOKEN'] }),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/quotes/bulk',
    tbValidator(
      'query',
      Type.Object({ index: Type.Optional(Type.String({ examples: ['user'] })) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-api-token': Type.String({ examples: ['TOKEN'] }),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    tbValidator(
      'json',
      Type.Object(
        {
          action: Type.Optional(
            Type.String({
              description:
                'The action to be performed, options include:  \n- `approve`  \n  Bulk approve an array of quotes  \n- `convert`  \n  Bulk convert an array of quotes to invoices  \n- `send_email`  \n  Bulk send an array of quotes as emails  \n- `mark_sent`  \n  Bulk mark an array of quotes as sent  \n- `restore`  \n  Restores an array of quotes  \n- `delete`  \n  Deletes an array of invoices  \n- `archive`  \n  Archives an array of invoices  \n',
            }),
          ),
          ids: Type.Optional(
            Type.Array(
              Type.String({
                description:
                  "Array of hashed IDs to be bulk 'actioned - ['D2J234DFA','D2J234DFA','D2J234DFA']",
              }),
            ),
          ),
        },
        { examples: [{ action: 'convert', ids: ['D2J234DFA', 'D2J234DFA', 'D2J234DFA'] }] },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/quotes/:id/:action',
    tbValidator('param', Type.Object({ id: Type.String(), action: Type.String() })),
    tbValidator(
      'query',
      Type.Object({ include: Type.Optional(Type.String({ examples: ['first_load'] })) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-api-token': Type.String({ examples: ['TOKEN'] }),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/quote/:invitation_key/download',
    tbValidator('param', Type.Object({ invitation_key: Type.String() })),
    tbValidator(
      'query',
      Type.Object({ include: Type.Optional(Type.String({ examples: ['first_load'] })) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-api-token': Type.String({ examples: ['TOKEN'] }),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/quotes/:id/upload',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({ include: Type.Optional(Type.String({ examples: ['first_load'] })) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-api-token': Type.String({ examples: ['TOKEN'] }),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    tbValidator(
      'form',
      Type.Object({
        _method: Type.Optional(Type.String({ examples: ['PUT'] })),
        documents: Type.Optional(
          Type.Array(Type.String({ description: 'Array of binary documents for upload' })),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/invoices',
    tbValidator(
      'query',
      Type.Object({
        include: Type.Optional(Type.String({ examples: ['first_load'] })),
        index: Type.Optional(Type.String({ examples: ['user'] })),
        per_page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        sort: Type.Optional(
          Type.Array(Type.String(), { examples: [['number|asc', 'balance|desc']] }),
        ),
        status: Type.Optional(Type.String()),
        client_id: Type.Optional(Type.String()),
        created_at: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        updated_at: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        is_deleted: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        filter_deleted_clients: Type.Optional(Type.String()),
        vendor_id: Type.Optional(Type.String()),
        client_status: Type.Optional(Type.String()),
        number: Type.Optional(Type.String()),
        filter: Type.Optional(Type.String()),
        without_deleted_clients: Type.Optional(Type.String()),
        overdue: Type.Optional(Type.String()),
        payable: Type.Optional(Type.String()),
        private_notes: Type.Optional(Type.String()),
        date: Type.Optional(Type.String()),
        date_range: Type.Optional(Type.String()),
        status_id: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-api-token': Type.String({ examples: ['TOKEN'] }),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/invoices',
    tbValidator(
      'query',
      Type.Object({ include: Type.Optional(Type.String({ examples: ['first_load'] })) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-api-token': Type.String({ examples: ['TOKEN'] }),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    tbValidator('json', InvoiceRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/invoices/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({ include: Type.Optional(Type.String({ examples: ['first_load'] })) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-api-token': Type.String({ examples: ['TOKEN'] }),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/invoices/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({ include: Type.Optional(Type.String({ examples: ['first_load'] })) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-api-token': Type.String({ examples: ['TOKEN'] }),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    tbValidator('json', InvoiceRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/invoices/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({ include: Type.Optional(Type.String({ examples: ['first_load'] })) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-api-token': Type.String({ examples: ['TOKEN'] }),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/invoices/:id/edit',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({ include: Type.Optional(Type.String({ examples: ['first_load'] })) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-api-token': Type.String({ examples: ['TOKEN'] }),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v1/invoices/create', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/v1/invoices/bulk',
    tbValidator(
      'query',
      Type.Object({ index: Type.Optional(Type.String({ examples: ['user'] })) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-api-token': Type.String({ examples: ['TOKEN'] }),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    tbValidator(
      'json',
      Type.Object(
        {
          email_type: Type.Optional(
            Type.String({
              description:
                'The email type to be sent, when bulk emailing invoices options include:\n- `invoice` (default)\n- `quote`\n- `credit`\n- `payment`\n- `payment_partial`\n- `statement`\n- `reminder1`\n- `reminder2`\n- `reminder3`\n- `reminder_endless`\n- `custom1`\n- `custom2`\n- `custom3`\n- `purchase_order`\n- `email_quote_template_reminder1`\n',
            }),
          ),
          action: Type.Optional(
            Type.String({
              description:
                'The action to be performed, options include:  \n- `bulk_download`  \n  Bulk download an array of invoice PDFs (These are sent to the admin via email.)  \n- `download`  \n  Download a single PDF. (Returns a single PDF object)  \n- `bulk_print`  \n  Merges an array of Invoice PDFs for easy one click printing.  \n- `auto_bill`  \n  Attempts to automatically bill the invoices with the payment method on file.  \n- `clone_to_invoice`  \n  Returns a clone of the invoice.  \n- `clone_to_quote`  \n  Returns a quote cloned using the properties of the given invoice.  \n- `mark_paid`  \n  Marks an array of invoices as paid.  \n- `mark_sent`  \n  Marks an array of invoices as sent.  \n- `restore`  \n  Restores an array of invoices  \n- `delete`  \n  Deletes an array of invoices  \n- `archive`  \n  Archives an array of invoices  \n- `cancel`  \n  Cancels an array of invoices  \n- `email`  \n  Emails an array of invoices  \n- `send_email`  \n  Emails an array of invoices. Requires additional properties to be sent. `email_type`  \n',
            }),
          ),
          ids: Type.Optional(
            Type.Array(
              Type.String({
                description:
                  "Array of hashed IDs to be bulk 'actioned - ['D2J234DFA','D2J234DFA','D2J234DFA']",
              }),
            ),
          ),
        },
        { examples: [{ action: 'bulk_download', ids: ['D2J234DFA', 'D2J234DFA', 'D2J234DFA'] }] },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/invoices/:id/:action',
    tbValidator('param', Type.Object({ id: Type.String(), action: Type.String() })),
    tbValidator(
      'query',
      Type.Object({ include: Type.Optional(Type.String({ examples: ['first_load'] })) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-api-token': Type.String({ examples: ['TOKEN'] }),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/invoice/:invitation_key/download',
    tbValidator('param', Type.Object({ invitation_key: Type.String() })),
    tbValidator(
      'query',
      Type.Object({ include: Type.Optional(Type.String({ examples: ['first_load'] })) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-api-token': Type.String({ examples: ['TOKEN'] }),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/invoices/:id/download',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'x-api-token': Type.String({ examples: ['TOKEN'] }),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/invoices/:id/delivery_note',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({ include: Type.Optional(Type.String({ examples: ['first_load'] })) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-api-token': Type.String({ examples: ['TOKEN'] }),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/invoices/:id/upload',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({ include: Type.Optional(Type.String({ examples: ['first_load'] })) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-api-token': Type.String({ examples: ['TOKEN'] }),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    tbValidator(
      'form',
      Type.Object({
        _method: Type.Optional(Type.String({ examples: ['PUT'] })),
        documents: Type.Optional(
          Type.Array(Type.String({ description: 'Array of binary documents for upload' })),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/invoices/:invoice/payment_schedule',
    tbValidator('param', Type.Object({ invoice: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'x-api-token': Type.String({ examples: ['TOKEN'] }),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    tbValidator('json', InvoicePaymentScheduleRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/invoices/:invoice/payment_schedule',
    tbValidator('param', Type.Object({ invoice: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'x-api-token': Type.String({ examples: ['TOKEN'] }),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/invoices/update_reminders',
    tbValidator(
      'header',
      Type.Object({
        'x-api-token': Type.String({ examples: ['TOKEN'] }),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/projects',
    tbValidator(
      'query',
      Type.Object({
        include: Type.Optional(Type.String({ examples: ['first_load'] })),
        index: Type.Optional(Type.String({ examples: ['user'] })),
        per_page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        sort: Type.Optional(
          Type.Array(Type.String(), { examples: [['name|asc', 'due_date|desc']] }),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-api-token': Type.String({ examples: ['TOKEN'] }),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/projects',
    tbValidator(
      'query',
      Type.Object({ include: Type.Optional(Type.String({ examples: ['first_load'] })) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-api-token': Type.String({ examples: ['TOKEN'] }),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    tbValidator('json', ProjectRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/projects/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({ include: Type.Optional(Type.String({ examples: ['first_load'] })) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-api-token': Type.String({ examples: ['TOKEN'] }),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/projects/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({ include: Type.Optional(Type.String({ examples: ['first_load'] })) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-api-token': Type.String({ examples: ['TOKEN'] }),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    tbValidator('json', ProjectRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/projects/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({ include: Type.Optional(Type.String({ examples: ['first_load'] })) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-api-token': Type.String({ examples: ['TOKEN'] }),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/projects/:id/edit',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({ include: Type.Optional(Type.String({ examples: ['first_load'] })) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-api-token': Type.String({ examples: ['TOKEN'] }),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/projects/create',
    tbValidator(
      'query',
      Type.Object({ include: Type.Optional(Type.String({ examples: ['first_load'] })) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-api-token': Type.String({ examples: ['TOKEN'] }),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/projects/bulk',
    tbValidator(
      'query',
      Type.Object({ index: Type.Optional(Type.String({ examples: ['user'] })) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-api-token': Type.String({ examples: ['TOKEN'] }),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    tbValidator('json', GenericBulkActionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/projects/:id/upload',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({ include: Type.Optional(Type.String({ examples: ['first_load'] })) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-api-token': Type.String({ examples: ['TOKEN'] }),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    tbValidator(
      'form',
      Type.Object({
        _method: Type.Optional(Type.String({ examples: ['PUT'] })),
        documents: Type.Optional(
          Type.Array(Type.String({ description: 'Array of binary documents for upload' })),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/vendors',
    tbValidator(
      'query',
      Type.Object({
        include: Type.Optional(Type.String({ examples: ['first_load'] })),
        index: Type.Optional(Type.String({ examples: ['user'] })),
        per_page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        sort: Type.Optional(Type.Array(Type.String(), { examples: [['name|asc', 'id|desc']] })),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-api-token': Type.String({ examples: ['TOKEN'] }),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/vendors',
    tbValidator(
      'query',
      Type.Object({ include: Type.Optional(Type.String({ examples: ['first_load'] })) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-api-token': Type.String({ examples: ['TOKEN'] }),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    tbValidator('json', VendorRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/vendors/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({ include: Type.Optional(Type.String({ examples: ['first_load'] })) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-api-token': Type.String({ examples: ['TOKEN'] }),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/vendors/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({ include: Type.Optional(Type.String({ examples: ['first_load'] })) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-api-token': Type.String({ examples: ['TOKEN'] }),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    tbValidator('json', VendorRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/vendors/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({ include: Type.Optional(Type.String({ examples: ['first_load'] })) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-api-token': Type.String({ examples: ['TOKEN'] }),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/vendors/:id/edit',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({ include: Type.Optional(Type.String({ examples: ['first_load'] })) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-api-token': Type.String({ examples: ['TOKEN'] }),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/vendors/create',
    tbValidator(
      'query',
      Type.Object({ include: Type.Optional(Type.String({ examples: ['first_load'] })) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-api-token': Type.String({ examples: ['TOKEN'] }),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/vendors/bulk',
    tbValidator(
      'query',
      Type.Object({ index: Type.Optional(Type.String({ examples: ['user'] })) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-api-token': Type.String({ examples: ['TOKEN'] }),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    tbValidator('json', GenericBulkActionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/vendors/:id/upload',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({ include: Type.Optional(Type.String({ examples: ['first_load'] })) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-api-token': Type.String({ examples: ['TOKEN'] }),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    tbValidator(
      'form',
      Type.Object({
        _method: Type.Optional(Type.String({ examples: ['PUT'] })),
        documents: Type.Optional(
          Type.Array(Type.String({ description: 'Array of binary documents for upload' })),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/payments',
    tbValidator(
      'query',
      Type.Object({
        include: Type.Optional(Type.String({ examples: ['first_load'] })),
        index: Type.Optional(Type.String({ examples: ['user'] })),
        per_page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        sort: Type.Optional(Type.Array(Type.String(), { examples: [['date|desc', 'amount|asc']] })),
        status: Type.Optional(Type.String()),
        client_id: Type.Optional(Type.String()),
        created_at: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        updated_at: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        is_deleted: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        filter_deleted_clients: Type.Optional(Type.String()),
        vendor_id: Type.Optional(Type.String()),
        filter: Type.Optional(Type.String()),
        number: Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-api-token': Type.String({ examples: ['TOKEN'] }),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/payments',
    tbValidator(
      'query',
      Type.Object({
        include: Type.Optional(Type.String({ examples: ['first_load'] })),
        email_receipt: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-api-token': Type.String({ examples: ['TOKEN'] }),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    tbValidator('json', PaymentRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/payments/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({ include: Type.Optional(Type.String({ examples: ['first_load'] })) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-api-token': Type.String({ examples: ['TOKEN'] }),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/payments/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({ include: Type.Optional(Type.String({ examples: ['first_load'] })) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-api-token': Type.String({ examples: ['TOKEN'] }),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    tbValidator('json', PaymentRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/payments/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({ include: Type.Optional(Type.String({ examples: ['first_load'] })) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-api-token': Type.String({ examples: ['TOKEN'] }),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/payments/:id/edit',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({ include: Type.Optional(Type.String({ examples: ['first_load'] })) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-api-token': Type.String({ examples: ['TOKEN'] }),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/payments/create',
    tbValidator(
      'query',
      Type.Object({ include: Type.Optional(Type.String({ examples: ['first_load'] })) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-api-token': Type.String({ examples: ['TOKEN'] }),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/payments/refund',
    tbValidator(
      'query',
      Type.Object({ include: Type.Optional(Type.String({ examples: ['first_load'] })) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-api-token': Type.String({ examples: ['TOKEN'] }),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    tbValidator('json', PaymentSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/payments/bulk',
    tbValidator(
      'query',
      Type.Object({ index: Type.Optional(Type.String({ examples: ['user'] })) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-api-token': Type.String({ examples: ['TOKEN'] }),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    tbValidator('json', GenericBulkActionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/payments/:id/upload',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({ include: Type.Optional(Type.String({ examples: ['first_load'] })) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-api-token': Type.String({ examples: ['TOKEN'] }),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    tbValidator(
      'form',
      Type.Object({
        _method: Type.Optional(Type.String({ examples: ['PUT'] })),
        documents: Type.Optional(
          Type.Array(Type.String({ description: 'Array of binary documents for upload' })),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/emails/clientHistory/:client',
    tbValidator('param', Type.Object({ client: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'x-api-token': Type.String({ examples: ['TOKEN'] }),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/emails/entityHistory',
    tbValidator(
      'header',
      Type.Object({
        'x-api-token': Type.String({ examples: ['TOKEN'] }),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    tbValidator('json', EntityEmailHistoryRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/clients',
    tbValidator(
      'query',
      Type.Object({
        include: Type.Optional(Type.String()),
        index: Type.Optional(Type.String({ examples: ['user'] })),
        per_page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        sort: Type.Optional(
          Type.Array(Type.String(), { examples: [['name|desc', 'balance|asc']] }),
        ),
        status: Type.Optional(Type.String()),
        created_at: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        updated_at: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        is_deleted: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        filter_deleted_clients: Type.Optional(Type.String()),
        name: Type.Optional(Type.String()),
        balance: Type.Optional(Type.String()),
        between_balance: Type.Optional(Type.String()),
        email: Type.Optional(Type.String()),
        id_number: Type.Optional(Type.String()),
        number: Type.Optional(Type.String()),
        filter: Type.Optional(Type.String()),
        group: Type.Optional(Type.String()),
        client_id: Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-api-token': Type.String({ examples: ['TOKEN'] }),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/clients',
    tbValidator(
      'query',
      Type.Object({
        index: Type.Optional(Type.String({ examples: ['user'] })),
        include: Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-api-token': Type.String({ examples: ['TOKEN'] }),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    tbValidator('json', ClientRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/clients/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        index: Type.Optional(Type.String({ examples: ['user'] })),
        include: Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-api-token': Type.String({ examples: ['TOKEN'] }),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/clients/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        index: Type.Optional(Type.String({ examples: ['user'] })),
        include: Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-api-token': Type.String({ examples: ['TOKEN'] }),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    tbValidator('json', ClientRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/clients/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        index: Type.Optional(Type.String({ examples: ['user'] })),
        include: Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-api-token': Type.String({ examples: ['TOKEN'] }),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/clients/:id/edit',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        index: Type.Optional(Type.String({ examples: ['user'] })),
        include: Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-api-token': Type.String({ examples: ['TOKEN'] }),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/clients/create',
    tbValidator(
      'query',
      Type.Object({
        index: Type.Optional(Type.String({ examples: ['user'] })),
        include: Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-api-token': Type.String({ examples: ['TOKEN'] }),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/clients/bulk',
    tbValidator(
      'query',
      Type.Object({
        index: Type.Optional(Type.String({ examples: ['user'] })),
        include: Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-api-token': Type.String({ examples: ['TOKEN'] }),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    tbValidator('json', GenericBulkActionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/clients/:id/upload',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        index: Type.Optional(Type.String({ examples: ['user'] })),
        include: Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-api-token': Type.String({ examples: ['TOKEN'] }),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    tbValidator(
      'form',
      Type.Object({
        _method: Type.Optional(Type.String({ examples: ['POST'] })),
        'documents[]': Type.Optional(
          Type.Array(Type.String({ description: 'The file contents' }), {
            description:
              "Array of files to upload. The files should be sent with the key name 'documents[]'.\n\nSupported file types:\n- PDF (.pdf)\n- Word (.doc, .docx)\n- Excel (.xls, .xlsx)\n- Images (.jpg, .jpeg, .png)\n- Text (.txt)\n\nMaximum file size: 20MB per file\n",
            examples: [['@/path/to/document.pdf']],
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/clients/:id/purge',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'x-api-token': Type.String({ examples: ['TOKEN'] }),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
        'x-api-password': Type.String({ examples: ['supersecretpassword'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/clients/:id/:mergeable_client_hashed_id/merge',
    tbValidator(
      'param',
      Type.Object({ id: Type.String(), mergeable_client_hashed_id: Type.String() }),
    ),
    tbValidator(
      'query',
      Type.Object({
        index: Type.Optional(Type.String({ examples: ['user'] })),
        include: Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-api-token': Type.String({ examples: ['TOKEN'] }),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
        'x-api-password': Type.String({ examples: ['supersecretpassword'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/client_statement',
    tbValidator(
      'query',
      Type.Object({
        index: Type.Optional(Type.String({ examples: ['user'] })),
        include: Type.Optional(Type.String()),
        send_email: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-api-token': Type.String({ examples: ['TOKEN'] }),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        start_date: Type.Optional(
          Type.String({ description: 'The start date of the statement period - format Y-m-d' }),
        ),
        end_date: Type.Optional(
          Type.String({ description: 'The start date of the statement period - format Y-m-d' }),
        ),
        client_id: Type.Optional(Type.String({ description: 'The hashed ID of the client' })),
        show_payments_table: Type.Optional(
          Type.Boolean({ description: 'Flag which determines if the payments table is shown' }),
        ),
        show_credits_table: Type.Optional(
          Type.Boolean({ description: 'Flag which determines if the credits table is shown' }),
        ),
        show_aging_table: Type.Optional(
          Type.Boolean({ description: 'Flag which determines if the aging table is shown' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/reactivate_email/:bounce_id',
    tbValidator('param', Type.Object({ bounce_id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        index: Type.Optional(Type.String({ examples: ['user'] })),
        include: Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-api-token': Type.String({ examples: ['TOKEN'] }),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/clients/:client/updateTaxData',
    tbValidator('param', Type.Object({ client: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        index: Type.Optional(Type.String({ examples: ['user'] })),
        include: Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-api-token': Type.String({ examples: ['TOKEN'] }),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/clients/:client/documents',
    tbValidator('param', Type.Object({ client: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        per_page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        filter: Type.Optional(Type.String()),
        sort: Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-api-token': Type.String({ examples: ['TOKEN'] }),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/clients/:client/show_settings',
    tbValidator('param', Type.Object({ client: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'x-api-token': Type.String({ examples: ['TOKEN'] }),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/clients/:client/vat_status',
    tbValidator('param', Type.Object({ client: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'x-api-token': Type.String({ examples: ['TOKEN'] }),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/purchase_orders',
    tbValidator(
      'query',
      Type.Object({
        include: Type.Optional(Type.String({ examples: ['first_load'] })),
        index: Type.Optional(Type.String({ examples: ['user'] })),
        per_page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        sort: Type.Optional(Type.Array(Type.String(), { examples: [['number|asc', 'date|desc']] })),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-api-token': Type.String({ examples: ['TOKEN'] }),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/purchase_orders',
    tbValidator(
      'query',
      Type.Object({ include: Type.Optional(Type.String({ examples: ['first_load'] })) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-api-token': Type.String({ examples: ['TOKEN'] }),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    tbValidator('json', PurchaseOrderRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/purchase_orders/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({ include: Type.Optional(Type.String({ examples: ['first_load'] })) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-api-token': Type.String({ examples: ['TOKEN'] }),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/purchase_orders/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({ include: Type.Optional(Type.String({ examples: ['first_load'] })) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-api-token': Type.String({ examples: ['TOKEN'] }),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    tbValidator('json', PurchaseOrderRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/purchase_orders/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({ include: Type.Optional(Type.String({ examples: ['first_load'] })) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-api-token': Type.String({ examples: ['TOKEN'] }),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/purchase_orders/:id/edit',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({ include: Type.Optional(Type.String({ examples: ['first_load'] })) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-api-token': Type.String({ examples: ['TOKEN'] }),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/purchase_orders/create',
    tbValidator(
      'query',
      Type.Object({ include: Type.Optional(Type.String({ examples: ['first_load'] })) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-api-token': Type.String({ examples: ['TOKEN'] }),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/purchase_orders/bulk',
    tbValidator(
      'query',
      Type.Object({ index: Type.Optional(Type.String({ examples: ['user'] })) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-api-token': Type.String({ examples: ['TOKEN'] }),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    tbValidator('json', GenericBulkActionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/purchase_orders/:id/:action',
    tbValidator('param', Type.Object({ id: Type.String(), action: Type.String() })),
    tbValidator(
      'query',
      Type.Object({ include: Type.Optional(Type.String({ examples: ['first_load'] })) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-api-token': Type.String({ examples: ['TOKEN'] }),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/purchase_orders/:id/upload',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({ include: Type.Optional(Type.String({ examples: ['first_load'] })) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-api-token': Type.String({ examples: ['TOKEN'] }),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    tbValidator(
      'form',
      Type.Object({
        _method: Type.Optional(Type.String({ examples: ['PUT'] })),
        documents: Type.Optional(
          Type.Array(Type.String({ description: 'Array of binary documents for upload' })),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/purchase_order/:invitation_key/download',
    tbValidator('param', Type.Object({ invitation_key: Type.String() })),
    tbValidator(
      'query',
      Type.Object({ include: Type.Optional(Type.String({ examples: ['first_load'] })) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-api-token': Type.String({ examples: ['TOKEN'] }),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/charts/chart_summary',
    tbValidator(
      'header',
      Type.Object({
        'x-api-token': Type.String({ examples: ['TOKEN'] }),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    tbValidator('json', ChartDateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/charts/entity_totals',
    tbValidator(
      'header',
      Type.Object({
        'x-api-token': Type.String({ examples: ['TOKEN'] }),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        entity: Type.Union(
          [
            Type.Literal('clients'),
            Type.Literal('invoices'),
            Type.Literal('quotes'),
            Type.Literal('credits'),
            Type.Literal('payments'),
            Type.Literal('recurring_invoices'),
            Type.Literal('purchase_orders'),
            Type.Literal('expenses'),
            Type.Literal('recurring_expenses'),
          ],
          {
            description:
              'clients: balance. invoices: balance of sent and partial invoices. quotes: amount of sent and approved quotes that are not converted or expired. credits: balance of sent and partial credits. payments: unapplied amount, less refunds of it, of completed and partially refunded payments. recurring_invoices: amount of active recurring invoices. purchase_orders: balance of sent and accepted purchase orders. expenses: amount with exclusive taxes of expenses to be invoiced that are not invoiced. recurring_expenses: amount with exclusive taxes of active recurring expenses with cycles remaining.',
          },
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/charts/analytics_summary',
    tbValidator(
      'header',
      Type.Object({
        'x-api-token': Type.String({ examples: ['TOKEN'] }),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    tbValidator('json', ChartDateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/charts/analytics_totals',
    tbValidator(
      'header',
      Type.Object({
        'x-api-token': Type.String({ examples: ['TOKEN'] }),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    tbValidator('json', ChartDateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/charts/cashflow_forecast',
    tbValidator(
      'header',
      Type.Object({
        'x-api-token': Type.String({ examples: ['TOKEN'] }),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    tbValidator('json', ChartForecastRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/charts/client_payment_analytics',
    tbValidator(
      'header',
      Type.Object({
        'x-api-token': Type.String({ examples: ['TOKEN'] }),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    tbValidator('json', ChartDateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/charts/project_analytics/:project',
    tbValidator('param', Type.Object({ project: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'x-api-token': Type.String({ examples: ['TOKEN'] }),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    tbValidator('json', ChartDateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/charts/project_burnup/:project',
    tbValidator('param', Type.Object({ project: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'x-api-token': Type.String({ examples: ['TOKEN'] }),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    tbValidator('json', ProjectBurnupRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/products',
    tbValidator(
      'query',
      Type.Object({
        include: Type.Optional(Type.String({ examples: ['first_load'] })),
        index: Type.Optional(Type.String({ examples: ['user'] })),
        per_page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        sort: Type.Optional(
          Type.Array(Type.String(), { examples: [['product_key|asc', 'id|desc']] }),
        ),
        status: Type.Optional(Type.String()),
        client_id: Type.Optional(Type.String()),
        created_at: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        updated_at: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        is_deleted: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        filter_deleted_clients: Type.Optional(Type.String()),
        vendor_id: Type.Optional(Type.String()),
        filter: Type.Optional(Type.String()),
        product_key: Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-api-token': Type.String({ examples: ['TOKEN'] }),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/products',
    tbValidator(
      'query',
      Type.Object({ include: Type.Optional(Type.String({ examples: ['first_load'] })) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-api-token': Type.String({ examples: ['TOKEN'] }),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    tbValidator('json', ProductRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/products/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({ include: Type.Optional(Type.String({ examples: ['first_load'] })) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-api-token': Type.String({ examples: ['TOKEN'] }),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/products/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({ include: Type.Optional(Type.String({ examples: ['first_load'] })) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-api-token': Type.String({ examples: ['TOKEN'] }),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    tbValidator('json', ProductRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/products/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({ include: Type.Optional(Type.String({ examples: ['first_load'] })) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-api-token': Type.String({ examples: ['TOKEN'] }),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/products/:id/edit',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({ include: Type.Optional(Type.String({ examples: ['first_load'] })) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-api-token': Type.String({ examples: ['TOKEN'] }),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/products/create',
    tbValidator(
      'query',
      Type.Object({ include: Type.Optional(Type.String({ examples: ['first_load'] })) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-api-token': Type.String({ examples: ['TOKEN'] }),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/products/bulk',
    tbValidator(
      'query',
      Type.Object({ index: Type.Optional(Type.String({ examples: ['user'] })) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-api-token': Type.String({ examples: ['TOKEN'] }),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    tbValidator('json', ProductBulkActionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/products/:id/upload',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('query', Type.Object({ include: Type.Optional(Type.String()) })),
    tbValidator(
      'header',
      Type.Object({
        'x-api-token': Type.String({ examples: ['TOKEN'] }),
        'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }),
      }),
    ),
    tbValidator(
      'form',
      Type.Object({
        _method: Type.Optional(Type.String({ examples: ['POST'] })),
        documents: Type.Optional(Type.Array(Type.Any())),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
