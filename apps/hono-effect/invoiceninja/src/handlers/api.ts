import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(Schema.String),
          include_static: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['include_static=true'] }),
          ),
          clear_cache: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['clear_cache=true'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-secret': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['password'] }),
          ),
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          email: Schema.String.annotate({
            description: 'The users email address.',
            jsonSchemaExamples: ['demo@invoiceninja.com'],
          }),
          password: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The user password. Optional when performing passkey passwordless login.',
              jsonSchemaExamples: ['Password0'],
            }),
          ),
          one_time_password: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The one time password if 2FA is enabled',
              jsonSchemaExamples: ['123456'],
            }),
          ),
          passkey_challenge_token: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Challenge token returned by passkey login options or second-factor challenge.',
              jsonSchemaExamples: ['f8f0cf1f4f6c4de5b6d6c5d4a0f8e5b2b89e1f1a'],
            }),
          ),
          passkey_authentication: Schema.optionalKey(
            Schema.Unknown.annotate({ description: 'WebAuthn assertion payload.' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/activities',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(Schema.String),
          index: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['user'] })),
          per_page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt())
              .annotate({ jsonSchemaExamples: [20] }),
          ),
          page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt())
              .annotate({ jsonSchemaExamples: [1] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/activities/download_entity/:activity_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ activity_id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ include: Schema.optionalKey(Schema.String) })),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/activities/entity',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(Schema.Struct({}))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/activities/notes',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(Schema.Struct({}))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/passkeys/login/options',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          email: Schema.String.annotate({ jsonSchemaExamples: ['demo@invoiceninja.com'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/settings/passkeys',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/settings/passkeys',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }) }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          challenge_token: Schema.String,
          credential: Schema.Unknown,
          name: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/settings/passkeys/options',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/settings/passkeys/:passkey',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ passkey: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/refresh',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          updated_at: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            ).pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            ),
          ),
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
          include_static: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['include_static=true'] }),
          ),
          clear_cache: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['clear_cache=true'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          updated_at: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'Return only data changed since this Unix timestamp; 0 or absent returns everything',
            }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/bank_integrations',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(Schema.String),
          index: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['user'] })),
          rows: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            ).pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            ),
          ),
          per_page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt())
              .annotate({ jsonSchemaExamples: [20] }),
          ),
          page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt())
              .annotate({ jsonSchemaExamples: [1] }),
          ),
          sort: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ).annotate({ jsonSchemaExamples: [['id|desc']] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/bank_integrations',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(BankIntegrationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/bank_integrations/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/bank_integrations/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(BankIntegrationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/bank_integrations/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/bank_integrations/:id/edit',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/bank_integrations/create',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/bank_integrations/bulk',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['user'] })),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(GenericBulkActionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/bank_integrations/refresh_accounts',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/bank_integrations/remove_account/:acc_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ acc_id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/bank_integrations/get_transactions/:acc_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ acc_id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/bank_transactions',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
          index: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['user'] })),
          rows: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            ).pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            ),
          ),
          per_page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt())
              .annotate({ jsonSchemaExamples: [20] }),
          ),
          page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt())
              .annotate({ jsonSchemaExamples: [1] }),
          ),
          sort: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ).annotate({ jsonSchemaExamples: [['date|desc', 'amount|asc']] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/bank_transactions',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(BankTransactionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/bank_transactions/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/bank_transactions/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(BankTransactionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/bank_transactions/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/bank_transactions/:id/edit',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/bank_transactions/create',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/bank_transactions/bulk',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['user'] })),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(GenericBulkActionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/bank_transactions/match',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['user'] })),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          transactions: Schema.Array(
            Schema.Struct({
              id: Schema.String.annotate({ description: 'The hashed id of the bank transaction' }),
              invoice_ids: Schema.optionalKey(
                Schema.NullOr(Schema.String).annotate({
                  description:
                    'Comma separated hashed invoice ids to pay with a credit transaction',
                }),
              ),
              payment_id: Schema.optionalKey(
                Schema.NullOr(Schema.String).annotate({
                  description: 'The hashed id of an existing payment to link',
                }),
              ),
              expense_id: Schema.optionalKey(
                Schema.NullOr(Schema.String).annotate({
                  description:
                    'Comma separated hashed ids of existing expenses to link to a debit transaction',
                }),
              ),
              vendor_id: Schema.optionalKey(
                Schema.NullOr(Schema.String).annotate({
                  description:
                    'The hashed vendor id for the expense created from a debit transaction',
                }),
              ),
              ninja_category_id: Schema.optionalKey(
                Schema.NullOr(Schema.String).annotate({
                  description: 'The hashed expense category id for the created expense',
                }),
              ),
              client_id: Schema.optionalKey(
                Schema.NullOr(Schema.String).annotate({
                  description: 'The hashed client id for the created expense',
                }),
              ),
              project_id: Schema.optionalKey(
                Schema.NullOr(Schema.String).annotate({
                  description: 'The hashed project id for the created expense',
                }),
              ),
              should_be_invoiced: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'Whether the created expense should be invoiced',
                }),
              ),
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/bank_transaction_rules',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
          index: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['user'] })),
          rows: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            ).pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            ),
          ),
          per_page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt())
              .annotate({ jsonSchemaExamples: [20] }),
          ),
          page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt())
              .annotate({ jsonSchemaExamples: [1] }),
          ),
          sort: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ).annotate({ jsonSchemaExamples: [['id|desc']] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/bank_transaction_rules',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(BankTransactionRuleSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/bank_transaction_rules/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/bank_transaction_rules/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(BankTransactionRuleSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/bank_transaction_rules/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/bank_transaction_rules/:id/edit',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/bank_transaction_rules/create',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/bank_transaction_rules/bulk',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['user'] })),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(GenericBulkActionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/charts/totals',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
          index: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['user'] })),
          rows: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            ).pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            ),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          date_range: Schema.optionalKey(
            Schema.Literals([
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
            ]).annotate({
              description:
                'Accepted for every listed value, but totals only acts on all_time, which starts the range at the first chart date; other values use start_date and end_date',
            }),
          ),
          start_date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ).annotate({ jsonSchemaExamples: ['2026-01-01'] }),
          ),
          end_date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ).annotate({ jsonSchemaExamples: ['2026-12-31'] }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(Schema.Struct({}))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/charts/chart_summary_v2',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(Schema.Struct({}))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/charts/calculated_fields',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(Schema.Struct({}))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/client_gateway_tokens',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
          index: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['user'] })),
          per_page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt())
              .annotate({ jsonSchemaExamples: [20] }),
          ),
          page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt())
              .annotate({ jsonSchemaExamples: [1] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/client_gateway_tokens',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ClientGatewayTokenRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/client_gateway_tokens/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/client_gateway_tokens/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ClientGatewayTokenRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/client_gateway_tokens/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/client_gateway_tokens/:id/edit',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/client_gateway_tokens/create',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/companies',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
          per_page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt())
              .annotate({ jsonSchemaExamples: [20] }),
          ),
          page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt())
              .annotate({ jsonSchemaExamples: [1] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/companies',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/companies/create',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/companies/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/companies/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(CompanyRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/companies/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/companies/:id/edit',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/companies/:id/upload',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    sValidator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          _method: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['PUT'] })),
          documents: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.instanceOf(File).annotate({
                    description: 'Array of binary documents for upload',
                  }),
                ),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/companies/:company/default',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ company: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/companies/current',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/company_gateways',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
          per_page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt())
              .annotate({ jsonSchemaExamples: [20] }),
          ),
          page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt())
              .annotate({ jsonSchemaExamples: [1] }),
          ),
          sort: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ).annotate({ jsonSchemaExamples: [['label|asc']] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/company_gateways',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(CompanyGatewaySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/company_gateways/create',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/company_gateways/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/company_gateways/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(CompanyGatewaySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/company_gateways/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/company_gateways/:id/edit',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/company_gateways/bulk',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['user'] })),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(GenericBulkActionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/company_ledger',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/connected_account',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
          include_static: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['include_static=true'] }),
          ),
          clear_cache: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['clear_cache=true'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/designs',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
          index: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['user'] })),
          per_page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt())
              .annotate({ jsonSchemaExamples: [20] }),
          ),
          page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt())
              .annotate({ jsonSchemaExamples: [1] }),
          ),
          sort: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ).annotate({ jsonSchemaExamples: [['name|asc']] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/designs',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(DesignSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/designs/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/designs/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(DesignSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/designs/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/designs/:id/edit',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/designs/create',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/designs/bulk',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['user'] })),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(GenericBulkActionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/documents',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
          index: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['user'] })),
          per_page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt())
              .annotate({ jsonSchemaExamples: [20] }),
          ),
          page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt())
              .annotate({ jsonSchemaExamples: [1] }),
          ),
          sort: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ).annotate({ jsonSchemaExamples: [['created_at|desc']] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/emails',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          subject: Schema.optionalKey(Schema.String.annotate({ description: 'The email subject' })),
          body: Schema.optionalKey(Schema.String.annotate({ description: 'The email body' })),
          entity: Schema.String.annotate({ description: 'The entity name' }),
          entity_id: Schema.String.annotate({ description: 'The entity_id' }),
          cc_email: Schema.optionalKey(
            Schema.String.annotate({
              description: "The email address of a user to be CC'd on the email",
            }),
          ),
          template: Schema.Literals([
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
          ]).annotate({
            description: 'The template required',
            jsonSchemaExamples: ['email_template_invoice'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/expense_categories',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['user'] })),
          per_page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt())
              .annotate({ jsonSchemaExamples: [20] }),
          ),
          page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt())
              .annotate({ jsonSchemaExamples: [1] }),
          ),
          sort: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ).annotate({ jsonSchemaExamples: [['name|asc']] }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ExpenseCategorySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/expense_categories/create',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/expense_categories/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/expense_categories/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ExpenseCategorySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/expense_categories/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/expense_categories/:id/edit',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/expense_categories/bulk',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['user'] })),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(GenericBulkActionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/expenses',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
          index: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['user'] })),
          per_page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt())
              .annotate({ jsonSchemaExamples: [20] }),
          ),
          page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt())
              .annotate({ jsonSchemaExamples: [1] }),
          ),
          sort: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ).annotate({ jsonSchemaExamples: [['date|desc', 'amount|asc']] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/expenses',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ExpenseRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/expenses/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/expenses/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ExpenseRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/expenses/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/expenses/:id/edit',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/expenses/create',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/expenses/bulk',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['user'] })),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(GenericBulkActionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/expenses/:id/upload',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    sValidator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          _method: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['PUT'] })),
          documents: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.instanceOf(File).annotate({
                    description: 'Array of binary documents for upload',
                  }),
                ),
              ),
            ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/group_settings',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
          per_page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt())
              .annotate({ jsonSchemaExamples: [20] }),
          ),
          page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt())
              .annotate({ jsonSchemaExamples: [1] }),
          ),
          sort: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ).annotate({ jsonSchemaExamples: [['id|desc']] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/group_settings',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(GroupSettingSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/group_settings/create',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/group_settings/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/group_settings/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(GroupSettingSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/group_settings/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/group_settings/:id/edit',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/group_settings/bulk',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['user'] })),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(GenericBulkActionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/group_settings/:id/upload',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    sValidator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          _method: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['PUT'] })),
          documents: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.instanceOf(File).annotate({
                    description: 'Array of binary documents for upload',
                  }),
                ),
              ),
            ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    sValidator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          import_type: Schema.String.annotate({
            description: 'The type of import being performed',
            jsonSchemaExamples: ['invoice'],
          }),
          'files[invoice]': Schema.optionalKey(
            Schema.instanceOf(File).annotate({ description: 'CSV file for invoices' }),
          ),
          'files[client]': Schema.optionalKey(
            Schema.instanceOf(File).annotate({ description: 'CSV file for clients' }),
          ),
          'files[product]': Schema.optionalKey(
            Schema.instanceOf(File).annotate({ description: 'CSV file for products' }),
          ),
          'files[payment]': Schema.optionalKey(
            Schema.instanceOf(File).annotate({ description: 'CSV file for payments' }),
          ),
          'files[vendor]': Schema.optionalKey(
            Schema.instanceOf(File).annotate({ description: 'CSV file for vendors' }),
          ),
          'files[expense]': Schema.optionalKey(
            Schema.instanceOf(File).annotate({ description: 'CSV file for expenses' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/import',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          hash: Schema.String.annotate({
            description: 'The unique file reference returned by the preimport endpoint.',
            jsonSchemaExamples: ['MvKeSwMnhAfgkzdYKgxM5ummxGbLIdNm'],
          }),
          import_type: Schema.String.annotate({
            description: 'The source format of the import.',
            jsonSchemaExamples: ['csv'],
          }),
          skip_header: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(true)),
          ).annotate({
            description:
              'When true, the first row of the CSV is treated as a header row and skipped during import.',
            jsonSchemaExamples: [true],
          }),
          column_map: Schema.Record(
            Schema.String,
            Schema.Struct({
              mapping: Schema.optionalKey(
                Schema.Record(Schema.String, Schema.String).annotate({
                  description:
                    'Maps CSV column indices (as string keys) to system field names from the `available` array. Use an empty string to skip a column.',
                  jsonSchemaExamples: [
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
          ).annotate({
            description:
              'An object keyed by entity type. Each entity contains a mapping of CSV column indices to system fields.',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/import_json',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/confirm_purchase',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/process_webhook',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/claim_license',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ license_key: Schema.String, product_id: Schema.String }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/logout',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
          index: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['user'] })),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/companies/purge/:company',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ company: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/companies/purge_save_settings/:company',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ company: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/one_time_token',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          context: Schema.String.annotate({
            description: 'What the token is for, stored with it and returned when it is redeemed',
          }),
          platform: Schema.optionalKey(
            Schema.NullOr(Schema.Literals(['flutter_native', 'flutter_web', 'react'])).annotate({
              description: 'The client app requesting the token',
            }),
          ),
          institution_id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Bank institution id, for bank integration tokens',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/payment_terms',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
          index: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['user'] })),
          per_page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt())
              .annotate({ jsonSchemaExamples: [20] }),
          ),
          page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt())
              .annotate({ jsonSchemaExamples: [1] }),
          ),
          sort: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ).annotate({ jsonSchemaExamples: [['number_of_days|asc']] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/payment_terms',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(PaymentTermSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/payment_terms/create',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/payment_terms/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/payment_terms/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(PaymentTermSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/payment_terms/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/payment_terms/:id/edit',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/payment_terms/bulk',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['user'] })),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(GenericBulkActionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/ping',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/health_check',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/last_error',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/postmark_webhook',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/preview',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          entity: Schema.optionalKey(
            Schema.Literals(['invoice', 'quote', 'credit', 'recurring_invoice']).annotate({
              description: 'The entity type to render',
            }),
          ),
          entity_id: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The hashed id of the entity to render; -1 or absent renders a blank entity',
            }),
          ),
          design: Schema.optionalKey(
            Schema.Struct({}).annotate({
              description:
                'The design to render with, as stored on a Design (its design property holds body, header, footer, includes, product and task)',
            }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          entity: Schema.optionalKey(
            Schema.Literal('purchase_order').annotate({ description: 'The entity type to render' }),
          ),
          entity_id: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The hashed id of the purchase order to render; -1 or absent renders a blank entity',
            }),
          ),
          design: Schema.optionalKey(
            Schema.Struct({}).annotate({
              description:
                'The design to render with, as stored on a Design (its design property holds body, header, footer, includes, product and task)',
            }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
          index: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['user'] })),
          per_page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt())
              .annotate({ jsonSchemaExamples: [20] }),
          ),
          page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt())
              .annotate({ jsonSchemaExamples: [1] }),
          ),
          sort: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ).annotate({ jsonSchemaExamples: [['next_send_date|asc']] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/recurring_expenses',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(RecurringExpenseRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/recurring_expenses/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/recurring_expenses/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(RecurringExpenseRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/recurring_expenses/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/recurring_expenses/:id/edit',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/recurring_expenses/create',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/recurring_expenses/bulk',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['user'] })),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(GenericBulkActionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/recurring_expenses/:id/upload',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    sValidator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          _method: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['PUT'] })),
          documents: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.instanceOf(File).annotate({
                    description: 'Array of binary documents for upload',
                  }),
                ),
              ),
            ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
          per_page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt())
              .annotate({ jsonSchemaExamples: [20] }),
          ),
          page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt())
              .annotate({ jsonSchemaExamples: [1] }),
          ),
          sort: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ).annotate({ jsonSchemaExamples: [['number|asc']] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/recurring_quotes',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(RecurringQuoteSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/recurring_quotes/create',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/recurring_quotes/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/recurring_quotes/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(RecurringQuoteSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/recurring_quotes/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/recurring_quotes/:id/edit',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/recurring_quotes/:id/upload',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    sValidator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          _method: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['PUT'] })),
          documents: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.instanceOf(File).annotate({
                    description: 'Array of binary documents for upload',
                  }),
                ),
              ),
            ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['user'] })),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(GenericBulkActionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/reports/contacts',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          per_page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt())
              .annotate({ jsonSchemaExamples: [20] }),
          ),
          page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt())
              .annotate({ jsonSchemaExamples: [1] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(GenericReportSchemaSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/reports/clients',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          per_page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt())
              .annotate({ jsonSchemaExamples: [20] }),
          ),
          page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt())
              .annotate({ jsonSchemaExamples: [1] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(GenericReportSchemaSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/reports/credits',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(GenericReportSchemaSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/reports/documents',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          per_page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt())
              .annotate({ jsonSchemaExamples: [20] }),
          ),
          page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt())
              .annotate({ jsonSchemaExamples: [1] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(GenericReportSchemaSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/reports/expenses',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(GenericReportSchemaSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/reports/invoice_items',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          per_page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt())
              .annotate({ jsonSchemaExamples: [20] }),
          ),
          page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt())
              .annotate({ jsonSchemaExamples: [1] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(GenericReportSchemaSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/reports/invoices',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          per_page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt())
              .annotate({ jsonSchemaExamples: [20] }),
          ),
          page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt())
              .annotate({ jsonSchemaExamples: [1] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(GenericReportSchemaSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/reports/payments',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          per_page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt())
              .annotate({ jsonSchemaExamples: [20] }),
          ),
          page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt())
              .annotate({ jsonSchemaExamples: [1] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(GenericReportSchemaSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/reports/products',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          per_page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt())
              .annotate({ jsonSchemaExamples: [20] }),
          ),
          page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt())
              .annotate({ jsonSchemaExamples: [1] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(GenericReportSchemaSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/reports/product_sales',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          per_page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt())
              .annotate({ jsonSchemaExamples: [20] }),
          ),
          page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt())
              .annotate({ jsonSchemaExamples: [1] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(GenericReportSchemaSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/reports/profitloss',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          per_page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt())
              .annotate({ jsonSchemaExamples: [20] }),
          ),
          page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt())
              .annotate({ jsonSchemaExamples: [1] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(GenericReportSchemaSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/reports/quote_items',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          per_page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt())
              .annotate({ jsonSchemaExamples: [20] }),
          ),
          page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt())
              .annotate({ jsonSchemaExamples: [1] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(GenericReportSchemaSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/reports/quotes',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          per_page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt())
              .annotate({ jsonSchemaExamples: [20] }),
          ),
          page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt())
              .annotate({ jsonSchemaExamples: [1] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(GenericReportSchemaSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/reports/recurring_invoices',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          per_page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt())
              .annotate({ jsonSchemaExamples: [20] }),
          ),
          page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt())
              .annotate({ jsonSchemaExamples: [1] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(GenericReportSchemaSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/reports/tasks',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          per_page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt())
              .annotate({ jsonSchemaExamples: [20] }),
          ),
          page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt())
              .annotate({ jsonSchemaExamples: [1] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(GenericReportSchemaSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/reports/activities',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(GenericReportSchemaSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/reports/client_contacts',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(GenericReportSchemaSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/reports/ar_detail_report',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(GenericReportSchemaSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/reports/ar_summary_report',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(GenericReportSchemaSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/reports/client_balance_report',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(GenericReportSchemaSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/reports/client_sales_report',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(GenericReportSchemaSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/reports/tax_summary_report',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(GenericReportSchemaSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/reports/tax_period_report',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(GenericReportSchemaSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/reports/user_sales_report',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(GenericReportSchemaSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/reports/projects',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(GenericReportSchemaSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/reports/preview/:hash',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ hash: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(Schema.Struct({}))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/exports/preview/:hash',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ hash: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(Schema.Struct({}))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/self-update',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-api-password': Schema.String.annotate({ jsonSchemaExamples: ['supersecretpassword'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/self-update/check_version',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/statics',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/subscriptions',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
          per_page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt())
              .annotate({ jsonSchemaExamples: [20] }),
          ),
          page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt())
              .annotate({ jsonSchemaExamples: [1] }),
          ),
          sort: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ).annotate({ jsonSchemaExamples: [['created_at|desc']] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/subscriptions',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(SubscriptionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/subscriptions/create',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/subscriptions/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/subscriptions/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(SubscriptionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/subscriptions/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/subscriptions/:id/edit',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/subscriptions/bulk',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['user'] })),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(GenericBulkActionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/scheduler',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/support/messages/send',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          message: Schema.optionalKey(
            Schema.String.annotate({ description: 'The support message' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/system_logs',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
          per_page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt())
              .annotate({ jsonSchemaExamples: [20] }),
          ),
          page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt())
              .annotate({ jsonSchemaExamples: [1] }),
          ),
          sort: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ).annotate({ jsonSchemaExamples: [['created_at|desc']] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/system_logs/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/task_schedulers',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/task_schedulers',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-secret': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['password'] }),
          ),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(TaskSchedulerSchemaSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/task_schedulers/create',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
          per_page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt())
              .annotate({ jsonSchemaExamples: [20] }),
          ),
          page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt())
              .annotate({ jsonSchemaExamples: [1] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/task_schedulers/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/task_schedulers/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-secret': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['password'] }),
          ),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(TaskSchedulerSchemaSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/task_schedulers/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/task_schedulers/:id/edit',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/task_schedulers/bulk',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['user'] })),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(GenericBulkActionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/task_statuses',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
          index: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['user'] })),
          per_page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt())
              .annotate({ jsonSchemaExamples: [20] }),
          ),
          page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt())
              .annotate({ jsonSchemaExamples: [1] }),
          ),
          sort: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ).annotate({ jsonSchemaExamples: [['sort_order|asc']] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/task_statuses',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(TaskStatusSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/task_statuses/create',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/task_statuses/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/task_statuses/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(TaskStatusSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/task_statuses/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/task_statuses/:id/edit',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/task_statuses/bulk',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['user'] })),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(GenericBulkActionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/tax_rates',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['user'] })),
          per_page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt())
              .annotate({ jsonSchemaExamples: [20] }),
          ),
          page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt())
              .annotate({ jsonSchemaExamples: [1] }),
          ),
          sort: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ).annotate({ jsonSchemaExamples: [['name|asc']] }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(TaxRateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/tax_rates/create',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/tax_rates/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/tax_rates/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(TaxRateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/tax_rates/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/tax_rates/:id/edit',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/tax_rates/bulk',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['user'] })),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(GenericBulkActionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/templates',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          per_page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt())
              .annotate({ jsonSchemaExamples: [20] }),
          ),
          page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt())
              .annotate({ jsonSchemaExamples: [1] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          subject: Schema.optionalKey(
            Schema.String.annotate({ description: 'The email template subject' }),
          ),
          body: Schema.optionalKey(
            Schema.String.annotate({ description: 'The email template body' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/templates/preview/:hash',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ hash: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(Schema.Struct({}))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/search',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(Schema.Struct({}))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/tokens',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
          index: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['user'] })),
          per_page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt())
              .annotate({ jsonSchemaExamples: [20] }),
          ),
          page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt())
              .annotate({ jsonSchemaExamples: [1] }),
          ),
          sort: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ).annotate({ jsonSchemaExamples: [['name|asc']] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/tokens',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(CompanyTokenSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/tokens/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/tokens/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(CompanyTokenSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/tokens/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/tokens/:id/edit',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/tokens/create',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/tokens/bulk',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['user'] })),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(GenericBulkActionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/users',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
          per_page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt())
              .annotate({ jsonSchemaExamples: [20] }),
          ),
          page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt())
              .annotate({ jsonSchemaExamples: [1] }),
          ),
          sort: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ).annotate({ jsonSchemaExamples: [['first_name|asc', 'email|asc']] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/users',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(UserRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/users/create',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/users/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/users/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(UserRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/users/bulk',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['user'] })),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(GenericBulkActionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/users/:user/detach_from_company',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ user: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/users/:user/invite',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ user: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/user/:user/reconfirm',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ user: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/webhooks',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
          index: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['user'] })),
          per_page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt())
              .annotate({ jsonSchemaExamples: [20] }),
          ),
          page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt())
              .annotate({ jsonSchemaExamples: [1] }),
          ),
          sort: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ).annotate({ jsonSchemaExamples: [['created_at|desc']] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/webhooks',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(WebhookSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/webhooks/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/webhooks/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(WebhookSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/webhooks/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/webhooks/:id/edit',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/webhooks/create',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/webhooks/bulk',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['user'] })),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(GenericBulkActionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/reports/vendors',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          date_range: Schema.optionalKey(Schema.String),
          report_keys: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
          send_email: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/reports/purchase_orders',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          date_range: Schema.optionalKey(Schema.String),
          report_keys: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
          send_email: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/reports/purchase_order_items',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          date_range: Schema.optionalKey(Schema.String),
          report_keys: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
          send_email: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/reports/recurring_invoice_items',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          date_range: Schema.optionalKey(Schema.String),
          report_keys: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
          send_email: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/reports/locations',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          date_range: Schema.optionalKey(Schema.String),
          report_keys: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
          send_email: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/reports/client_locations',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          date_range: Schema.optionalKey(Schema.String),
          report_keys: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
          send_email: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/subscriptions/steps',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/refresh_react',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          created_at: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          updated_at: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/login/precheck',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(Schema.Struct({ email: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/company_gateways/:company_gateway/clone',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ company_gateway: Schema.String })),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/webhooks/:webhook/retry',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ webhook: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          entity: Schema.optionalKey(Schema.String),
          entity_id: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/filters/:entity',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ entity: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/live_preview',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          entity: Schema.optionalKey(Schema.String),
          entity_id: Schema.optionalKey(Schema.String),
          client_id: Schema.optionalKey(Schema.String),
          line_items: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                product_key: Schema.optionalKey(Schema.String),
                notes: Schema.optionalKey(Schema.String),
                cost: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                quantity: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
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
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ company: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/documents/:document/download',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ document: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/company_users/:user',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ user: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          company_user: Schema.optionalKey(
            Schema.Struct({
              notifications: Schema.optionalKey(
                Schema.Struct({ email: Schema.optionalKey(Schema.Array(Schema.String)) }),
              ),
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/company_users/:user/flutter_settings',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ user: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          flutter_settings: Schema.Unknown.annotate({
            jsonSchemaExamples: [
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/credits',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
          index: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['user'] })),
          per_page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt())
              .annotate({ jsonSchemaExamples: [20] }),
          ),
          page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt())
              .annotate({ jsonSchemaExamples: [1] }),
          ),
          sort: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ).annotate({ jsonSchemaExamples: [['number|asc', 'balance|desc']] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/credits',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(CreditRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/credits/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/credits/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(CreditRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/credits/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/credits/:id/edit',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/credits/create',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/credits/bulk',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['user'] })),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(GenericBulkActionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/credit/:invitation_key/download',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ invitation_key: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/credits/:id/upload',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    sValidator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          _method: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['PUT'] })),
          documents: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.instanceOf(File).annotate({
                    description: 'Array of binary documents for upload',
                  }),
                ),
              ),
            ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          credit: Schema.String,
          action: Schema.Literals([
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
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/documents/:document',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ document: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/documents/:document',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ document: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(DocumentUpdateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/documents/:document',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ document: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/documents/:document/edit',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ document: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/documents/bulk',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(DocumentBulkRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/tags',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['user'] })),
          per_page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt())
              .annotate({ jsonSchemaExamples: [20] }),
          ),
          page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt())
              .annotate({ jsonSchemaExamples: [1] }),
          ),
          entity_type: Schema.Literals(['task', 'project']),
          filter: Schema.optionalKey(Schema.String),
          sort: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/tags',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(TagRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/tags/create',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/tags/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/tags/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 191, {
                expected: 'a string of at most 191 characters',
              }),
            ).annotate({ jsonSchemaExamples: ['High priority'] }),
          ),
          color: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(Schema.isPattern(/^#(?:[0-9a-fA-F]{3}){1,2}$/)),
            ).annotate({ jsonSchemaExamples: ['#FF5500'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/tags/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/tags/:id/edit',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/tags/bulk',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ action: Schema.Literals(['archive', 'restore', 'delete']) }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(TagBulkActionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/locations',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['user'] })),
          per_page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt())
              .annotate({ jsonSchemaExamples: [20] }),
          ),
          page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt())
              .annotate({ jsonSchemaExamples: [1] }),
          ),
          sort: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ).annotate({ jsonSchemaExamples: [['name|desc']] }),
          ),
          name: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/locations',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['user'] })),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(LocationRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/locations/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['user'] })),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/locations/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['user'] })),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(LocationRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/locations/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/locations/:id/edit',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['user'] })),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/locations/create',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['user'] })),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/locations/bulk',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['user'] })),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(GenericBulkActionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/recurring_invoices',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
          index: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['user'] })),
          per_page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt())
              .annotate({ jsonSchemaExamples: [20] }),
          ),
          page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt())
              .annotate({ jsonSchemaExamples: [1] }),
          ),
          sort: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ).annotate({ jsonSchemaExamples: [['number|asc', 'next_send_date|desc']] }),
          ),
          client_id: Schema.optionalKey(Schema.String),
          created_at: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          updated_at: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          is_deleted: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          filter_deleted_clients: Schema.optionalKey(Schema.String),
          vendor_id: Schema.optionalKey(Schema.String),
          filter: Schema.optionalKey(Schema.String),
          client_status: Schema.optionalKey(Schema.String),
          number: Schema.optionalKey(Schema.String),
          product_key: Schema.optionalKey(Schema.String),
          next_send_between: Schema.optionalKey(Schema.String),
          frequency_id: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/recurring_invoices',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(RecurringInvoiceRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/recurring_invoices/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/recurring_invoices/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(RecurringInvoiceRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/recurring_invoices/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/recurring_invoices/:id/edit',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/recurring_invoices/create',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/recurring_invoices/bulk',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['user'] })),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          action: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The action to be performed, options include:  \n- `start`  \n  Starts (or restarts) the recurring invoice. **note** if the recurring invoice has been stopped for a long time, it will attempt to catch back up firing a new Invoice every hour per interval that has been missed.  \n  If you do not wish to have the recurring invoice catch up, you should set the next_send_date to the correct date you wish the recurring invoice to commence from.\n- `stop`  \n  Stops the recurring invoice. \n- `send_now`  \n  Force sends the recurring invoice - this option is only available when the recurring invoice is in a draft state.  \n- `restore`  \n  Restores the recurring invoice from an archived or deleted state.\n- `archive`  \n  Archives the recurring invoice. The recurring invoice will not fire in this state.\n- `delete`  \n  Deletes a recurring invoice.  \n',
            }),
          ),
          ids: Schema.optionalKey(
            Schema.Array(
              Schema.String.annotate({
                description:
                  "Array of hashed IDs to be bulk 'actioned - ['D2J234DFA','D2J234DFA','D2J234DFA']",
              }),
            ),
          ),
        }).annotate({
          jsonSchemaExamples: [{ action: 'start', ids: ['D2J234DFA', 'D2J234DFA', 'D2J234DFA'] }],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/recurring_invoices/:id/upload',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    sValidator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          _method: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['PUT'] })),
          documents: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.instanceOf(File).annotate({
                    description: 'Array of binary documents for upload',
                  }),
                ),
              ),
            ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
          index: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['user'] })),
          per_page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt())
              .annotate({ jsonSchemaExamples: [20] }),
          ),
          page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt())
              .annotate({ jsonSchemaExamples: [1] }),
          ),
          sort: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ).annotate({ jsonSchemaExamples: [['due_date|asc', 'id|desc']] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/tasks',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(TaskRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/tasks/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/tasks/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(TaskRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/tasks/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/tasks/:id/edit',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/tasks/create',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/tasks/bulk',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['user'] })),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(GenericBulkActionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/tasks/:id/upload',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    sValidator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          _method: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['PUT'] })),
          documents: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.instanceOf(File).annotate({
                    description: 'Array of binary documents for upload',
                  }),
                ),
              ),
            ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(TaskSortRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/designs/set/default',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(DesignDefaultRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/quotes',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
          index: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['user'] })),
          per_page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt())
              .annotate({ jsonSchemaExamples: [20] }),
          ),
          page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt())
              .annotate({ jsonSchemaExamples: [1] }),
          ),
          sort: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ).annotate({ jsonSchemaExamples: [['number|asc', 'id|desc']] }),
          ),
          status: Schema.optionalKey(Schema.String),
          client_id: Schema.optionalKey(Schema.String),
          created_at: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          updated_at: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          is_deleted: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          filter_deleted_clients: Schema.optionalKey(Schema.String),
          vendor_id: Schema.optionalKey(Schema.String),
          filter: Schema.optionalKey(Schema.String),
          client_status: Schema.optionalKey(Schema.String),
          number: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/quotes',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(QuoteRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/quotes/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/quotes/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(QuoteRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/quotes/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/quotes/:id/edit',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/quotes/create',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/quotes/bulk',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['user'] })),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          action: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The action to be performed, options include:  \n- `approve`  \n  Bulk approve an array of quotes  \n- `convert`  \n  Bulk convert an array of quotes to invoices  \n- `send_email`  \n  Bulk send an array of quotes as emails  \n- `mark_sent`  \n  Bulk mark an array of quotes as sent  \n- `restore`  \n  Restores an array of quotes  \n- `delete`  \n  Deletes an array of invoices  \n- `archive`  \n  Archives an array of invoices  \n',
            }),
          ),
          ids: Schema.optionalKey(
            Schema.Array(
              Schema.String.annotate({
                description:
                  "Array of hashed IDs to be bulk 'actioned - ['D2J234DFA','D2J234DFA','D2J234DFA']",
              }),
            ),
          ),
        }).annotate({
          jsonSchemaExamples: [{ action: 'convert', ids: ['D2J234DFA', 'D2J234DFA', 'D2J234DFA'] }],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/quotes/:id/:action',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, action: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/quote/:invitation_key/download',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ invitation_key: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/quotes/:id/upload',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    sValidator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          _method: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['PUT'] })),
          documents: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.instanceOf(File).annotate({
                    description: 'Array of binary documents for upload',
                  }),
                ),
              ),
            ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
          index: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['user'] })),
          per_page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt())
              .annotate({ jsonSchemaExamples: [20] }),
          ),
          page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt())
              .annotate({ jsonSchemaExamples: [1] }),
          ),
          sort: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ).annotate({ jsonSchemaExamples: [['number|asc', 'balance|desc']] }),
          ),
          status: Schema.optionalKey(Schema.String),
          client_id: Schema.optionalKey(Schema.String),
          created_at: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          updated_at: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          is_deleted: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          filter_deleted_clients: Schema.optionalKey(Schema.String),
          vendor_id: Schema.optionalKey(Schema.String),
          client_status: Schema.optionalKey(Schema.String),
          number: Schema.optionalKey(Schema.String),
          filter: Schema.optionalKey(Schema.String),
          without_deleted_clients: Schema.optionalKey(Schema.String),
          overdue: Schema.optionalKey(Schema.String),
          payable: Schema.optionalKey(Schema.String),
          private_notes: Schema.optionalKey(Schema.String),
          date: Schema.optionalKey(Schema.String),
          date_range: Schema.optionalKey(Schema.String),
          status_id: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/invoices',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(InvoiceRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/invoices/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/invoices/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(InvoiceRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/invoices/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/invoices/:id/edit',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v1/invoices/create', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/v1/invoices/bulk',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['user'] })),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          email_type: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The email type to be sent, when bulk emailing invoices options include:\n- `invoice` (default)\n- `quote`\n- `credit`\n- `payment`\n- `payment_partial`\n- `statement`\n- `reminder1`\n- `reminder2`\n- `reminder3`\n- `reminder_endless`\n- `custom1`\n- `custom2`\n- `custom3`\n- `purchase_order`\n- `email_quote_template_reminder1`\n',
            }),
          ),
          action: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The action to be performed, options include:  \n- `bulk_download`  \n  Bulk download an array of invoice PDFs (These are sent to the admin via email.)  \n- `download`  \n  Download a single PDF. (Returns a single PDF object)  \n- `bulk_print`  \n  Merges an array of Invoice PDFs for easy one click printing.  \n- `auto_bill`  \n  Attempts to automatically bill the invoices with the payment method on file.  \n- `clone_to_invoice`  \n  Returns a clone of the invoice.  \n- `clone_to_quote`  \n  Returns a quote cloned using the properties of the given invoice.  \n- `mark_paid`  \n  Marks an array of invoices as paid.  \n- `mark_sent`  \n  Marks an array of invoices as sent.  \n- `restore`  \n  Restores an array of invoices  \n- `delete`  \n  Deletes an array of invoices  \n- `archive`  \n  Archives an array of invoices  \n- `cancel`  \n  Cancels an array of invoices  \n- `email`  \n  Emails an array of invoices  \n- `send_email`  \n  Emails an array of invoices. Requires additional properties to be sent. `email_type`  \n',
            }),
          ),
          ids: Schema.optionalKey(
            Schema.Array(
              Schema.String.annotate({
                description:
                  "Array of hashed IDs to be bulk 'actioned - ['D2J234DFA','D2J234DFA','D2J234DFA']",
              }),
            ),
          ),
        }).annotate({
          jsonSchemaExamples: [
            { action: 'bulk_download', ids: ['D2J234DFA', 'D2J234DFA', 'D2J234DFA'] },
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/invoices/:id/:action',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, action: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/invoice/:invitation_key/download',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ invitation_key: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/invoices/:id/download',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/invoices/:id/delivery_note',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/invoices/:id/upload',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    sValidator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          _method: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['PUT'] })),
          documents: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.instanceOf(File).annotate({
                    description: 'Array of binary documents for upload',
                  }),
                ),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/invoices/:invoice/payment_schedule',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ invoice: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(InvoicePaymentScheduleRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/invoices/:invoice/payment_schedule',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ invoice: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/invoices/update_reminders',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/projects',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
          index: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['user'] })),
          per_page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt())
              .annotate({ jsonSchemaExamples: [20] }),
          ),
          page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt())
              .annotate({ jsonSchemaExamples: [1] }),
          ),
          sort: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ).annotate({ jsonSchemaExamples: [['name|asc', 'due_date|desc']] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/projects',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ProjectRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/projects/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/projects/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ProjectRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/projects/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/projects/:id/edit',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/projects/create',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/projects/bulk',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['user'] })),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(GenericBulkActionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/projects/:id/upload',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    sValidator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          _method: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['PUT'] })),
          documents: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.instanceOf(File).annotate({
                    description: 'Array of binary documents for upload',
                  }),
                ),
              ),
            ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
          index: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['user'] })),
          per_page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt())
              .annotate({ jsonSchemaExamples: [20] }),
          ),
          page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt())
              .annotate({ jsonSchemaExamples: [1] }),
          ),
          sort: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ).annotate({ jsonSchemaExamples: [['name|asc', 'id|desc']] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/vendors',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(VendorRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/vendors/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/vendors/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(VendorRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/vendors/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/vendors/:id/edit',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/vendors/create',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/vendors/bulk',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['user'] })),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(GenericBulkActionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/vendors/:id/upload',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    sValidator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          _method: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['PUT'] })),
          documents: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.instanceOf(File).annotate({
                    description: 'Array of binary documents for upload',
                  }),
                ),
              ),
            ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
          index: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['user'] })),
          per_page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt())
              .annotate({ jsonSchemaExamples: [20] }),
          ),
          page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt())
              .annotate({ jsonSchemaExamples: [1] }),
          ),
          sort: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ).annotate({ jsonSchemaExamples: [['date|desc', 'amount|asc']] }),
          ),
          status: Schema.optionalKey(Schema.String),
          client_id: Schema.optionalKey(Schema.String),
          created_at: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          updated_at: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          is_deleted: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          filter_deleted_clients: Schema.optionalKey(Schema.String),
          vendor_id: Schema.optionalKey(Schema.String),
          filter: Schema.optionalKey(Schema.String),
          number: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/payments',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
          email_receipt: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(PaymentRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/payments/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/payments/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(PaymentRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/payments/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/payments/:id/edit',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/payments/create',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/payments/refund',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(PaymentSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/payments/bulk',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['user'] })),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(GenericBulkActionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/payments/:id/upload',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    sValidator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          _method: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['PUT'] })),
          documents: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.instanceOf(File).annotate({
                    description: 'Array of binary documents for upload',
                  }),
                ),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/emails/clientHistory/:client',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ client: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/emails/entityHistory',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(EntityEmailHistoryRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/clients',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(Schema.String),
          index: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['user'] })),
          per_page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt())
              .annotate({ jsonSchemaExamples: [20] }),
          ),
          page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt())
              .annotate({ jsonSchemaExamples: [1] }),
          ),
          sort: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ).annotate({ jsonSchemaExamples: [['name|desc', 'balance|asc']] }),
          ),
          status: Schema.optionalKey(Schema.String),
          created_at: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          updated_at: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          is_deleted: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          filter_deleted_clients: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          balance: Schema.optionalKey(Schema.String),
          between_balance: Schema.optionalKey(Schema.String),
          email: Schema.optionalKey(Schema.String),
          id_number: Schema.optionalKey(Schema.String),
          number: Schema.optionalKey(Schema.String),
          filter: Schema.optionalKey(Schema.String),
          group: Schema.optionalKey(Schema.String),
          client_id: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/clients',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['user'] })),
          include: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ClientRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/clients/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['user'] })),
          include: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/clients/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['user'] })),
          include: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ClientRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/clients/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['user'] })),
          include: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/clients/:id/edit',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['user'] })),
          include: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/clients/create',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['user'] })),
          include: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/clients/bulk',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['user'] })),
          include: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(GenericBulkActionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/clients/:id/upload',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['user'] })),
          include: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    sValidator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          _method: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['POST'] })),
          'documents[]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.instanceOf(File).annotate({ description: 'The file contents' }),
                ),
              ),
            ).annotate({
              description:
                "Array of files to upload. The files should be sent with the key name 'documents[]'.\n\nSupported file types:\n- PDF (.pdf)\n- Word (.doc, .docx)\n- Excel (.xls, .xlsx)\n- Images (.jpg, .jpeg, .png)\n- Text (.txt)\n\nMaximum file size: 20MB per file\n",
              jsonSchemaExamples: [['@/path/to/document.pdf']],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/clients/:id/purge',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
          'x-api-password': Schema.String.annotate({ jsonSchemaExamples: ['supersecretpassword'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/clients/:id/:mergeable_client_hashed_id/merge',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String, mergeable_client_hashed_id: Schema.String }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['user'] })),
          include: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
          'x-api-password': Schema.String.annotate({ jsonSchemaExamples: ['supersecretpassword'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/client_statement',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['user'] })),
          include: Schema.optionalKey(Schema.String),
          send_email: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          start_date: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The start date of the statement period - format Y-m-d',
            }),
          ),
          end_date: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The start date of the statement period - format Y-m-d',
            }),
          ),
          client_id: Schema.optionalKey(
            Schema.String.annotate({ description: 'The hashed ID of the client' }),
          ),
          show_payments_table: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Flag which determines if the payments table is shown',
            }),
          ),
          show_credits_table: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Flag which determines if the credits table is shown',
            }),
          ),
          show_aging_table: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Flag which determines if the aging table is shown',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/reactivate_email/:bounce_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ bounce_id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['user'] })),
          include: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/clients/:client/updateTaxData',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ client: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['user'] })),
          include: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/clients/:client/documents',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ client: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          per_page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt())
              .annotate({ jsonSchemaExamples: [20] }),
          ),
          page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt())
              .annotate({ jsonSchemaExamples: [1] }),
          ),
          filter: Schema.optionalKey(Schema.String),
          sort: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/clients/:client/show_settings',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ client: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/clients/:client/vat_status',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ client: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/purchase_orders',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
          index: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['user'] })),
          per_page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt())
              .annotate({ jsonSchemaExamples: [20] }),
          ),
          page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt())
              .annotate({ jsonSchemaExamples: [1] }),
          ),
          sort: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ).annotate({ jsonSchemaExamples: [['number|asc', 'date|desc']] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/purchase_orders',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(PurchaseOrderRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/purchase_orders/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/purchase_orders/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(PurchaseOrderRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/purchase_orders/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/purchase_orders/:id/edit',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/purchase_orders/create',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/purchase_orders/bulk',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['user'] })),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(GenericBulkActionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/purchase_orders/:id/:action',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, action: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/purchase_orders/:id/upload',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    sValidator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          _method: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['PUT'] })),
          documents: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.instanceOf(File).annotate({
                    description: 'Array of binary documents for upload',
                  }),
                ),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/purchase_order/:invitation_key/download',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ invitation_key: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/charts/chart_summary',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ChartDateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/charts/entity_totals',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          entity: Schema.Literals([
            'clients',
            'invoices',
            'quotes',
            'credits',
            'payments',
            'recurring_invoices',
            'purchase_orders',
            'expenses',
            'recurring_expenses',
          ]).annotate({
            description:
              'clients: balance. invoices: balance of sent and partial invoices. quotes: amount of sent and approved quotes that are not converted or expired. credits: balance of sent and partial credits. payments: unapplied amount, less refunds of it, of completed and partially refunded payments. recurring_invoices: amount of active recurring invoices. purchase_orders: balance of sent and accepted purchase orders. expenses: amount with exclusive taxes of expenses to be invoiced that are not invoiced. recurring_expenses: amount with exclusive taxes of active recurring expenses with cycles remaining.',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/charts/analytics_summary',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ChartDateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/charts/analytics_totals',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ChartDateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/charts/cashflow_forecast',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ChartForecastRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/charts/client_payment_analytics',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ChartDateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/charts/project_analytics/:project',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ project: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ChartDateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/charts/project_burnup/:project',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ project: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ProjectBurnupRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/products',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
          index: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['user'] })),
          per_page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt())
              .annotate({ jsonSchemaExamples: [20] }),
          ),
          page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt())
              .annotate({ jsonSchemaExamples: [1] }),
          ),
          sort: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ).annotate({ jsonSchemaExamples: [['product_key|asc', 'id|desc']] }),
          ),
          status: Schema.optionalKey(Schema.String),
          client_id: Schema.optionalKey(Schema.String),
          created_at: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          updated_at: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          is_deleted: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          filter_deleted_clients: Schema.optionalKey(Schema.String),
          vendor_id: Schema.optionalKey(Schema.String),
          filter: Schema.optionalKey(Schema.String),
          product_key: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/products',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ProductRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/products/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/products/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ProductRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/products/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/products/:id/edit',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/products/create',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/products/bulk',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['user'] })),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ProductBulkActionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/products/:id/upload',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ include: Schema.optionalKey(Schema.String) })),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    sValidator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          _method: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['POST'] })),
          documents: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.Unknown)),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
