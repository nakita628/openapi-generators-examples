import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  GenericReportSchemaSchema,
  GroupSettingSchema,
  TaskSchedulerSchema,
  TaskSchedulerSchemaSchema,
  TaskStatusSchema,
  TaxRateSchema,
  WebhookSchema,
  MetaSchema,
  TaskRequestSchema,
  LocationRequestSchema,
  QuoteRequestSchema,
  DocumentSchema,
  ClientGatewayTokenRequestSchema,
  ExpenseCategorySchema,
  ClientSchema,
  QuoteSchema,
  ChartForecastRequestSchema,
  DesignDefaultRequestSchema,
  InvoiceRequestSchema,
  ProductRequestSchema,
  BankIntegrationSchema,
  CompanyTokenSchema,
  PurchaseOrderSchema,
  DocumentBulkRequestSchema,
  ClientGatewayTokenSchema,
  VendorRequestSchema,
  CompanySchema,
  CompanyLedgerSchema,
  CompanyRequestSchema,
  RecurringInvoiceSchema,
  PurchaseOrderRequestSchema,
  PaymentSchema,
  CreditSchema,
  SubscriptionSchema,
  ProjectSchema,
  TaxRateRequestSchema,
  DesignSchema,
  InvoiceSchema,
  ClientRequestSchema,
  ChartDateRequestSchema,
  PaymentTermSchema,
  GenericBulkActionSchema,
  BankTransactionRuleSchema,
  TagAssignmentSchema,
  TagSchema,
  TagRequestSchema,
  TagBulkActionSchema,
  ProjectBurnupRequestSchema,
  RecurringInvoiceRequestSchema,
  ProductSchema,
  PaymentRequestSchema,
  RecurringQuoteSchema,
  SystemLogSchema,
  BankTransactionSchema,
  ProjectRequestSchema,
  ProductBulkActionSchema,
  CompanyGatewaySchema,
  ActivitySchema,
  CreditRequestSchema,
  UserSchema,
  UserRequestSchema,
  CompanyUserSchema,
  CompanyUserRefSchema,
  ExpenseRequestSchema,
  RecurringExpenseSchema,
  InvoicePaymentScheduleRequestSchema,
  TaskSortRequestSchema,
  LocationSchema,
  RecurringExpenseRequestSchema,
  ExpenseSchema,
  TaskSchema,
  DocumentUpdateRequestSchema,
  VendorSchema,
  EntityEmailHistoryRequestSchema,
  _400Response,
  _401Response,
  _403Response,
  _422Response,
  _429Response,
  DefaultResponse,
} from '../components'

export const apiHandler = new Hono()
  .post(
    '/api/v1/login',
    describeRoute({
      tags: ['auth'],
      summary: 'Login',
      description: '',
      operationId: 'postLogin',
      responses: {
        '200': {
          description: 'Returns the company user object',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    data: Schema.optionalKey(Schema.Array(CompanyUserSchema)),
                    meta: Schema.optionalKey(MetaSchema),
                  }),
                ),
              ),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        '429': _429Response,
        '5XX': { description: 'Server error' },
        default: DefaultResponse,
      },
    }),
    validator(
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
    validator(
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
    validator(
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
    describeRoute({
      tags: ['activities'],
      summary: 'Returns a list of activities',
      description: 'Lists all activities related to this company',
      operationId: 'getActivities',
      responses: {
        '200': {
          description: 'Returns the list of activities',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    data: Schema.optionalKey(Schema.Array(ActivitySchema)),
                    meta: Schema.optionalKey(MetaSchema),
                  }),
                ),
              ),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        default: DefaultResponse,
      },
    }),
    validator(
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
    validator(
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
    describeRoute({
      tags: ['activities'],
      summary: 'Returns a PDF for the given activity',
      description: 'Returns a PDF for the given activity',
      operationId: 'getActivityHistoricalEntityPdf',
      responses: {
        '200': {
          description: 'PDF File',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '404': { description: 'No file exists for the given record' },
        '422': _422Response,
        default: DefaultResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ activity_id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ include: Schema.optionalKey(Schema.String) })),
    ),
    validator(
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
    describeRoute({
      tags: ['activities'],
      summary: 'Entity activity',
      description: 'Returns activity for a given entity',
      operationId: 'postActivitiesEntity',
      responses: {
        '200': {
          description: 'Entity activity response',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    data: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          user: Schema.optionalKey(Schema.Unknown),
                          invoice: Schema.optionalKey(Schema.Unknown),
                          client: Schema.optionalKey(Schema.Unknown),
                          activity_type_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                          id: Schema.optionalKey(Schema.String),
                          hashed_id: Schema.optionalKey(Schema.String),
                          notes: Schema.optionalKey(Schema.String),
                          created_at: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                          ip: Schema.optionalKey(Schema.String),
                        }),
                      ),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        default: DefaultResponse,
      },
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(Schema.Struct({}))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/activities/notes',
    describeRoute({
      tags: ['activities'],
      summary: 'Activity note',
      description: 'Creates or updates an activity note',
      operationId: 'postActivitiesNotes',
      responses: {
        '200': {
          description: 'Activity note response',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.optionalKey(ActivitySchema) }),
                ),
              ),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        default: DefaultResponse,
      },
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(Schema.Struct({}))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/passkeys/login/options',
    describeRoute({
      tags: ['auth'],
      summary: 'Passkey login options',
      operationId: 'postPasskeyLoginOptions',
      responses: {
        '200': { description: 'Returns passkey authentication options and challenge token' },
        '401': _401Response,
        '404': {
          description: 'No passkeys registered for this account',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    message: Schema.optionalKey(
                      Schema.String.annotate({
                        jsonSchemaExamples: [
                          'No passkeys registered for this account. Please use password login or register a passkey first.',
                        ],
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '422': _422Response,
        default: DefaultResponse,
      },
    }),
    validator(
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
    describeRoute({
      tags: ['auth'],
      summary: 'List passkeys',
      operationId: 'getSettingsPasskeys',
      responses: {
        '200': { description: 'Returns passkeys for the current user' },
        '401': _401Response,
        default: DefaultResponse,
      },
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/settings/passkeys',
    describeRoute({
      tags: ['auth'],
      summary: 'Create passkey',
      operationId: 'postSettingsPasskeys',
      responses: {
        '200': { description: 'Passkey added' },
        '401': _401Response,
        '422': _422Response,
        default: DefaultResponse,
      },
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }) }),
      ),
    ),
    validator(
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
    describeRoute({
      tags: ['auth'],
      summary: 'Passkey registration options',
      operationId: 'postSettingsPasskeysOptions',
      responses: {
        '200': { description: 'Returns passkey registration options and challenge token' },
        '401': _401Response,
        default: DefaultResponse,
      },
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/settings/passkeys/:passkey',
    describeRoute({
      tags: ['auth'],
      summary: 'Delete passkey',
      operationId: 'deleteSettingsPasskey',
      responses: {
        '200': { description: 'Passkey removed' },
        '401': _401Response,
        '403': _403Response,
        default: DefaultResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ passkey: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/refresh',
    describeRoute({
      tags: ['refresh'],
      summary: 'Refresh data by timestamp',
      description:
        'Refreshes the dataset.  \n\nThis endpoint can be used if you only need to access the most recent data from a certain point in time. For example, if you only want to retrieve The\nmost recent data from the last time you accessed the system, you would pass the query parameter ?updated_at=1676173763. (unix timestamp)\n',
      operationId: 'postRefresh',
      responses: {
        '200': {
          description: 'The Company User response',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    data: Schema.optionalKey(Schema.Array(CompanyUserSchema)),
                    meta: Schema.optionalKey(MetaSchema),
                  }),
                ),
              ),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        '429': _429Response,
        '5XX': { description: 'Server error' },
        default: DefaultResponse,
      },
    }),
    validator(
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
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    validator(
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
    describeRoute({
      tags: ['yodlee'],
      summary: 'Yodlee Webhook',
      description:
        'Webhook endpoint for Yodlee. Used to notify the system that a data point can be updated.',
      operationId: 'yodleeRefreshWebhook',
      responses: {
        '200': {
          description: '',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(CreditSchema)) },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        '429': _429Response,
        '5XX': { description: 'Server error' },
        default: DefaultResponse,
      },
    }),
    validator(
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
    describeRoute({
      tags: ['bank_integrations'],
      summary: 'Returns a list of Bank Integrations',
      description: 'Lists all bank integrations',
      operationId: 'getBankIntegrations',
      responses: {
        '200': {
          description: 'A list of bank integrations',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    data: Schema.optionalKey(Schema.Array(BankIntegrationSchema)),
                    meta: Schema.optionalKey(MetaSchema),
                  }),
                ),
              ),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        '429': _429Response,
        '5XX': { description: 'Server error' },
        default: DefaultResponse,
      },
    }),
    validator(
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
    validator(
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
    describeRoute({
      tags: ['bank_integrations'],
      summary: 'Adds a bank_integration',
      description: 'Adds an bank_integration to a company',
      operationId: 'storeBankIntegration',
      responses: {
        '200': {
          description: 'Returns the saved bank_integration object',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.optionalKey(BankIntegrationSchema) }),
                ),
              ),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        '429': _429Response,
        '5XX': { description: 'Server error' },
        default: DefaultResponse,
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(BankIntegrationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/bank_integrations/:id',
    describeRoute({
      tags: ['bank_integrations'],
      summary: 'Shows a bank_integration',
      description: 'Displays a bank_integration by id',
      operationId: 'showBankIntegration',
      responses: {
        '200': {
          description: 'Returns the bank_integration object',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.optionalKey(BankIntegrationSchema) }),
                ),
              ),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        '429': _429Response,
        '5XX': { description: 'Server error' },
        default: DefaultResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    validator(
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
    describeRoute({
      tags: ['bank_integrations'],
      summary: 'Updates a bank_integration',
      description: 'Handles the updating of a bank_integration by id',
      operationId: 'updateBankIntegration',
      responses: {
        '200': {
          description: 'Returns the bank_integration object',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.optionalKey(BankIntegrationSchema) }),
                ),
              ),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        '429': _429Response,
        '5XX': { description: 'Server error' },
        default: DefaultResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(BankIntegrationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/bank_integrations/:id',
    describeRoute({
      tags: ['bank_integrations'],
      summary: 'Deletes a bank_integration',
      description: 'Handles the deletion of a bank_integration by id',
      operationId: 'deleteBankIntegration',
      responses: {
        '200': {
          description: 'Returns a HTTP status',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.optionalKey(BankIntegrationSchema) }),
                ),
              ),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        '429': _429Response,
        '5XX': { description: 'Server error' },
        default: DefaultResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    validator(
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
    describeRoute({
      tags: ['bank_integrations'],
      summary: 'Shows a bank_integration for editing',
      description: 'Displays a bank_integration by id',
      operationId: 'editBankIntegration',
      responses: {
        '200': {
          description: 'Returns the bank_integration object',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.optionalKey(BankIntegrationSchema) }),
                ),
              ),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        '429': _429Response,
        '5XX': { description: 'Server error' },
        default: DefaultResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    validator(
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
    describeRoute({
      tags: ['bank_integrations'],
      summary: 'Gets a new blank bank_integration object',
      description: 'Returns a blank object with default values',
      operationId: 'getBankIntegrationsCreate',
      responses: {
        '200': {
          description: 'A blank bank_integration object',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.optionalKey(BankIntegrationSchema) }),
                ),
              ),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        '429': _429Response,
        '5XX': { description: 'Server error' },
        default: DefaultResponse,
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    validator(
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
    describeRoute({
      tags: ['bank_integrations'],
      summary: 'Performs bulk actions on an array of bank_integrations',
      description: '',
      operationId: 'bulkBankIntegrations',
      responses: {
        '200': {
          description: 'The Bulk Action response',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.optionalKey(Schema.Array(BankIntegrationSchema)) }),
                ),
              ),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        '429': _429Response,
        '5XX': { description: 'Server error' },
        default: DefaultResponse,
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['user'] })),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(GenericBulkActionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/bank_integrations/refresh_accounts',
    describeRoute({
      tags: ['bank_integrations'],
      summary: 'Gets the list of accounts from the remote server',
      description: 'Adds an bank_integration to a company',
      operationId: 'getRefreshAccounts',
      responses: {
        '200': {
          description: 'Returns the saved bank_integration object',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BankIntegrationSchema)),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        '429': _429Response,
        '5XX': { description: 'Server error' },
        default: DefaultResponse,
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    validator(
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
    describeRoute({
      tags: ['bank_integrations'],
      summary: 'Removes an account from the integration',
      description: 'Removes an account from the integration',
      operationId: 'getRemoveAccount',
      responses: {
        '200': {
          description: 'Returns the bank_integration object',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BankIntegrationSchema)),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        '429': _429Response,
        '5XX': { description: 'Server error' },
        default: DefaultResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ acc_id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    validator(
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
    describeRoute({
      tags: ['bank_integrations'],
      summary: 'Retrieve transactions for a account',
      description: 'Retrieve transactions for a account',
      operationId: 'getAccountTransactions',
      responses: {
        '200': {
          description: 'Retrieve transactions for a account',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BankIntegrationSchema)),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        '429': _429Response,
        '5XX': { description: 'Server error' },
        default: DefaultResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ acc_id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    validator(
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
    describeRoute({
      tags: ['bank_transactions'],
      summary: 'Gets a list of bank_transactions',
      description: 'Lists all bank integrations',
      operationId: 'getBankTransactions',
      responses: {
        '200': {
          description: 'A list of bank integrations',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    data: Schema.optionalKey(Schema.Array(BankTransactionSchema)),
                    meta: Schema.optionalKey(MetaSchema),
                  }),
                ),
              ),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        '429': _429Response,
        '5XX': { description: 'Server error' },
        default: DefaultResponse,
      },
    }),
    validator(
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
    validator(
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
    describeRoute({
      tags: ['bank_transactions'],
      summary: 'Adds a bank_transaction',
      description: 'Adds an bank_transaction to a company',
      operationId: 'storeBankTransaction',
      responses: {
        '200': {
          description: 'Returns the saved bank_transaction object',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.optionalKey(BankTransactionSchema) }),
                ),
              ),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        '429': _429Response,
        '5XX': { description: 'Server error' },
        default: DefaultResponse,
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(BankTransactionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/bank_transactions/:id',
    describeRoute({
      tags: ['bank_transactions'],
      summary: 'Shows a bank_transaction',
      description: 'Displays a bank_transaction by id',
      operationId: 'showBankTransaction',
      responses: {
        '200': {
          description: 'Returns the bank_transaction object',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.optionalKey(BankTransactionSchema) }),
                ),
              ),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        '429': _429Response,
        '5XX': { description: 'Server error' },
        default: DefaultResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    validator(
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
    describeRoute({
      tags: ['bank_transactions'],
      summary: 'Updates a bank_transaction',
      description: 'Handles the updating of a bank_transaction by id',
      operationId: 'updateBankTransaction',
      responses: {
        '200': {
          description: 'Returns the bank_transaction object',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.optionalKey(BankTransactionSchema) }),
                ),
              ),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        '429': _429Response,
        '5XX': { description: 'Server error' },
        default: DefaultResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(BankTransactionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/bank_transactions/:id',
    describeRoute({
      tags: ['bank_transactions'],
      summary: 'Deletes a bank_transaction',
      description: 'Handles the deletion of a bank_transaction by id',
      operationId: 'deleteBankTransaction',
      responses: {
        '200': {
          description: 'Returns a HTTP status',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.optionalKey(BankTransactionSchema) }),
                ),
              ),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        default: DefaultResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    validator(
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
    describeRoute({
      tags: ['bank_transactions'],
      summary: 'Shows a bank_transaction for editing',
      description: 'Displays a bank_transaction by id',
      operationId: 'editBankTransaction',
      responses: {
        '200': {
          description: 'Returns the bank_transaction object',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.optionalKey(BankTransactionSchema) }),
                ),
              ),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        '429': _429Response,
        '5XX': { description: 'Server error' },
        default: DefaultResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    validator(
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
    describeRoute({
      tags: ['bank_transactions'],
      summary: 'Gets a new blank bank_transaction object',
      description: 'Returns a blank object with default values',
      operationId: 'getBankTransactionsCreate',
      responses: {
        '200': {
          description: 'A blank bank_transaction object',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.optionalKey(BankTransactionSchema) }),
                ),
              ),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        '429': _429Response,
        '5XX': { description: 'Server error' },
        default: DefaultResponse,
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    validator(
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
    describeRoute({
      tags: ['bank_transactions'],
      summary: 'Bulk actions',
      description: '',
      operationId: 'bulkBankTransactions',
      responses: {
        '200': {
          description: 'The Bulk Action response',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.optionalKey(Schema.Array(BankTransactionSchema)) }),
                ),
              ),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        '429': _429Response,
        '5XX': { description: 'Server error' },
        default: DefaultResponse,
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['user'] })),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(GenericBulkActionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/bank_transactions/match',
    describeRoute({
      tags: ['bank_transactions'],
      summary: 'Match transactions',
      description:
        'Matching invoices or a payment to a bank transactions.\n\nThe API expects the id of the transaction along with either a comma separated list of invoice ids OR the payment id to associate the transaction to.\n\nExample for matching a transaction to two invoices:\n\n{"transactions":[{"id":"olejRl5ejN","invoice_ids":"JxboYBLegw,JxboYBLeXX"}]}\n\nExample for matching a transaction and a paymente:\n\n{"transactions":[{"id":"olejRl5ejN","payment_id":"JxboYBLeXf"}]}\n\nMatching expenses.\n\nYou can match an existing expense within Invoice Ninja - or - create a new expense using the following:\n\n{"transactions":[{"id":"open5pld7A","vendor_id":"gl9avJnaG1","ninja_category_id":""}]}\n\nTo match to an existing expense:\n\n{"transactions":[{"id":"Jxbo2qKagw","expense_id":"7N1aMM1aWm"}]}\n',
      operationId: 'matchBankTransactions',
      responses: {
        '200': {
          description: 'The Bulk Action response',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    data: Schema.optionalKey(Schema.Array(BankTransactionSchema)),
                    meta: Schema.optionalKey(MetaSchema),
                  }),
                ),
              ),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        '429': _429Response,
        '5XX': { description: 'Server error' },
        default: DefaultResponse,
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['user'] })),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    validator(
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
    describeRoute({
      tags: ['bank_transaction_rules'],
      summary: 'Gets a list of bank_transaction_rules',
      description: 'Lists all bank transaction rules',
      operationId: 'getBankTransactionRules',
      responses: {
        '200': {
          description: 'A list of bank integrations',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    data: Schema.optionalKey(Schema.Array(BankTransactionRuleSchema)),
                    meta: Schema.optionalKey(MetaSchema),
                  }),
                ),
              ),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        '429': _429Response,
        '5XX': { description: 'Server error' },
        default: DefaultResponse,
      },
    }),
    validator(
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
    validator(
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
    describeRoute({
      tags: ['bank_transaction_rules'],
      summary: 'Adds a bank_transaction rule',
      description: 'Adds an bank_transaction to a company',
      operationId: 'storeBankTransactionRule',
      responses: {
        '200': {
          description: 'Returns the saved bank_transaction rule object',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.optionalKey(BankTransactionRuleSchema) }),
                ),
              ),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        '429': _429Response,
        '5XX': { description: 'Server error' },
        default: DefaultResponse,
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(BankTransactionRuleSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/bank_transaction_rules/:id',
    describeRoute({
      tags: ['bank_transaction_rules'],
      summary: 'Shows a bank_transaction',
      description: 'Displays a bank_transaction by id',
      operationId: 'showBankTransactionRule',
      responses: {
        '200': {
          description: 'Returns the bank_transaction rule object',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.optionalKey(BankTransactionRuleSchema) }),
                ),
              ),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        '429': _429Response,
        '5XX': { description: 'Server error' },
        default: DefaultResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    validator(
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
    describeRoute({
      tags: ['bank_transaction_rules'],
      summary: 'Updates a bank_transaction Rule',
      description: 'Handles the updating of a bank_transaction rule by id',
      operationId: 'updateBankTransactionRule',
      responses: {
        '200': {
          description: 'Returns the bank_transaction rule object',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.optionalKey(BankTransactionRuleSchema) }),
                ),
              ),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        '429': _429Response,
        '5XX': { description: 'Server error' },
        default: DefaultResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(BankTransactionRuleSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/bank_transaction_rules/:id',
    describeRoute({
      tags: ['bank_transaction_rules'],
      summary: 'Deletes a bank_transaction rule',
      description: 'Handles the deletion of a bank_transaction rule by id',
      operationId: 'deleteBankTransactionRule',
      responses: {
        '200': {
          description: 'Returns a HTTP status',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.optionalKey(BankTransactionRuleSchema) }),
                ),
              ),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        '429': _429Response,
        '5XX': { description: 'Server error' },
        default: DefaultResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    validator(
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
    describeRoute({
      tags: ['bank_transaction_rules'],
      summary: 'Shows a bank_transaction for editing',
      description: 'Displays a bank_transaction by id',
      operationId: 'editBankTransactionRule',
      responses: {
        '200': {
          description: 'Returns the bank_transaction rule object',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.optionalKey(BankTransactionRuleSchema) }),
                ),
              ),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        '429': _429Response,
        '5XX': { description: 'Server error' },
        default: DefaultResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    validator(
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
    describeRoute({
      tags: ['bank_transaction_rules'],
      summary: 'Gets a new blank bank_transaction rule object',
      description: 'Returns a blank object with default values',
      operationId: 'getBankTransactionRulesCreate',
      responses: {
        '200': {
          description: 'A blank bank_transaction rule object',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.optionalKey(BankTransactionRuleSchema) }),
                ),
              ),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        '429': _429Response,
        '5XX': { description: 'Server error' },
        default: DefaultResponse,
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    validator(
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
    describeRoute({
      tags: ['bank_transaction_rules'],
      summary: 'Performs bulk actions on an array of bank_transaction rules',
      description: '',
      operationId: 'bulkBankTransactionRules',
      responses: {
        '200': {
          description: 'The Bulk Action response',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    data: Schema.optionalKey(Schema.Array(BankTransactionRuleSchema)),
                  }),
                ),
              ),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        '429': _429Response,
        '5XX': { description: 'Server error' },
        default: DefaultResponse,
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['user'] })),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(GenericBulkActionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/charts/totals',
    describeRoute({
      tags: ['charts'],
      summary: 'Get chart data',
      description: 'Get chart data',
      operationId: 'getChartTotals',
      responses: {
        '200': {
          description: 'json dataset of chart data',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.StructWithRest(
                    Schema.Struct({
                      currencies: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
                      start_date: Schema.optionalKey(Schema.String),
                      end_date: Schema.optionalKey(Schema.String),
                    }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  ).check(
                    Schema.makeFilter((input) =>
                      Object.entries(input).every(
                        ([key, value]) =>
                          ['currencies', 'start_date', 'end_date'].includes(key) ||
                          Schema.is(Schema.toEncoded(Schema.Struct({})))(value),
                      ),
                    ),
                  ),
                ),
              ),
            },
          },
        },
        '422': _422Response,
        '429': _429Response,
        '5XX': { description: 'Server error' },
        default: DefaultResponse,
      },
    }),
    validator(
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
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    validator(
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
    describeRoute({
      tags: ['charts'],
      summary: 'Get chart data v2',
      description: 'Get chart data (v2)',
      operationId: 'getChartTotalsV2',
      responses: {
        '200': {
          description: 'json dataset of chart data',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.StructWithRest(
                    Schema.Struct({
                      currencies: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
                      start_date: Schema.optionalKey(Schema.String),
                      end_date: Schema.optionalKey(Schema.String),
                    }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  ).check(
                    Schema.makeFilter((input) =>
                      Object.entries(input).every(
                        ([key, value]) =>
                          ['currencies', 'start_date', 'end_date'].includes(key) ||
                          Schema.is(Schema.toEncoded(Schema.Struct({})))(value),
                      ),
                    ),
                  ),
                ),
              ),
            },
          },
        },
        '422': _422Response,
        '429': _429Response,
        default: DefaultResponse,
      },
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(Schema.Struct({}))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/charts/chart_summary_v2',
    describeRoute({
      tags: ['charts'],
      summary: 'Get chart summary v2',
      description: 'Get chart summary (v2)',
      operationId: 'getChartSummaryV2',
      responses: {
        '200': {
          description: 'json dataset of chart summary',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.StructWithRest(
                    Schema.Struct({
                      start_date: Schema.optionalKey(Schema.String),
                      end_date: Schema.optionalKey(Schema.String),
                    }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  ).check(
                    Schema.makeFilter((input) =>
                      Object.entries(input).every(
                        ([key, value]) =>
                          ['start_date', 'end_date'].includes(key) ||
                          Schema.is(Schema.toEncoded(Schema.Struct({})))(value),
                      ),
                    ),
                  ),
                ),
              ),
            },
          },
        },
        '422': _422Response,
        '429': _429Response,
        default: DefaultResponse,
      },
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(Schema.Struct({}))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/charts/calculated_fields',
    describeRoute({
      tags: ['charts'],
      summary: 'Get calculated fields',
      description: 'Get chart calculated fields',
      operationId: 'getChartCalculatedFields',
      responses: {
        '200': {
          description: 'json dataset of calculated fields',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.Number)) },
          },
        },
        '422': _422Response,
        '429': _429Response,
        default: DefaultResponse,
      },
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(Schema.Struct({}))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/client_gateway_tokens',
    describeRoute({
      tags: ['client_gateway_tokens'],
      summary: 'List of client payment tokens',
      description:
        'Lists client_gateway_tokens, search and filters allow fine grained lists to be generated.\n\n    Query parameters can be added to performed more fine grained filtering of the client_gateway_tokens, these are handled by the ClientGatewayTokenFilters class which defines the methods available',
      operationId: 'getClientGatewayTokens',
      responses: {
        '200': {
          description: 'A list of client_gateway_tokens',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    data: Schema.optionalKey(Schema.Array(ClientGatewayTokenSchema)),
                    meta: Schema.optionalKey(MetaSchema),
                  }),
                ),
              ),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        '429': _429Response,
        '5XX': { description: 'Server error' },
        default: DefaultResponse,
      },
    }),
    validator(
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
    validator(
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
    describeRoute({
      tags: ['client_gateway_tokens'],
      summary: 'Adds a client payment token',
      description: 'Adds a client payment token to a company',
      operationId: 'storeClientGatewayToken',
      responses: {
        '200': {
          description: 'Returns the saved client payment token object',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.optionalKey(ClientGatewayTokenSchema) }),
                ),
              ),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        '429': _429Response,
        '5XX': { description: 'Server error' },
        default: DefaultResponse,
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(ClientGatewayTokenRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/client_gateway_tokens/:id',
    describeRoute({
      tags: ['client_gateway_tokens'],
      summary: 'Shows a client payment token',
      description: 'Displays a client payment token by id',
      operationId: 'showClientGatewayToken',
      responses: {
        '200': {
          description: 'Returns the client payment token object',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.optionalKey(ClientGatewayTokenSchema) }),
                ),
              ),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        '429': _429Response,
        '5XX': { description: 'Server error' },
        default: DefaultResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    validator(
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
    describeRoute({
      tags: ['client_gateway_tokens'],
      summary: 'Updates a client payment token',
      description: 'Handles the updating of a client payment token by id',
      operationId: 'updateClientGatewayToken',
      responses: {
        '200': {
          description: 'Returns the client payment token object',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.optionalKey(ClientGatewayTokenSchema) }),
                ),
              ),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        '429': _429Response,
        '5XX': { description: 'Server error' },
        default: DefaultResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(ClientGatewayTokenRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/client_gateway_tokens/:id',
    describeRoute({
      tags: ['client_gateway_tokens'],
      summary: 'Deletes a client',
      description: 'Handles the deletion of a client payment token by id',
      operationId: 'deleteClientGatewayToken',
      responses: {
        '200': {
          description: 'Returns a HTTP status',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.optionalKey(ClientGatewayTokenSchema) }),
                ),
              ),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        '429': _429Response,
        '5XX': { description: 'Server error' },
        default: DefaultResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    validator(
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
    describeRoute({
      tags: ['client_gateway_tokens'],
      summary: 'Shows a client payment token for editting',
      description: 'Displays a client by id',
      operationId: 'editClientGatewayToken',
      responses: {
        '200': {
          description: 'Returns the client payment token object',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.optionalKey(ClientGatewayTokenSchema) }),
                ),
              ),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        '429': _429Response,
        '5XX': { description: 'Server error' },
        default: DefaultResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    validator(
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
    describeRoute({
      tags: ['client_gateway_tokens'],
      summary: 'Gets a new blank client payment token object',
      description: 'Returns a blank object with default values',
      operationId: 'getClientGatewayTokensCreate',
      responses: {
        '200': {
          description: 'A blank client payment token object',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.optionalKey(ClientGatewayTokenSchema) }),
                ),
              ),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        '429': _429Response,
        '5XX': { description: 'Server error' },
        default: DefaultResponse,
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    validator(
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
    describeRoute({
      tags: ['companies'],
      summary: 'Gets a list of companies',
      description:
        'Lists companies, search and filters allow fine grained lists to be generated.\n\n        Query parameters can be added to performed more fine grained filtering of the companies, these are handled by the CompanyFilters class which defines the methods available',
      operationId: 'getCompanies',
      responses: {
        '200': {
          description: 'A list of companies',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    data: Schema.optionalKey(Schema.Array(CompanySchema)),
                    meta: Schema.optionalKey(MetaSchema),
                  }),
                ),
              ),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        '429': _429Response,
        '5XX': { description: 'Server error' },
        default: DefaultResponse,
      },
    }),
    validator(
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
    validator(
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
    describeRoute({
      tags: ['companies'],
      summary: 'Adds a company',
      description: 'Adds an company to the system',
      operationId: 'storeCompany',
      responses: {
        '200': {
          description: 'Returns the company users of the new company',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.optionalKey(Schema.Array(CompanyUserSchema)) }),
                ),
              ),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        '429': _429Response,
        '5XX': { description: 'Server error' },
        default: DefaultResponse,
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    validator(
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
    describeRoute({
      tags: ['companies'],
      summary: 'Gets a new blank company object',
      description: 'Returns a blank object with default values',
      operationId: 'getCompaniesCreate',
      responses: {
        '200': {
          description: 'A blank company object',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.optionalKey(CompanySchema) }),
                ),
              ),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        '429': _429Response,
        '5XX': { description: 'Server error' },
        default: DefaultResponse,
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    validator(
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
    describeRoute({
      tags: ['companies'],
      summary: 'Shows an company',
      description: 'Displays an company by id',
      operationId: 'showCompany',
      responses: {
        '200': {
          description: 'Returns the company object',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.optionalKey(CompanySchema) }),
                ),
              ),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        '429': _429Response,
        '5XX': { description: 'Server error' },
        default: DefaultResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    validator(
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
    describeRoute({
      tags: ['companies'],
      summary: 'Updates an company',
      description: 'Handles the updating of an company by id',
      operationId: 'updateCompany',
      responses: {
        '200': {
          description: 'Returns the company object',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.optionalKey(CompanySchema) }),
                ),
              ),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        '429': _429Response,
        '5XX': { description: 'Server error' },
        default: DefaultResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(CompanyRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/companies/:id',
    describeRoute({
      tags: ['companies'],
      summary: 'Deletes a company',
      description: 'Handles the deletion of an company by id',
      operationId: 'deleteCompany',
      responses: {
        '200': {
          description: 'Returns a HTTP status',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.optionalKey(CompanySchema) }),
                ),
              ),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        '429': _429Response,
        '5XX': { description: 'Server error' },
        default: DefaultResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    validator(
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
    describeRoute({
      tags: ['companies'],
      summary: 'Shows an company for editting',
      description: 'Displays an company by id',
      operationId: 'editCompany',
      responses: {
        '200': {
          description: 'Returns the company object',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.optionalKey(CompanySchema) }),
                ),
              ),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        '429': _429Response,
        '5XX': { description: 'Server error' },
        default: DefaultResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    validator(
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
    describeRoute({
      tags: ['companies'],
      summary: 'Uploads a document to a company',
      description: 'Handles the uploading of a document to a company',
      operationId: 'uploadCompanies',
      responses: {
        '200': {
          description: 'Returns the client object',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.optionalKey(CompanySchema) }),
                ),
              ),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        '429': _429Response,
        '5XX': { description: 'Server error' },
        default: DefaultResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    validator(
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
    describeRoute({
      tags: ['companies'],
      summary: 'Sets the company as the default company.',
      description: 'Sets the company as the default company.',
      operationId: 'setDefaultCompany',
      responses: {
        '200': {
          description: 'Returns the company object',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.optionalKey(CompanySchema) }),
                ),
              ),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        '429': _429Response,
        '5XX': { description: 'Server error' },
        default: DefaultResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ company: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    validator(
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
    describeRoute({
      tags: ['companies'],
      summary: 'Returns the current comapny',
      description: 'Returns the current company based on the API token passed in',
      operationId: 'showCurrentCompany',
      responses: {
        '200': {
          description: 'Returns the company object',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.optionalKey(CompanySchema) }),
                ),
              ),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        '429': _429Response,
        '5XX': { description: 'Server error' },
        default: DefaultResponse,
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    validator(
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
    describeRoute({
      tags: ['company_gateways'],
      summary: 'Gets a list of company_gateways',
      description:
        'Lists company_gateways, search and filters allow fine grained lists to be generated.\n\n        Query parameters can be added to performed more fine grained filtering of the company_gateways, these are handled by the CompanyGatewayFilters class which defines the methods available',
      operationId: 'getCompanyGateways',
      responses: {
        '200': {
          description: 'A list of company_gateways',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    data: Schema.optionalKey(Schema.Array(CompanyGatewaySchema)),
                    meta: Schema.optionalKey(MetaSchema),
                  }),
                ),
              ),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        '429': _429Response,
        '5XX': { description: 'Server error' },
        default: DefaultResponse,
      },
    }),
    validator(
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
    validator(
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
    describeRoute({
      tags: ['company_gateways'],
      summary: 'Adds a CompanyGateway',
      description: 'Adds an CompanyGateway to the system',
      operationId: 'storeCompanyGateway',
      responses: {
        '200': {
          description: 'Returns the saved CompanyGateway object',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.optionalKey(CompanyGatewaySchema) }),
                ),
              ),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        '429': _429Response,
        '5XX': { description: 'Server error' },
        default: DefaultResponse,
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(CompanyGatewaySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/company_gateways/create',
    describeRoute({
      tags: ['company_gateways'],
      summary: 'Gets a new blank CompanyGateway object',
      description: 'Returns a blank object with default values',
      operationId: 'getCompanyGatewaysCreate',
      responses: {
        '200': {
          description: 'A blank CompanyGateway object',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.optionalKey(CompanyGatewaySchema) }),
                ),
              ),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        default: DefaultResponse,
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    validator(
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
    describeRoute({
      tags: ['company_gateways'],
      summary: 'Shows an CompanyGateway',
      description: 'Displays an CompanyGateway by id',
      operationId: 'showCompanyGateway',
      responses: {
        '200': {
          description: 'Returns the CompanyGateway object',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.optionalKey(CompanyGatewaySchema) }),
                ),
              ),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        default: DefaultResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    validator(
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
    describeRoute({
      tags: ['company_gateways'],
      summary: 'Updates an CompanyGateway',
      description: 'Handles the updating of an CompanyGateway by id',
      operationId: 'updateCompanyGateway',
      responses: {
        '200': {
          description: 'Returns the CompanyGateway object',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.optionalKey(CompanyGatewaySchema) }),
                ),
              ),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        default: DefaultResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(CompanyGatewaySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/company_gateways/:id',
    describeRoute({
      tags: ['company_gateways'],
      summary: 'Deletes a CompanyGateway',
      description: 'Handles the deletion of an CompanyGateway by id',
      operationId: 'deleteCompanyGateway',
      responses: {
        '200': {
          description: 'Returns a HTTP status',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.optionalKey(CompanyGatewaySchema) }),
                ),
              ),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        default: DefaultResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    validator(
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
    describeRoute({
      tags: ['company_gateways'],
      summary: 'Shows an CompanyGateway for editting',
      description: 'Displays an CompanyGateway by id',
      operationId: 'editCompanyGateway',
      responses: {
        '200': {
          description: 'Returns the CompanyGateway object',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.optionalKey(CompanyGatewaySchema) }),
                ),
              ),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        default: DefaultResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    validator(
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
    describeRoute({
      tags: ['company_gateways'],
      summary: 'Performs bulk actions on an array of company_gateways',
      description: '',
      operationId: 'bulkCompanyGateways',
      responses: {
        '200': {
          description: 'The Company Gateways response',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.optionalKey(Schema.Array(CompanyGatewaySchema)) }),
                ),
              ),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        default: DefaultResponse,
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['user'] })),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(GenericBulkActionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/company_ledger',
    describeRoute({
      tags: ['company_ledger'],
      summary: 'Gets a list of company_ledger',
      description: 'Lists the company_ledger.',
      operationId: 'getCompanyLedger',
      responses: {
        '200': {
          description: 'A list of company_ledger',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    data: Schema.optionalKey(Schema.Array(CompanyLedgerSchema)),
                    meta: Schema.optionalKey(MetaSchema),
                  }),
                ),
              ),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        default: DefaultResponse,
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    validator(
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
    describeRoute({
      tags: ['connected_account'],
      summary: 'Connect an oauth user to an existing user',
      description: 'Refreshes the dataset',
      operationId: 'postConnectedAccount',
      responses: {
        '200': {
          description: 'The Company User response',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(UserSchema)) },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        default: DefaultResponse,
      },
    }),
    validator(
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
    validator(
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
    describeRoute({
      tags: ['designs'],
      summary: 'Gets a list of designs',
      description: 'Lists designs',
      operationId: 'getDesigns',
      responses: {
        '200': {
          description: 'A list of designs',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    data: Schema.optionalKey(Schema.Array(DesignSchema)),
                    meta: Schema.optionalKey(MetaSchema),
                  }),
                ),
              ),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        default: DefaultResponse,
      },
    }),
    validator(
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
    validator(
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
    describeRoute({
      tags: ['designs'],
      summary: 'Adds a design',
      description: 'Adds an design to a company',
      operationId: 'storeDesign',
      responses: {
        '200': {
          description: 'Returns the saved design object',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.optionalKey(DesignSchema) }),
                ),
              ),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        default: DefaultResponse,
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(DesignSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/designs/:id',
    describeRoute({
      tags: ['designs'],
      summary: 'Shows a design',
      description: 'Displays a design by id',
      operationId: 'showDesign',
      responses: {
        '200': {
          description: 'Returns the expense object',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.optionalKey(DesignSchema) }),
                ),
              ),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        default: DefaultResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    validator(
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
    describeRoute({
      tags: ['designs'],
      summary: 'Updates a design',
      description: 'Handles the updating of a design by id',
      operationId: 'updateDesign',
      responses: {
        '200': {
          description: 'Returns the design object',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.optionalKey(DesignSchema) }),
                ),
              ),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        default: DefaultResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(DesignSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/designs/:id',
    describeRoute({
      tags: ['designs'],
      summary: 'Deletes a design',
      description: 'Handles the deletion of a design by id',
      operationId: 'deleteDesign',
      responses: {
        '200': {
          description: 'Returns a HTTP status',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.optionalKey(DesignSchema) }),
                ),
              ),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        default: DefaultResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    validator(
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
    describeRoute({
      tags: ['designs'],
      summary: 'Shows a design for editting',
      description: 'Displays a design by id',
      operationId: 'editDesign',
      responses: {
        '200': {
          description: 'Returns the design object',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.optionalKey(DesignSchema) }),
                ),
              ),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        default: DefaultResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    validator(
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
    describeRoute({
      tags: ['designs'],
      summary: 'Gets a new blank design object',
      description: 'Returns a blank object with default values',
      operationId: 'getDesignsCreate',
      responses: {
        '200': {
          description: 'A blank design object',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.optionalKey(DesignSchema) }),
                ),
              ),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        default: DefaultResponse,
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    validator(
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
    describeRoute({
      tags: ['designs'],
      summary: 'Performs bulk actions on an array of designs',
      description: '',
      operationId: 'bulkDesigns',
      responses: {
        '200': {
          description: 'The Design User response',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.optionalKey(Schema.Array(DesignSchema)) }),
                ),
              ),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        default: DefaultResponse,
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['user'] })),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(GenericBulkActionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/documents',
    describeRoute({
      tags: ['documents'],
      summary: 'Gets a list of documents',
      description:
        'Lists documents, search and filters allow fine grained lists to be generated.\n\n    Query parameters can be added to performed more fine grained filtering of the documents, these are handled by the DocumentsFilters class which defines the methods available',
      operationId: 'getDocuments',
      responses: {
        '200': {
          description: 'A list of documents',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    data: Schema.optionalKey(Schema.Array(DocumentSchema)),
                    meta: Schema.optionalKey(MetaSchema),
                  }),
                ),
              ),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        default: DefaultResponse,
      },
    }),
    validator(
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
    validator(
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
    describeRoute({
      tags: ['emails'],
      summary: 'Sends an email for an entity',
      description: 'Sends an email for an entity',
      operationId: 'sendEmailTemplate',
      responses: {
        '200': {
          description: 'success',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.optionalKey(InvoiceSchema) }),
                ),
              ),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        default: DefaultResponse,
      },
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    validator(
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
    describeRoute({
      tags: ['expense_categories'],
      summary: 'Gets a list of expense_categories',
      description: 'Lists tax rates',
      operationId: 'getExpenseCategorys',
      responses: {
        '200': {
          description: 'A list of expense_categories',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    data: Schema.optionalKey(Schema.Array(ExpenseCategorySchema)),
                    meta: Schema.optionalKey(MetaSchema),
                  }),
                ),
              ),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        default: DefaultResponse,
      },
    }),
    validator(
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
    describeRoute({
      tags: ['expense_categories'],
      summary: 'Adds a expense category',
      description: 'Adds an expense category to the system',
      operationId: 'storeExpenseCategory',
      responses: {
        '200': {
          description: 'Returns the saved invoice object',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.optionalKey(ExpenseCategorySchema) }),
                ),
              ),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        default: DefaultResponse,
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(ExpenseCategorySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/expense_categories/create',
    describeRoute({
      tags: ['expense_categories'],
      summary: 'Gets a new blank Expens Category object',
      description: 'Returns a blank object with default values',
      operationId: 'getExpenseCategoryCreate',
      responses: {
        '200': {
          description: 'A blank Expens Category object',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.optionalKey(ExpenseCategorySchema) }),
                ),
              ),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        default: DefaultResponse,
      },
    }),
    validator(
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
    describeRoute({
      tags: ['expense_categories'],
      summary: 'Shows a Expens Category',
      description: 'Displays an ExpenseCategory by id',
      operationId: 'showExpenseCategory',
      responses: {
        '200': {
          description: 'Returns the Expens Category object',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.optionalKey(ExpenseCategorySchema) }),
                ),
              ),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        default: DefaultResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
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
    describeRoute({
      tags: ['expense_categories'],
      summary: 'Updates a tax rate',
      description: 'Handles the updating of a tax rate by id',
      operationId: 'updateExpenseCategory',
      responses: {
        '200': {
          description: 'Returns the ExpenseCategory object',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.optionalKey(ExpenseCategorySchema) }),
                ),
              ),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        default: DefaultResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(ExpenseCategorySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/expense_categories/:id',
    describeRoute({
      tags: ['expense_categories'],
      summary: 'Deletes a ExpenseCategory',
      description: 'Handles the deletion of an ExpenseCategory by id',
      operationId: 'deleteExpenseCategory',
      responses: {
        '200': {
          description: 'Returns a HTTP status',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.optionalKey(ExpenseCategorySchema) }),
                ),
              ),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        default: DefaultResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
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
    describeRoute({
      tags: ['expense_categories'],
      summary: 'Shows a Expens Category for editting',
      description: 'Displays a Expens Category by id',
      operationId: 'editExpenseCategory',
      responses: {
        '200': {
          description: 'Returns the Expens Category object',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.optionalKey(ExpenseCategorySchema) }),
                ),
              ),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        default: DefaultResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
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
    describeRoute({
      tags: ['expense_categories'],
      summary: 'Performs bulk actions on an array of ExpenseCategorys',
      description: '',
      operationId: 'bulkExpenseCategorys',
      responses: {
        '200': {
          description: 'The ExpenseCategory List response',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.optionalKey(Schema.Array(ExpenseCategorySchema)) }),
                ),
              ),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        default: DefaultResponse,
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['user'] })),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(GenericBulkActionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/expenses',
    describeRoute({
      tags: ['expenses'],
      summary: 'Gets a list of expenses',
      description:
        'Lists expenses, search and filters allow fine grained lists to be generated.\n\n    Query parameters can be added to performed more fine grained filtering of the expenses, these are handled by the ExpenseFilters class which defines the methods available',
      operationId: 'getExpenses',
      responses: {
        '200': {
          description: 'A list of expenses',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    data: Schema.optionalKey(Schema.Array(ExpenseSchema)),
                    meta: Schema.optionalKey(MetaSchema),
                  }),
                ),
              ),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        default: DefaultResponse,
      },
    }),
    validator(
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
    validator(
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
    describeRoute({
      tags: ['expenses'],
      summary: 'Adds an expense',
      description: 'Adds a expense to a company',
      operationId: 'storeExpense',
      responses: {
        '200': {
          description: 'Returns the saved expense object',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.optionalKey(ExpenseSchema) }),
                ),
              ),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        default: DefaultResponse,
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(ExpenseRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/expenses/:id',
    describeRoute({
      tags: ['expenses'],
      summary: 'Shows a expense',
      description: 'Displays a expense by id',
      operationId: 'showExpense',
      responses: {
        '200': {
          description: 'Returns the expense object',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.optionalKey(ExpenseSchema) }),
                ),
              ),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        default: DefaultResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    validator(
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
    describeRoute({
      tags: ['expenses'],
      summary: 'Updates a expense',
      description: 'Handles the updating of a expense by id',
      operationId: 'updateExpense',
      responses: {
        '200': {
          description: 'Returns the expense object',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.optionalKey(ExpenseSchema) }),
                ),
              ),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        default: DefaultResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(ExpenseRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/expenses/:id',
    describeRoute({
      tags: ['expenses'],
      summary: 'Deletes a expense',
      description: 'Handles the deletion of a expense by id',
      operationId: 'deleteExpense',
      responses: {
        '200': {
          description: 'Returns a HTTP status',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.optionalKey(ExpenseSchema) }),
                ),
              ),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        default: DefaultResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    validator(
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
    describeRoute({
      tags: ['expenses'],
      summary: 'Shows a expense for editing',
      description: 'Displays a client by id',
      operationId: 'editExpense',
      responses: {
        '200': {
          description: 'Returns the expense object',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.optionalKey(ExpenseSchema) }),
                ),
              ),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        default: DefaultResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    validator(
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
    describeRoute({
      tags: ['expenses'],
      summary: 'Gets a new blank expense object',
      description: 'Returns a blank object with default values',
      operationId: 'getExpensesCreate',
      responses: {
        '200': {
          description: 'A blank expense object',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.optionalKey(ExpenseSchema) }),
                ),
              ),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        default: DefaultResponse,
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    validator(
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
    describeRoute({
      tags: ['expenses'],
      summary: 'Performs bulk actions on an array of expenses',
      description: '',
      operationId: 'bulkExpenses',
      responses: {
        '200': {
          description: 'The Expense User response',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.optionalKey(Schema.Array(ExpenseSchema)) }),
                ),
              ),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        default: DefaultResponse,
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['user'] })),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(GenericBulkActionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/expenses/:id/upload',
    describeRoute({
      tags: ['expense'],
      summary: 'Uploads a document to a expense',
      description: 'Handles the uploading of a document to a expense',
      operationId: 'uploadExpense',
      responses: {
        '200': {
          description: 'Returns the Expense object',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.optionalKey(ExpenseSchema) }),
                ),
              ),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        default: DefaultResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    validator(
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
    describeRoute({
      tags: ['export'],
      summary: 'Export data from the system',
      description: 'Export data from the system',
      operationId: 'getExport',
      responses: {
        '200': {
          description: 'success',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    message: Schema.optionalKey(Schema.String),
                    url: Schema.optionalKey(Schema.String),
                  }),
                ),
              ),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        default: DefaultResponse,
      },
    }),
    validator(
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
    describeRoute({
      tags: ['group_settings'],
      summary: 'Gets a list of group_settings',
      description:
        'Lists group_settings, search and filters allow fine grained lists to be generated.\n\n        Query parameters can be added to performed more fine grained filtering of the group_settings, these are handled by the GroupSettingFilters class which defines the methods available',
      operationId: 'getGroupSettings',
      responses: {
        '200': {
          description: 'A list of group_settings',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    data: Schema.optionalKey(Schema.Array(GroupSettingSchema)),
                    meta: Schema.optionalKey(MetaSchema),
                  }),
                ),
              ),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        default: DefaultResponse,
      },
    }),
    validator(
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
    validator(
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
    describeRoute({
      tags: ['group_settings'],
      summary: 'Adds a GroupSetting',
      description: 'Adds an GroupSetting to the system',
      operationId: 'storeGroupSetting',
      responses: {
        '200': {
          description: 'Returns the saved GroupSetting object',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.optionalKey(GroupSettingSchema) }),
                ),
              ),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        default: DefaultResponse,
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(GroupSettingSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/group_settings/create',
    describeRoute({
      tags: ['group_settings'],
      summary: 'Gets a new blank GroupSetting object',
      description: 'Returns a blank object with default values',
      operationId: 'getGroupSettingsCreate',
      responses: {
        '200': {
          description: 'A blank GroupSetting object',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.optionalKey(GroupSettingSchema) }),
                ),
              ),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        default: DefaultResponse,
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    validator(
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
    describeRoute({
      tags: ['group_settings'],
      summary: 'Shows an GroupSetting',
      description: 'Displays an GroupSetting by id',
      operationId: 'showGroupSetting',
      responses: {
        '200': {
          description: 'Returns the GroupSetting object',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.optionalKey(GroupSettingSchema) }),
                ),
              ),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        default: DefaultResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    validator(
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
    describeRoute({
      tags: ['group_settings'],
      summary: 'Updates an GroupSetting',
      description: 'Handles the updating of an GroupSetting by id',
      operationId: 'updateGroupSetting',
      responses: {
        '200': {
          description: 'Returns the GroupSetting object',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.optionalKey(GroupSettingSchema) }),
                ),
              ),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        default: DefaultResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(GroupSettingSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/group_settings/:id',
    describeRoute({
      tags: ['group_settings'],
      summary: 'Deletes a GroupSetting',
      description: 'Handles the deletion of an GroupSetting by id',
      operationId: 'deleteGroupSetting',
      responses: {
        '200': {
          description: 'Returns a HTTP status',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.optionalKey(GroupSettingSchema) }),
                ),
              ),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        default: DefaultResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    validator(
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
    describeRoute({
      tags: ['group_settings'],
      summary: 'Shows an GroupSetting for editting',
      description: 'Displays an GroupSetting by id',
      operationId: 'editGroupSetting',
      responses: {
        '200': {
          description: 'Returns the GroupSetting object',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.optionalKey(GroupSettingSchema) }),
                ),
              ),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        default: DefaultResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    validator(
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
    describeRoute({
      tags: ['group_settings'],
      summary: 'Performs bulk actions on an array of group_settings',
      description: '',
      operationId: 'bulkGroupSettings',
      responses: {
        '200': {
          description: 'The Bulk Action response',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.optionalKey(Schema.Array(GroupSettingSchema)) }),
                ),
              ),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        default: DefaultResponse,
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['user'] })),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(GenericBulkActionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/group_settings/:id/upload',
    describeRoute({
      tags: ['group_settings'],
      summary: 'Uploads a document to a group setting',
      description: 'Handles the uploading of a document to a group setting',
      operationId: 'uploadGroupSetting',
      responses: {
        '200': {
          description: 'Returns the Group Setting object',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.optionalKey(GroupSettingSchema) }),
                ),
              ),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        default: DefaultResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    validator(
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
    describeRoute({
      tags: ['imports'],
      summary: 'Pre Import CSV data',
      description:
        "The preimport endpoint is the first step when importing CSV data into Invoice Ninja. It validates your file(s) and returns the column headers found in each CSV, allowing you to map them to system fields before performing the actual import.\n\n**How it works**\n\n1. Set `import_type` to indicate the entity type (e.g. `invoice`, `quote`, `client`, `product`, `payment`, `vendor`, `expense`).\n2. Attach one or more CSV files using the `files[]` parameter, keyed by entity type:\n   - `files[invoice]` — invoice records\n   - `files[client]` — client records\n   - `files[product]` — product records\n   - `files[payment]` — payment records\n   - `files[vendor]` — vendor records\n   - `files[expense]` — expense records\n3. The response returns the detected column headers for each uploaded file so you can build a field mapping for the subsequent `/api/v1/import` call.\n\nYou may upload multiple entity files in a single request. Only include the entity types relevant to your import.\n\n**Example**\n\n```bash\ncurl -X POST 'https://invoiceninja.com/api/v1/preimport' \\\n  -H 'X-API-TOKEN: YOUR_API_TOKEN_HERE' \\\n  -H 'Accept: application/json' \\\n  -F 'import_type=invoice' \\\n  -F 'files[invoice]=@invoices.csv' \\\n  -F 'files[client]=@clients.csv'\n```\n",
      operationId: 'preimport',
      responses: {
        '200': {
          description:
            'Returns a hash identifying the uploaded file(s) and a mappings object for each entity type submitted.\n\n- **hash** — A unique reference to the uploaded file(s). Pass this to `/api/v1/import` when executing the import.\n- **mappings** — An object keyed by entity type (e.g. `invoice`, `client`). Each entity contains:\n  - **available** — The system fields that can be mapped to for this entity (e.g. `invoice.number`, `client.name`, `item.cost`).\n  - **headers** — A two-dimensional array. The first element contains the column headers detected from your CSV. The second element contains a sample data row, useful for previewing values during field mapping.\n  - **hints** — An array of suggested mappings, one per CSV column. Each value is an index into the `available` array representing the best-guess system field for that column, or `null` when no match could be determined.\n',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    hash: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'Unique reference to the uploaded file(s), required for the subsequent import call.',
                        jsonSchemaExamples: ['MvKeSwMnhAfgkzdYKgxM5ummxGbLIdNm'],
                      }),
                    ),
                    mappings: Schema.optionalKey(
                      Schema.Record(
                        Schema.String,
                        Schema.Struct({
                          available: Schema.optionalKey(
                            Schema.Array(Schema.String).annotate({
                              description: 'System fields available for mapping.',
                              jsonSchemaExamples: [
                                [
                                  'invoice.number',
                                  'invoice.amount',
                                  'client.name',
                                  'item.quantity',
                                  'item.cost',
                                ],
                              ],
                            }),
                          ),
                          headers: Schema.optionalKey(
                            Schema.Array(Schema.Array(Schema.String)).annotate({
                              description:
                                'A two-element array: the first element is the CSV column headers, the second is a sample data row.',
                              jsonSchemaExamples: [
                                [
                                  ['Client Name', 'Invoice Number', 'Amount'],
                                  ['Acme Corp', 'INV-001', '1500.00'],
                                ],
                              ],
                            }),
                          ),
                          hints: Schema.optionalKey(
                            Schema.Array(
                              Schema.NullOr(Schema.Number.check(Schema.isInt())),
                            ).annotate({
                              description:
                                'Suggested mapping indices into the `available` array for each CSV column. A value of null indicates no suggested match.',
                              jsonSchemaExamples: [[4, 0, 2]],
                            }),
                          ),
                        }),
                      ).annotate({
                        description:
                          'An object keyed by entity type containing field mapping data for each uploaded CSV.',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        default: DefaultResponse,
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    validator(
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
    describeRoute({
      tags: ['imports'],
      summary: 'Import CSV data',
      description:
        'The import endpoint executes the actual data import. Call this after `/api/v1/preimport` has returned the file hash, available fields, and column headers.\n\nUsing the data from the preimport response, construct a `column_map` that tells the system how each CSV column maps to a system field. The import runs asynchronously — you will receive an email notification once it completes.\n\n**Request body**\n\n- **hash** — The unique file reference returned by `/api/v1/preimport`.\n- **import_type** — The source format (e.g. `csv`, `freshbooks`, `invoice2go`, `invoicely`).\n- **skip_header** — Set to `true` to skip the first row of the CSV (the header row).\n- **column_map** — An object keyed by entity type (e.g. `invoice`, `client`). Each entity contains:\n  - **mapping** — An object where each key is the CSV column index (as a string) and each value is the target system field from the `available` array, or an empty string `""` to skip that column.\n\n---\n\n### Available mapping fields\n\nEach mapping value uses the format `entity.property`. The tables below list every available field per entity type.\n\n### Data Matching:\n\n#### Client Matching:\n  Matching a record to a client is performed by using the clients email address (first) or the clients (exact) name. If no match is found, a new client is created.\n\n#### Multi line item invoice/quote/credits/recurring invoice Matching:\n  If you need to import multiple line items into an invoice (other other entity) you will want to assign the same (unique) invoice number to each row in the csv file, the system will group together lines where the invoice number is the same and create line items for each row.\n\n#### Invoice fields (`files[invoice]`)\n\n| Field | Description |\n|---|---|\n| `invoice.number` | Invoice number |\n| `invoice.user_id` | Assigned user |\n| `invoice.amount` | Invoice amount |\n| `invoice.balance` | Outstanding balance |\n| `invoice.discount` | Discount value |\n| `invoice.po_number` | Purchase order number |\n| `invoice.date` | Invoice date |\n| `invoice.due_date` | Due date |\n| `invoice.terms` | Invoice terms |\n| `invoice.status` | Invoice status |\n| `invoice.public_notes` | Public notes (visible to client) |\n| `invoice.is_sent` | Whether the invoice has been sent |\n| `invoice.private_notes` | Private notes (internal only) |\n| `invoice.uses_inclusive_taxes` | Whether tax amounts are inclusive |\n| `invoice.tax_name1` | Tax name (tier 1) |\n| `invoice.tax_rate1` | Tax rate (tier 1) |\n| `invoice.tax_name2` | Tax name (tier 2) |\n| `invoice.tax_rate2` | Tax rate (tier 2) |\n| `invoice.tax_name3` | Tax name (tier 3) |\n| `invoice.tax_rate3` | Tax rate (tier 3) |\n| `invoice.is_amount_discount` | Whether discount is a fixed amount |\n| `invoice.footer` | Invoice footer |\n| `invoice.partial` | Partial/deposit amount |\n| `invoice.partial_due_date` | Partial payment due date |\n| `invoice.custom_value1` | Custom field 1 |\n| `invoice.custom_value2` | Custom field 2 |\n| `invoice.custom_value3` | Custom field 3 |\n| `invoice.custom_value4` | Custom field 4 |\n| `invoice.custom_surcharge1` | Custom surcharge 1 |\n| `invoice.custom_surcharge2` | Custom surcharge 2 |\n| `invoice.custom_surcharge3` | Custom surcharge 3 |\n| `invoice.custom_surcharge4` | Custom surcharge 4 |\n| `invoice.exchange_rate` | Currency exchange rate |\n| `client.name` | Client name |\n| `client.email` | Client email |\n| `payment.date` | Payment date |\n| `payment.amount` | Payment amount |\n| `payment.transaction_reference` | Payment transaction reference |\n| `item.quantity` | Line item quantity |\n| `item.cost` | Line item unit cost |\n| `item.product_key` | Line item product key |\n| `item.notes` | Line item description |\n| `item.discount` | Line item discount |\n| `item.is_amount_discount` | Whether line item discount is a fixed amount |\n| `item.tax_name1` | Line item tax name (tier 1) |\n| `item.tax_rate1` | Line item tax rate (tier 1) |\n| `item.tax_name2` | Line item tax name (tier 2) |\n| `item.tax_rate2` | Line item tax rate (tier 2) |\n| `item.tax_name3` | Line item tax name (tier 3) |\n| `item.tax_rate3` | Line item tax rate (tier 3) |\n| `item.custom_value1` | Line item custom field 1 |\n| `item.custom_value2` | Line item custom field 2 |\n| `item.custom_value3` | Line item custom field 3 |\n| `item.custom_value4` | Line item custom field 4 |\n| `item.type_id` | Line item type |\n\n#### Client fields (`files[client]`)\n\n| Field | Description |\n|---|---|\n| `client.name` | Client name |\n| `client.user_id` | Assigned user |\n| `client.balance` | Account balance |\n| `client.paid_to_date` | Total paid to date |\n| `client.currency_id` | Currency |\n| `client.website` | Website URL |\n| `client.private_notes` | Private notes |\n| `client.industry_id` | Industry |\n| `client.size_id` | Company size |\n| `client.address1` | Address line 1 |\n| `client.address2` | Address line 2 |\n| `client.city` | City |\n| `client.state` | State/province |\n| `client.postal_code` | Postal code |\n| `client.country_id` | Country |\n| `client.custom_value1` | Custom field 1 |\n| `client.custom_value2` | Custom field 2 |\n| `client.custom_value3` | Custom field 3 |\n| `client.custom_value4` | Custom field 4 |\n| `client.shipping_address1` | Shipping address line 1 |\n| `client.shipping_address2` | Shipping address line 2 |\n| `client.shipping_city` | Shipping city |\n| `client.shipping_state` | Shipping state/province |\n| `client.shipping_postal_code` | Shipping postal code |\n| `client.shipping_country_id` | Shipping country |\n| `client.payment_terms` | Default payment terms |\n| `client.vat_number` | VAT/tax number |\n| `client.id_number` | ID number |\n| `client.public_notes` | Public notes |\n| `client.phone` | Phone number |\n| `contact.first_name` | Contact first name |\n| `contact.last_name` | Contact last name |\n| `contact.email` | Contact email |\n| `contact.phone` | Contact phone |\n| `contact.custom_value1` | Contact custom field 1 |\n| `contact.custom_value2` | Contact custom field 2 |\n| `contact.custom_value3` | Contact custom field 3 |\n| `contact.custom_value4` | Contact custom field 4 |\n\n#### Product fields (`files[product]`)\n\n| Field | Description |\n|---|---|\n| `product.product_key` | Product key/name |\n| `product.notes` | Product description |\n| `product.cost` | Product cost |\n| `product.price` | Product price |\n| `product.quantity` | Default quantity |\n| `product.tax_name1` | Tax name (tier 1) |\n| `product.tax_rate1` | Tax rate (tier 1) |\n| `product.tax_name2` | Tax name (tier 2) |\n| `product.tax_rate2` | Tax rate (tier 2) |\n| `product.tax_name3` | Tax name (tier 3) |\n| `product.tax_rate3` | Tax rate (tier 3) |\n| `product.custom_value1` | Custom field 1 |\n| `product.custom_value2` | Custom field 2 |\n| `product.custom_value3` | Custom field 3 |\n| `product.custom_value4` | Custom field 4 |\n| `product.image_url` | Product image URL |\n| `product.in_stock_quantity` | In-stock quantity |\n| `product.tax_category` | Tax category |\n| `product.max_quantity` | Maximum quantity |\n\n#### Payment fields (`files[payment]`)\n\n| Field | Description |\n|---|---|\n| `payment.number` | Payment number |\n| `payment.user_id` | Assigned user |\n| `payment.amount` | Payment amount |\n| `payment.refunded` | Refunded amount |\n| `payment.applied` | Applied amount |\n| `payment.transaction_reference` | Transaction reference |\n| `payment.private_notes` | Private notes |\n| `payment.custom_value1` | Custom field 1 |\n| `payment.custom_value2` | Custom field 2 |\n| `payment.custom_value3` | Custom field 3 |\n| `payment.custom_value4` | Custom field 4 |\n| `payment.client_id` | Client |\n| `payment.invoice_number` | Invoice number |\n| `payment.date` | Payment date |\n| `payment.method` | Payment method |\n\n#### Vendor fields (`files[vendor]`)\n\n| Field | Description |\n|---|---|\n| `vendor.name` | Vendor name |\n| `vendor.phone` | Phone number |\n| `vendor.id_number` | ID number |\n| `vendor.vat_number` | VAT/tax number |\n| `vendor.website` | Website URL |\n| `vendor.first_name` | First name |\n| `vendor.last_name` | Last name |\n| `vendor.email` | Email address |\n| `vendor.currency_id` | Currency |\n| `vendor.public_notes` | Public notes |\n| `vendor.private_notes` | Private notes |\n| `vendor.address1` | Address line 1 |\n| `vendor.address2` | Address line 2 |\n| `vendor.city` | City |\n| `vendor.state` | State/province |\n| `vendor.postal_code` | Postal code |\n| `vendor.country_id` | Country |\n| `vendor.custom_value1` | Custom field 1 |\n| `vendor.custom_value2` | Custom field 2 |\n| `vendor.custom_value3` | Custom field 3 |\n| `vendor.custom_value4` | Custom field 4 |\n| `contact.first_name` | Contact first name |\n| `contact.last_name` | Contact last name |\n| `contact.email` | Contact email |\n| `contact.phone` | Contact phone |\n| `contact.custom_value1` | Contact custom field 1 |\n| `contact.custom_value2` | Contact custom field 2 |\n| `contact.custom_value3` | Contact custom field 3 |\n| `contact.custom_value4` | Contact custom field 4 |\n\n#### Expense fields (`files[expense]`)\n\n| Field | Description |\n|---|---|\n| `expense.vendor` | Vendor name |\n| `expense.client` | Client name |\n| `expense.project` | Project name |\n| `expense.category` | Expense category |\n| `expense.amount` | Expense amount |\n| `expense.currency` | Currency |\n| `expense.date` | Expense date |\n| `expense.payment_type` | Payment type |\n| `expense.payment_date` | Payment date |\n| `expense.transaction_reference` | Transaction reference |\n| `expense.public_notes` | Public notes |\n| `expense.private_notes` | Private notes |\n| `expense.tax_name1` | Tax name (tier 1) |\n| `expense.tax_rate1` | Tax rate (tier 1) |\n| `expense.tax_name2` | Tax name (tier 2) |\n| `expense.tax_rate2` | Tax rate (tier 2) |\n| `expense.tax_name3` | Tax name (tier 3) |\n| `expense.tax_rate3` | Tax rate (tier 3) |\n| `expense.uses_inclusive_taxes` | Whether tax amounts are inclusive |\n| `expense.custom_value1` | Custom field 1 |\n| `expense.custom_value2` | Custom field 2 |\n| `expense.custom_value3` | Custom field 3 |\n| `expense.custom_value4` | Custom field 4 |\n\n#### Quote fields (`files[quote]`)\n\n| Field | Description |\n|---|---|\n| `quote.number` | Quote number |\n| `quote.user_id` | Assigned user |\n| `quote.amount` | Quote amount |\n| `quote.balance` | Outstanding balance |\n| `quote.discount` | Discount value |\n| `quote.po_number` | Purchase order number |\n| `quote.date` | Quote date |\n| `quote.due_date` | Valid until date |\n| `quote.terms` | Quote terms |\n| `quote.status` | Quote status |\n| `quote.public_notes` | Public notes |\n| `quote.is_sent` | Whether the quote has been sent |\n| `quote.private_notes` | Private notes |\n| `quote.uses_inclusive_taxes` | Whether tax amounts are inclusive |\n| `quote.tax_name1` | Tax name (tier 1) |\n| `quote.tax_rate1` | Tax rate (tier 1) |\n| `quote.tax_name2` | Tax name (tier 2) |\n| `quote.tax_rate2` | Tax rate (tier 2) |\n| `quote.tax_name3` | Tax name (tier 3) |\n| `quote.tax_rate3` | Tax rate (tier 3) |\n| `quote.is_amount_discount` | Whether discount is a fixed amount |\n| `quote.footer` | Quote footer |\n| `quote.partial` | Partial/deposit amount |\n| `quote.partial_due_date` | Partial payment due date |\n| `quote.custom_value1` | Custom field 1 |\n| `quote.custom_value2` | Custom field 2 |\n| `quote.custom_value3` | Custom field 3 |\n| `quote.custom_value4` | Custom field 4 |\n| `quote.custom_surcharge1` | Custom surcharge 1 |\n| `quote.custom_surcharge2` | Custom surcharge 2 |\n| `quote.custom_surcharge3` | Custom surcharge 3 |\n| `quote.custom_surcharge4` | Custom surcharge 4 |\n| `quote.exchange_rate` | Currency exchange rate |\n| `client.name` | Client name |\n| `client.email` | Client email |\n| `payment.date` | Payment date |\n| `payment.amount` | Payment amount |\n| `payment.transaction_reference` | Transaction reference |\n| `item.*` | Same line item fields as invoices |\n\n#### Recurring invoice fields (`files[recurring_invoice]`)\n\nSupports all invoice fields above, plus:\n\n| Field | Description |\n|---|---|\n| `invoice.frequency_id` | Recurrence frequency |\n| `invoice.remaining_cycles` | Remaining billing cycles |\n| `invoice.auto_bill` | Auto-bill setting |\n| `invoice.next_send_date` | Next send date (replaces `invoice.date`) |\n\n#### Task fields (`files[task]`)\n\n| Field | Description |\n|---|---|\n| `task.number` | Task number |\n| `task.user_id` | Assigned user |\n| `task.rate` | Hourly rate |\n| `task.description` | Task description |\n| `task.billable` | Whether the task is billable |\n| `task.status` | Task status |\n| `task.start_date` | Start date |\n| `task.end_date` | End date |\n| `task.start_time` | Start time |\n| `task.end_time` | End time |\n| `task.duration` | Duration |\n| `task.custom_value1` | Custom field 1 |\n| `task.custom_value2` | Custom field 2 |\n| `task.custom_value3` | Custom field 3 |\n| `task.custom_value4` | Custom field 4 |\n| `task.notes` | Task notes |\n| `project.name` | Project name |\n| `client.name` | Client name |\n| `client.email` | Client email |\n\n#### Bank transaction fields (`files[bank_transaction]`)\n\n| Field | Description |\n|---|---|\n| `transaction.transaction_id` | Transaction ID |\n| `transaction.amount` | Transaction amount |\n| `transaction.currency` | Currency |\n| `transaction.account_type` | Account type |\n| `transaction.category` | Category |\n| `transaction.category_type` | Category type |\n| `transaction.date` | Transaction date |\n| `transaction.bank_account` | Bank account |\n| `transaction.description` | Description |\n| `transaction.base_type` | Base type |\n| `transaction.payment_type_Credit` | Credit amount |\n| `transaction.payment_type_Debit` | Debit amount |\n| `transaction.participant` | Participant reference |\n| `transaction.participant_name` | Participant name |\n\n---\n\n**Example**\n\n```bash\ncurl -X POST \'https://invoiceninja.com/api/v1/import\' \\\n  -H \'X-API-TOKEN: YOUR_API_TOKEN_HERE\' \\\n  -H \'Content-Type: application/json\' \\\n  -d \'{\n    "hash": "MvKeSwMnhAfgkzdYKgxM5ummxGbLIdNm",\n    "import_type": "csv",\n    "skip_header": true,\n    "column_map": {\n      "invoice": {\n        "mapping": {\n          "0": "client.name",\n          "1": "client.email",\n          "2": "",\n          "3": "invoice.number",\n          "4": "invoice.amount"\n        }\n      }\n    }\n  }\'\n```\n',
      operationId: 'postImport',
      responses: {
        '200': {
          description:
            'The import has been queued. A notification email will be sent upon completion.',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    message: Schema.optionalKey(
                      Schema.String.annotate({
                        jsonSchemaExamples: [
                          "Your import has started, we'll send you an email once it completes.",
                        ],
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        default: DefaultResponse,
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    validator(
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
    describeRoute({
      tags: ['import'],
      summary: 'Import data from the system',
      description: 'Import data from the system',
      operationId: 'getImportJson',
      responses: {
        '200': {
          description: 'success',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        default: DefaultResponse,
      },
    }),
    validator(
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
    describeRoute({
      tags: ['postmark'],
      summary: 'Processing webhooks from Apple for in app purchases',
      description: 'Adds an credit to the system',
      operationId: 'confirmApplePurchase',
      responses: {
        '200': {
          description: 'Returns the saved credit object',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        default: DefaultResponse,
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    validator(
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
    describeRoute({
      tags: ['postmark'],
      summary: 'Processing event webhooks from Apple for in purchase / subscription status update',
      description: 'Adds an credit to the system',
      operationId: 'processAppleWebhook',
      responses: {
        '200': {
          description: 'Returns the saved credit object',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        default: DefaultResponse,
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    validator(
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
    describeRoute({
      tags: ['claim_license'],
      summary: 'Attempts to claim a white label license',
      description: 'Attempts to claim a white label license',
      operationId: 'getClaimLicense',
      responses: {
        '200': {
          description: 'Success!',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        default: DefaultResponse,
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ license_key: Schema.String, product_id: Schema.String }),
      ),
    ),
    validator(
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
    describeRoute({
      tags: ['logout'],
      summary: 'Logs the user out of their current session',
      description: 'Logs the user out of their current session',
      operationId: 'getLogout',
      responses: {
        '200': {
          description: 'Success message',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
                ),
              ),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        default: DefaultResponse,
      },
    }),
    validator(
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
    validator(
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
    describeRoute({
      tags: ['migration'],
      summary: 'Attempts to purge a company record and all its child records',
      description: 'Attempts to purge a company record and all its child records',
      operationId: 'postPurgeCompany',
      responses: {
        '200': {
          description: 'Success',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        default: DefaultResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ company: Schema.String }))),
    validator(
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
    describeRoute({
      tags: ['migration'],
      summary:
        'Attempts to purge a companies child records but save the company record and its settings',
      description:
        'Attempts to purge a companies child records but save the company record and its settings',
      operationId: 'postPurgeCompanySaveSettings',
      responses: {
        '200': {
          description: 'Success',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        default: DefaultResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ company: Schema.String }))),
    validator(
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
    describeRoute({
      tags: ['one_time_token'],
      summary: 'Attempts to create a one time token',
      description: 'Attempts to create a one time token',
      operationId: 'postOneTimeToken',
      responses: {
        '200': {
          description: 'The Company User response',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ hash: Schema.optionalKey(Schema.String) }),
                ),
              ),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        default: DefaultResponse,
      },
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    validator(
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
    describeRoute({
      tags: ['payment_terms'],
      summary: 'Gets a list of payment terms',
      description: 'Lists payment terms',
      operationId: 'getPaymentTerms',
      responses: {
        '200': {
          description: 'A list of payment terms',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    data: Schema.optionalKey(Schema.Array(PaymentTermSchema)),
                    meta: Schema.optionalKey(MetaSchema),
                  }),
                ),
              ),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        default: DefaultResponse,
      },
    }),
    validator(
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
    validator(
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
    describeRoute({
      tags: ['payment_terms'],
      summary: 'Adds a Payment',
      description: 'Adds a Payment Term to the system',
      operationId: 'storePaymentTerm',
      responses: {
        '200': {
          description: 'Returns the saved Payment object',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.optionalKey(PaymentTermSchema) }),
                ),
              ),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        default: DefaultResponse,
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(PaymentTermSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/payment_terms/create',
    describeRoute({
      tags: ['payment_terms'],
      summary: 'Gets a new blank PaymentTerm object',
      description: 'Returns a blank object with default values',
      operationId: 'getPaymentTermsCreate',
      responses: {
        '200': {
          description: 'A blank PaymentTerm object',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.optionalKey(PaymentTermSchema) }),
                ),
              ),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        default: DefaultResponse,
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    validator(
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
    describeRoute({
      tags: ['payment_terms'],
      summary: 'Shows a Payment Term',
      description: 'Displays an Payment Term by id',
      operationId: 'showPaymentTerm',
      responses: {
        '200': {
          description: 'Returns the Payment Term object',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.optionalKey(PaymentTermSchema) }),
                ),
              ),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        default: DefaultResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    validator(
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
    describeRoute({
      tags: ['payment_terms'],
      summary: 'Updates a Payment Term',
      description: 'Handles the updating of an Payment Termby id',
      operationId: 'updatePaymentTerm',
      responses: {
        '200': {
          description: 'Returns the Payment Term object',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.optionalKey(PaymentTermSchema) }),
                ),
              ),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        default: DefaultResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(PaymentTermSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/payment_terms/:id',
    describeRoute({
      tags: ['payment_termss'],
      summary: 'Deletes a Payment Term',
      description: 'Handles the deletion of an PaymentTerm by id',
      operationId: 'deletePaymentTerm',
      responses: {
        '200': {
          description: 'Returns a HTTP status',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.optionalKey(PaymentTermSchema) }),
                ),
              ),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        default: DefaultResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    validator(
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
    describeRoute({
      tags: ['payment_terms'],
      summary: 'Shows an Payment Term for editting',
      description: 'Displays an Payment Term by id',
      operationId: 'editPaymentTerms',
      responses: {
        '200': {
          description: 'Returns the Payment object',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.optionalKey(PaymentTermSchema) }),
                ),
              ),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        default: DefaultResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    validator(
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
    describeRoute({
      tags: ['payment_terms'],
      summary: 'Performs bulk actions on an array of payment terms',
      description: '',
      operationId: 'bulkPaymentTerms',
      responses: {
        '200': {
          description: 'The Payment Terms response',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.optionalKey(Schema.Array(PaymentTermSchema)) }),
                ),
              ),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        default: DefaultResponse,
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['user'] })),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(GenericBulkActionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/ping',
    describeRoute({
      tags: ['ping'],
      summary: 'Attempts to ping the API',
      description: 'Attempts to ping the API',
      operationId: 'getPing',
      responses: {
        '200': {
          description: 'The company and user name',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    company_name: Schema.optionalKey(Schema.String),
                    user_name: Schema.optionalKey(Schema.String),
                  }),
                ),
              ),
            },
          },
        },
        '401': _401Response,
      },
    }),
    validator(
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
    describeRoute({
      tags: ['health_check'],
      summary: 'Attempts to get a health check from the API',
      description: 'Attempts to get a health check from the API',
      operationId: 'getHealthCheck',
      responses: {
        '200': {
          description: 'A key/value map of the system health',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    system_health: Schema.optionalKey(Schema.Boolean),
                    extensions: Schema.optionalKey(Schema.Array(Schema.Unknown)),
                    php_version: Schema.optionalKey(
                      Schema.Struct({
                        minimum_php_version: Schema.optionalKey(Schema.String),
                        current_php_version: Schema.optionalKey(Schema.String),
                        current_php_cli_version: Schema.optionalKey(Schema.String),
                        is_okay: Schema.optionalKey(Schema.Boolean),
                        memory_limit: Schema.optionalKey(Schema.String),
                      }),
                    ),
                    env_writable: Schema.optionalKey(Schema.Boolean),
                    simple_db_check: Schema.optionalKey(Schema.Boolean),
                    cache_enabled: Schema.optionalKey(Schema.Boolean),
                    phantom_enabled: Schema.optionalKey(Schema.Boolean),
                    exec: Schema.optionalKey(Schema.Boolean),
                    open_basedir: Schema.optionalKey(Schema.Boolean),
                    mail_mailer: Schema.optionalKey(Schema.String),
                    flutter_renderer: Schema.optionalKey(Schema.String),
                    pdf_engine: Schema.optionalKey(Schema.String),
                    queue: Schema.optionalKey(Schema.String),
                    queue_data: Schema.optionalKey(
                      Schema.Struct({
                        failed: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                        pending: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                        last_error: Schema.optionalKey(Schema.String),
                      }),
                    ),
                    jobs_pending: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    trailing_slash: Schema.optionalKey(Schema.Boolean),
                    file_permissions: Schema.optionalKey(Schema.String),
                    exchange_rate_api_not_configured: Schema.optionalKey(Schema.Boolean),
                    api_version: Schema.optionalKey(Schema.String),
                    is_docker: Schema.optionalKey(Schema.Boolean),
                    pending_migrations: Schema.optionalKey(Schema.Boolean),
                  }),
                ),
              ),
            },
          },
        },
        '401': _401Response,
      },
    }),
    validator(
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
    describeRoute({
      tags: ['ping'],
      summary: 'Returns the last error',
      description: 'Returns the last error from the API',
      operationId: 'getLastError',
      responses: {
        '200': {
          description: 'Last error response',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ last_error: Schema.optionalKey(Schema.String) }),
                ),
              ),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        default: DefaultResponse,
      },
    }),
    validator(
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
    describeRoute({
      tags: ['postmark'],
      summary: 'Processing webhooks from PostMark',
      description: 'Adds an credit to the system',
      operationId: 'postmarkWebhook',
      responses: {
        '200': {
          description: 'Returns the saved credit object',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(CreditSchema)) },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        default: DefaultResponse,
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    validator(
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
    describeRoute({
      tags: ['preview'],
      summary: 'Returns a pdf preview',
      description: 'Returns a pdf preview.',
      operationId: 'getPreview',
      responses: {
        '200': {
          description: 'The pdf response',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/pdf': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.instanceOf(File))),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        default: DefaultResponse,
      },
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    validator(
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
    describeRoute({
      tags: ['preview'],
      summary: 'Returns a pdf preview for purchase order',
      description: 'Returns a pdf preview for purchase order.',
      operationId: 'getPreviewPurchaseOrder',
      responses: {
        '200': {
          description: 'The pdf response',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/pdf': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.instanceOf(File))),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        default: DefaultResponse,
      },
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    validator(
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
    describeRoute({
      tags: ['recurring_expenses'],
      summary: 'Gets a list of recurring_expenses',
      description:
        'Lists recurring_expenses, search and filters allow fine grained lists to be generated.\n\n    Query parameters can be added to performed more fine grained filtering of the recurring_expenses, these are handled by the RecurringExpenseFilters class which defines the methods available',
      operationId: 'getRecurringExpenses',
      responses: {
        '200': {
          description: 'A list of recurring_expenses',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    data: Schema.optionalKey(Schema.Array(RecurringExpenseSchema)),
                    meta: Schema.optionalKey(MetaSchema),
                  }),
                ),
              ),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        default: DefaultResponse,
      },
    }),
    validator(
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
    validator(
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
    describeRoute({
      tags: ['recurring_expenses'],
      summary: 'Adds a recurring expense',
      description: 'Adds a recurring expense to a company',
      operationId: 'storeRecurringExpense',
      responses: {
        '200': {
          description: 'Returns the saved recurring expense object',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.optionalKey(RecurringExpenseSchema) }),
                ),
              ),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        default: DefaultResponse,
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(RecurringExpenseRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/recurring_expenses/:id',
    describeRoute({
      tags: ['recurring_expenses'],
      summary: 'Shows a recurring expense',
      description: 'Displays a recurring expense by id',
      operationId: 'showRecurringExpense',
      responses: {
        '200': {
          description: 'Returns the recurring_expense object',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.optionalKey(RecurringExpenseSchema) }),
                ),
              ),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        default: DefaultResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    validator(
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
    describeRoute({
      tags: ['recurring_expenses'],
      summary: 'Updates a recurring expense',
      description: 'Handles the updating of a recurring expense by id',
      operationId: 'updateRecurringExpense',
      responses: {
        '200': {
          description: 'Returns the recurring expense object',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.optionalKey(RecurringExpenseSchema) }),
                ),
              ),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        default: DefaultResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(RecurringExpenseRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/recurring_expenses/:id',
    describeRoute({
      tags: ['recurring_expenses'],
      summary: 'Deletes a recurring expense',
      description: 'Handles the deletion of a recurring expense by id',
      operationId: 'deleteRecurringExpense',
      responses: {
        '200': {
          description: 'Returns a HTTP status',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.optionalKey(RecurringExpenseSchema) }),
                ),
              ),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        default: DefaultResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    validator(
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
    describeRoute({
      tags: ['recurring_expenses'],
      summary: 'Shows a recurring expense for editting',
      description: 'Displays a recurring expense by id',
      operationId: 'editRecurringExpense',
      responses: {
        '200': {
          description: 'Returns the recurring expense object',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.optionalKey(RecurringExpenseSchema) }),
                ),
              ),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        default: DefaultResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    validator(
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
    describeRoute({
      tags: ['recurring_expenses'],
      summary: 'Gets a new blank recurring expense object',
      description: 'Returns a blank object with default values',
      operationId: 'getRecurringExpensesCreate',
      responses: {
        '200': {
          description: 'A blank recurring expense object',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.optionalKey(RecurringExpenseSchema) }),
                ),
              ),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        default: DefaultResponse,
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    validator(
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
    describeRoute({
      tags: ['recurring_expenses'],
      summary: 'Performs bulk actions on an array of recurring_expenses',
      description: '',
      operationId: 'bulkRecurringExpenses',
      responses: {
        '200': {
          description: 'The RecurringExpense User response',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.optionalKey(Schema.Array(RecurringExpenseSchema)) }),
                ),
              ),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        default: DefaultResponse,
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['user'] })),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(GenericBulkActionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/recurring_expenses/:id/upload',
    describeRoute({
      tags: ['recurring_expense'],
      summary: 'Uploads a document to a recurring_expense',
      description: 'Handles the uploading of a document to a recurring_expense',
      operationId: 'uploadRecurringExpense',
      responses: {
        '200': {
          description: 'Returns the RecurringExpense object',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.optionalKey(RecurringExpenseSchema) }),
                ),
              ),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        default: DefaultResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    validator(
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
    describeRoute({
      tags: ['recurring_quotes'],
      summary: 'Gets a list of recurring_quotes',
      description:
        'Lists recurring_quotes, search and filters allow fine grained lists to be generated.\n\n        Query parameters can be added to performed more fine grained filtering of the recurring_quotes, these are handled by the RecurringQuoteFilters class which defines the methods available',
      operationId: 'getRecurringQuotes',
      responses: {
        '200': {
          description: 'A list of recurring_quotes',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    data: Schema.optionalKey(Schema.Array(RecurringQuoteSchema)),
                    meta: Schema.optionalKey(MetaSchema),
                  }),
                ),
              ),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        default: DefaultResponse,
      },
    }),
    validator(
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
    validator(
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
    describeRoute({
      tags: ['recurring_quotes'],
      summary: 'Adds a RecurringQuote',
      description: 'Adds an RecurringQuote to the system',
      operationId: 'storeRecurringQuote',
      responses: {
        '200': {
          description: 'Returns the saved RecurringQuote object',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.optionalKey(RecurringQuoteSchema) }),
                ),
              ),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        default: DefaultResponse,
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(RecurringQuoteSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/recurring_quotes/create',
    describeRoute({
      tags: ['recurring_quotes'],
      summary: 'Gets a new blank RecurringQuote object',
      description: 'Returns a blank object with default values',
      operationId: 'getRecurringQuotesCreate',
      responses: {
        '200': {
          description: 'A blank RecurringQuote object',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.optionalKey(RecurringQuoteSchema) }),
                ),
              ),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        default: DefaultResponse,
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    validator(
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
    describeRoute({
      tags: ['recurring_quotes'],
      summary: 'Shows an RecurringQuote',
      description: 'Displays an RecurringQuote by id',
      operationId: 'showRecurringQuote',
      responses: {
        '200': {
          description: 'Returns the RecurringQuote object',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.optionalKey(RecurringQuoteSchema) }),
                ),
              ),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        default: DefaultResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    validator(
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
    describeRoute({
      tags: ['recurring_quotes'],
      summary: 'Updates an RecurringQuote',
      description: 'Handles the updating of an RecurringQuote by id',
      operationId: 'updateRecurringQuote',
      responses: {
        '200': {
          description: 'Returns the RecurringQuote object',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.optionalKey(RecurringQuoteSchema) }),
                ),
              ),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        default: DefaultResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(RecurringQuoteSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/recurring_quotes/:id',
    describeRoute({
      tags: ['recurring_quotes'],
      summary: 'Deletes a RecurringQuote',
      description: 'Handles the deletion of an RecurringQuote by id',
      operationId: 'deleteRecurringQuote',
      responses: {
        '200': {
          description: 'Returns a HTTP status',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.optionalKey(RecurringQuoteSchema) }),
                ),
              ),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        default: DefaultResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    validator(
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
    describeRoute({
      tags: ['recurring_quotes'],
      summary: 'Shows an RecurringQuote for editting',
      description: 'Displays an RecurringQuote by id',
      operationId: 'editRecurringQuote',
      responses: {
        '200': {
          description: 'Returns the RecurringQuote object',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.optionalKey(RecurringQuoteSchema) }),
                ),
              ),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        default: DefaultResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    validator(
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
    describeRoute({
      tags: ['Recurring Quotes'],
      summary: 'Add recurring quote document',
      description:
        'Uploads one or more documents and attaches them to the recurring quote, then returns the recurring quote',
      operationId: 'uploadRecurringQuote',
      responses: {
        '200': {
          description: 'Returns the RecurringQuote object',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.optionalKey(RecurringQuoteSchema) }),
                ),
              ),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        '429': _429Response,
        '5XX': { description: 'Server error' },
        default: DefaultResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    validator(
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
    describeRoute({
      tags: ['recurring_quotes'],
      summary: 'Performs bulk actions on an array of recurring_quotes',
      description: '',
      operationId: 'bulkRecurringQuotes',
      responses: {
        '200': {
          description: 'The RecurringQuote response',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.optionalKey(Schema.Array(RecurringQuoteSchema)) }),
                ),
              ),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        default: DefaultResponse,
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['user'] })),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(GenericBulkActionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/reports/contacts',
    describeRoute({
      tags: ['reports'],
      summary: 'Contact reports',
      description: 'Export contact reports',
      operationId: 'getContactReport',
      responses: {
        '200': {
          description: 'success',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
                ),
              ),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        default: DefaultResponse,
      },
    }),
    validator(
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
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(GenericReportSchemaSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/reports/clients',
    describeRoute({
      tags: ['reports'],
      summary: 'Client reports',
      description: 'Export client reports',
      operationId: 'getClientReport',
      responses: {
        '200': {
          description: 'success',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
                ),
              ),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        default: DefaultResponse,
      },
    }),
    validator(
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
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(GenericReportSchemaSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/reports/credits',
    describeRoute({
      tags: ['reports'],
      summary: 'Credit reports',
      description: 'Export credit reports',
      operationId: 'getCreditReport',
      responses: {
        '200': {
          description: 'success',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
                ),
              ),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        default: DefaultResponse,
      },
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(GenericReportSchemaSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/reports/documents',
    describeRoute({
      tags: ['reports'],
      summary: 'Document reports',
      description: 'Export document reports',
      operationId: 'getDocumentReport',
      responses: {
        '200': {
          description: 'success',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
                ),
              ),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        default: DefaultResponse,
      },
    }),
    validator(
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
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(GenericReportSchemaSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/reports/expenses',
    describeRoute({
      tags: ['reports'],
      summary: 'Expense reports',
      description: 'Export expense reports',
      operationId: 'getExpenseReport',
      responses: {
        '200': {
          description: 'success',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
                ),
              ),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        default: DefaultResponse,
      },
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(GenericReportSchemaSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/reports/invoice_items',
    describeRoute({
      tags: ['reports'],
      summary: 'Invoice item reports',
      description: 'Export invoice item reports',
      operationId: 'getInvoiceItemReport',
      responses: {
        '200': {
          description: 'success',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
                ),
              ),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        default: DefaultResponse,
      },
    }),
    validator(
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
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(GenericReportSchemaSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/reports/invoices',
    describeRoute({
      tags: ['reports'],
      summary: 'Invoice reports',
      description: 'Export invoice reports',
      operationId: 'getInvoiceReport',
      responses: {
        '200': {
          description: 'success',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
                ),
              ),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        default: DefaultResponse,
      },
    }),
    validator(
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
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(GenericReportSchemaSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/reports/payments',
    describeRoute({
      tags: ['reports'],
      summary: 'Payment reports',
      description: 'Export payment reports',
      operationId: 'getPaymentReport',
      responses: {
        '200': {
          description: 'success',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
                ),
              ),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        default: DefaultResponse,
      },
    }),
    validator(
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
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(GenericReportSchemaSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/reports/products',
    describeRoute({
      tags: ['reports'],
      summary: 'Product reports',
      description: 'Export product reports',
      operationId: 'getProductReport',
      responses: {
        '200': {
          description: 'success',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
                ),
              ),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        default: DefaultResponse,
      },
    }),
    validator(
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
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(GenericReportSchemaSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/reports/product_sales',
    describeRoute({
      tags: ['reports'],
      summary: 'Product Salesreports',
      description: 'Export product sales reports',
      operationId: 'getProductSalesReport',
      responses: {
        '200': {
          description: 'success',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
                ),
              ),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        default: DefaultResponse,
      },
    }),
    validator(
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
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(GenericReportSchemaSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/reports/profitloss',
    describeRoute({
      tags: ['reports'],
      summary: 'Profit loss reports',
      description: 'Profit loss report',
      operationId: 'getProfitLossReport',
      responses: {
        '200': {
          description: 'success',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
                ),
              ),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        default: DefaultResponse,
      },
    }),
    validator(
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
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(GenericReportSchemaSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/reports/quote_items',
    describeRoute({
      tags: ['reports'],
      summary: 'Quote item reports',
      description: 'Export Quote item reports',
      operationId: 'getQuoteItemReport',
      responses: {
        '200': {
          description: 'success',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
                ),
              ),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        default: DefaultResponse,
      },
    }),
    validator(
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
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(GenericReportSchemaSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/reports/quotes',
    describeRoute({
      tags: ['reports'],
      summary: 'Quote reports',
      description: 'Export quote reports',
      operationId: 'getQuoteReport',
      responses: {
        '200': {
          description: 'success',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
                ),
              ),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        default: DefaultResponse,
      },
    }),
    validator(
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
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(GenericReportSchemaSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/reports/recurring_invoices',
    describeRoute({
      tags: ['reports'],
      summary: 'Recurring Invoice reports',
      description: 'Export recurring invoice reports',
      operationId: 'getRecurringInvoiceReport',
      responses: {
        '200': {
          description: 'success',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
                ),
              ),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        default: DefaultResponse,
      },
    }),
    validator(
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
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(GenericReportSchemaSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/reports/tasks',
    describeRoute({
      tags: ['reports'],
      summary: 'Task reports',
      description: 'Export task reports',
      operationId: 'getTaskReport',
      responses: {
        '200': {
          description: 'success',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
                ),
              ),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        default: DefaultResponse,
      },
    }),
    validator(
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
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(GenericReportSchemaSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/reports/activities',
    describeRoute({
      tags: ['reports'],
      summary: 'Activity reports',
      description: 'Export activity reports',
      operationId: 'getActivityReport',
      responses: {
        '200': {
          description: 'success',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
                ),
              ),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        default: DefaultResponse,
      },
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(GenericReportSchemaSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/reports/client_contacts',
    describeRoute({
      tags: ['reports'],
      summary: 'Client contact reports',
      description: 'Export client contact reports',
      operationId: 'getClientContactReport',
      responses: {
        '200': {
          description: 'success',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
                ),
              ),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        default: DefaultResponse,
      },
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(GenericReportSchemaSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/reports/ar_detail_report',
    describeRoute({
      tags: ['reports'],
      summary: 'AR detail report',
      description: 'Export AR detail report',
      operationId: 'getARDetailReport',
      responses: {
        '200': {
          description: 'success',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
                ),
              ),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        default: DefaultResponse,
      },
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(GenericReportSchemaSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/reports/ar_summary_report',
    describeRoute({
      tags: ['reports'],
      summary: 'AR summary report',
      description: 'Export AR summary report',
      operationId: 'getARSummaryReport',
      responses: {
        '200': {
          description: 'success',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
                ),
              ),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        default: DefaultResponse,
      },
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(GenericReportSchemaSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/reports/client_balance_report',
    describeRoute({
      tags: ['reports'],
      summary: 'Client balance report',
      description: 'Export client balance report',
      operationId: 'getClientBalanceReport',
      responses: {
        '200': {
          description: 'success',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
                ),
              ),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        default: DefaultResponse,
      },
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(GenericReportSchemaSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/reports/client_sales_report',
    describeRoute({
      tags: ['reports'],
      summary: 'Client sales report',
      description: 'Export client sales report',
      operationId: 'getClientSalesReport',
      responses: {
        '200': {
          description: 'success',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
                ),
              ),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        default: DefaultResponse,
      },
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(GenericReportSchemaSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/reports/tax_summary_report',
    describeRoute({
      tags: ['reports'],
      summary: 'Tax summary report',
      description: 'Export tax summary report',
      operationId: 'getTaxSummaryReport',
      responses: {
        '200': {
          description: 'success',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
                ),
              ),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        default: DefaultResponse,
      },
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(GenericReportSchemaSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/reports/tax_period_report',
    describeRoute({
      tags: ['reports'],
      summary: 'Tax period report',
      description: 'Export tax period report',
      operationId: 'getTaxPeriodReport',
      responses: {
        '200': {
          description: 'success',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
                ),
              ),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        default: DefaultResponse,
      },
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(GenericReportSchemaSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/reports/user_sales_report',
    describeRoute({
      tags: ['reports'],
      summary: 'User sales report',
      description: 'Export user sales report',
      operationId: 'getUserSalesReport',
      responses: {
        '200': {
          description: 'success',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
                ),
              ),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        default: DefaultResponse,
      },
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(GenericReportSchemaSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/reports/projects',
    describeRoute({
      tags: ['reports'],
      summary: 'Project reports',
      description: 'Export project reports',
      operationId: 'getProjectReport',
      responses: {
        '200': {
          description: 'success',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
                ),
              ),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        default: DefaultResponse,
      },
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(GenericReportSchemaSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/reports/preview/:hash',
    describeRoute({
      tags: ['reports'],
      summary: 'Report preview',
      description: 'Preview a report by hash',
      operationId: 'getReportPreview',
      responses: {
        '200': {
          description: 'success',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        default: DefaultResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ hash: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(Schema.Struct({}))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/exports/preview/:hash',
    describeRoute({
      tags: ['reports'],
      summary: 'Export preview',
      description: 'Preview an export by hash',
      operationId: 'getExportPreview',
      responses: {
        '200': {
          description: 'success',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        default: DefaultResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ hash: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(Schema.Struct({}))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/self-update',
    describeRoute({
      tags: ['update'],
      summary: 'Performs a system update',
      description: 'Performs a system update',
      operationId: 'selfUpdate',
      responses: {
        '200': { description: 'Success/failure response' },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        default: DefaultResponse,
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    validator(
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
    describeRoute({
      tags: ['update'],
      summary: 'Check for available update',
      description: 'Checks for an available system update',
      operationId: 'selfUpdateCheckVersion',
      responses: {
        '200': {
          description: 'Version check response',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
        },
        '401': _401Response,
        '403': _403Response,
        default: DefaultResponse,
      },
    }),
    validator(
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
    describeRoute({
      tags: ['statics'],
      summary: 'Gets a list of statics',
      description: 'Lists all statics',
      operationId: 'getStatics',
      responses: {
        '200': {
          description: 'A list of static data',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    industries: Schema.optionalKey(Schema.Array(TagAssignmentSchema)),
                    countries: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          id: Schema.optionalKey(Schema.String),
                          capital: Schema.optionalKey(Schema.NullOr(Schema.String)),
                          citizenship: Schema.optionalKey(Schema.String),
                          country_code: Schema.optionalKey(Schema.String),
                          currency: Schema.optionalKey(Schema.NullOr(Schema.String)),
                          currency_code: Schema.optionalKey(Schema.NullOr(Schema.String)),
                          currency_sub_unit: Schema.optionalKey(Schema.NullOr(Schema.String)),
                          full_name: Schema.optionalKey(Schema.NullOr(Schema.String)),
                          iso_3166_2: Schema.optionalKey(Schema.String),
                          iso_3166_3: Schema.optionalKey(Schema.String),
                          name: Schema.optionalKey(Schema.String),
                          region_code: Schema.optionalKey(Schema.String),
                          sub_region_code: Schema.optionalKey(Schema.String),
                          eea: Schema.optionalKey(Schema.Boolean),
                          swap_postal_code: Schema.optionalKey(Schema.Boolean),
                          swap_currency_symbol: Schema.optionalKey(Schema.Boolean),
                          thousand_separator: Schema.optionalKey(Schema.String),
                          decimal_separator: Schema.optionalKey(Schema.String),
                        }),
                      ),
                    ),
                    payment_types: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          id: Schema.optionalKey(Schema.String),
                          name: Schema.optionalKey(Schema.String),
                          gateway_type_id: Schema.optionalKey(
                            Schema.NullOr(Schema.Number.check(Schema.isInt())),
                          ),
                        }),
                      ),
                    ),
                    languages: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          id: Schema.optionalKey(Schema.String),
                          name: Schema.optionalKey(Schema.String),
                          locale: Schema.optionalKey(Schema.String),
                        }),
                      ),
                    ),
                    currencies: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          id: Schema.optionalKey(Schema.String),
                          name: Schema.optionalKey(Schema.String),
                          symbol: Schema.optionalKey(Schema.String),
                          precision: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                          thousand_separator: Schema.optionalKey(Schema.String),
                          decimal_separator: Schema.optionalKey(Schema.String),
                          code: Schema.optionalKey(Schema.String),
                          swap_currency_symbol: Schema.optionalKey(Schema.Boolean),
                          exchange_rate: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                        }),
                      ),
                    ),
                    sizes: Schema.optionalKey(Schema.Array(TagAssignmentSchema)),
                    datetime_formats: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          id: Schema.optionalKey(Schema.String),
                          format: Schema.optionalKey(Schema.String),
                          format_moment: Schema.optionalKey(Schema.String),
                          format_dart: Schema.optionalKey(Schema.String),
                        }),
                      ),
                    ),
                    gateways: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          id: Schema.optionalKey(Schema.String),
                          name: Schema.optionalKey(Schema.String),
                          key: Schema.optionalKey(Schema.String),
                          provider: Schema.optionalKey(Schema.String),
                          visible: Schema.optionalKey(Schema.Boolean),
                          sort_order: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                          site_url: Schema.optionalKey(Schema.NullOr(Schema.String)),
                          is_offsite: Schema.optionalKey(Schema.Boolean),
                          is_secure: Schema.optionalKey(Schema.Boolean),
                          fields: Schema.optionalKey(Schema.String),
                          default_gateway_type_id: Schema.optionalKey(Schema.String),
                          created_at: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                          updated_at: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                          options: Schema.optionalKey(Schema.Unknown),
                        }),
                      ),
                    ),
                    timezones: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          id: Schema.optionalKey(Schema.String),
                          name: Schema.optionalKey(Schema.String),
                          location: Schema.optionalKey(Schema.String),
                          utc_offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                        }),
                      ),
                    ),
                    date_formats: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          id: Schema.optionalKey(Schema.String),
                          format: Schema.optionalKey(Schema.String),
                          format_moment: Schema.optionalKey(Schema.String),
                          format_dart: Schema.optionalKey(Schema.String),
                        }),
                      ),
                    ),
                    templates: Schema.optionalKey(
                      Schema.Struct({
                        invoice: Schema.optionalKey(
                          Schema.Struct({
                            subject: Schema.optionalKey(Schema.String),
                            body: Schema.optionalKey(Schema.String),
                          }),
                        ),
                        quote: Schema.optionalKey(
                          Schema.Struct({
                            subject: Schema.optionalKey(Schema.String),
                            body: Schema.optionalKey(Schema.String),
                          }),
                        ),
                        payment: Schema.optionalKey(
                          Schema.Struct({
                            subject: Schema.optionalKey(Schema.String),
                            body: Schema.optionalKey(Schema.String),
                          }),
                        ),
                        payment_failed: Schema.optionalKey(
                          Schema.Struct({
                            subject: Schema.optionalKey(Schema.String),
                            body: Schema.optionalKey(Schema.String),
                          }),
                        ),
                        quote_reminder1: Schema.optionalKey(
                          Schema.Struct({
                            subject: Schema.optionalKey(Schema.String),
                            body: Schema.optionalKey(Schema.String),
                          }),
                        ),
                        reminder1: Schema.optionalKey(
                          Schema.Struct({
                            subject: Schema.optionalKey(Schema.String),
                            body: Schema.optionalKey(Schema.String),
                          }),
                        ),
                        reminder2: Schema.optionalKey(
                          Schema.Struct({
                            subject: Schema.optionalKey(Schema.String),
                            body: Schema.optionalKey(Schema.String),
                          }),
                        ),
                        reminder3: Schema.optionalKey(
                          Schema.Struct({
                            subject: Schema.optionalKey(Schema.String),
                            body: Schema.optionalKey(Schema.String),
                          }),
                        ),
                        reminder_endless: Schema.optionalKey(
                          Schema.Struct({
                            subject: Schema.optionalKey(Schema.String),
                            body: Schema.optionalKey(Schema.String),
                          }),
                        ),
                        statement: Schema.optionalKey(
                          Schema.Struct({
                            subject: Schema.optionalKey(Schema.String),
                            body: Schema.optionalKey(Schema.String),
                          }),
                        ),
                        purchase_order: Schema.optionalKey(
                          Schema.Struct({
                            subject: Schema.optionalKey(Schema.String),
                            body: Schema.optionalKey(Schema.String),
                          }),
                        ),
                        partial_payment: Schema.optionalKey(
                          Schema.Struct({
                            subject: Schema.optionalKey(Schema.String),
                            body: Schema.optionalKey(Schema.String),
                          }),
                        ),
                      }),
                    ),
                    bulk_updates: Schema.optionalKey(
                      Schema.Struct({
                        client: Schema.optionalKey(Schema.Array(Schema.String)),
                        expense: Schema.optionalKey(Schema.Array(Schema.String)),
                        recurring_invoice: Schema.optionalKey(Schema.Array(Schema.String)),
                        task: Schema.optionalKey(Schema.Array(Schema.String)),
                      }),
                    ),
                    license_key: Schema.optionalKey(
                      Schema.Union([Schema.String, Schema.Literal(false)]).annotate({
                        description:
                          'Self-hosted only: the configured license key, or false when none is set',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        default: DefaultResponse,
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    validator(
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
    describeRoute({
      tags: ['subscriptions'],
      summary: 'Gets a list of subscriptions',
      description: 'Lists subscriptions.',
      operationId: 'getSubscriptions',
      responses: {
        '200': {
          description: 'A list of subscriptions',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    data: Schema.optionalKey(Schema.Array(SubscriptionSchema)),
                    meta: Schema.optionalKey(MetaSchema),
                  }),
                ),
              ),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        default: DefaultResponse,
      },
    }),
    validator(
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
    validator(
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
    describeRoute({
      tags: ['subscriptions'],
      summary: 'Adds a subscriptions',
      description: 'Adds an subscriptions to the system',
      operationId: 'storeSubscription',
      responses: {
        '200': {
          description: 'Returns the saved subscriptions object',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.optionalKey(SubscriptionSchema) }),
                ),
              ),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        default: DefaultResponse,
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(SubscriptionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/subscriptions/create',
    describeRoute({
      tags: ['subscriptions'],
      summary: 'Gets a new blank subscriptions object',
      description: 'Returns a blank object with default values',
      operationId: 'getSubscriptionsCreate',
      responses: {
        '200': {
          description: 'A blank subscriptions object',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.optionalKey(SubscriptionSchema) }),
                ),
              ),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        default: DefaultResponse,
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    validator(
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
    describeRoute({
      tags: ['subscriptions'],
      summary: 'Shows an subscriptions',
      description: 'Displays an subscriptions by id',
      operationId: 'showSubscription',
      responses: {
        '200': {
          description: 'Returns the Subscription object',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.optionalKey(SubscriptionSchema) }),
                ),
              ),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        default: DefaultResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    validator(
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
    describeRoute({
      tags: ['subscriptions'],
      summary: 'Updates an subscriptions',
      description: 'Handles the updating of an subscriptions by id',
      operationId: 'updateSubscription',
      responses: {
        '200': {
          description: 'Returns the subscriptions object',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.optionalKey(SubscriptionSchema) }),
                ),
              ),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        default: DefaultResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(SubscriptionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/subscriptions/:id',
    describeRoute({
      tags: ['subscriptions'],
      summary: 'Deletes a subscriptions',
      description: 'Handles the deletion of an subscriptions by id',
      operationId: 'deleteSubscription',
      responses: {
        '200': {
          description: 'Returns a HTTP status',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.optionalKey(SubscriptionSchema) }),
                ),
              ),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        default: DefaultResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    validator(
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
    describeRoute({
      tags: ['subscriptions'],
      summary: 'Shows an subscriptions for editting',
      description: 'Displays an subscriptions by id',
      operationId: 'editSubscription',
      responses: {
        '200': {
          description: 'Returns the invoice object',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.optionalKey(SubscriptionSchema) }),
                ),
              ),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        default: DefaultResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    validator(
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
    describeRoute({
      tags: ['subscriptions'],
      summary: 'Performs bulk actions on an array of subscriptions',
      description: '',
      operationId: 'bulkSubscriptions',
      responses: {
        '200': {
          description: 'The Subscription response',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.optionalKey(Schema.Array(SubscriptionSchema)) }),
                ),
              ),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        default: DefaultResponse,
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['user'] })),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(GenericBulkActionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/scheduler',
    describeRoute({
      tags: ['scheduler'],
      summary: 'Get scheduler status',
      description: 'Returns the task scheduler status and job list',
      operationId: 'getScheduler',
      responses: {
        '200': {
          description: 'Scheduler status response',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
        },
        '401': _401Response,
        '403': _403Response,
        default: DefaultResponse,
      },
    }),
    validator(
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
    describeRoute({
      tags: ['support'],
      summary: 'Sends a support message to Invoice Ninja team',
      description: 'Allows a user to send a support message to the Invoice Ninja Team',
      operationId: 'supportMessage',
      responses: {
        '200': {
          description: 'Success',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Array(
                    Schema.String.annotate({
                      description: 'Server response',
                      jsonSchemaExamples: ['success'],
                    }),
                  ),
                ),
              ),
            },
          },
        },
        '400': _400Response,
        '401': _401Response,
        default: DefaultResponse,
      },
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    validator(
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
    describeRoute({
      tags: ['system_logs'],
      summary: 'Gets a list of system logs',
      description:
        'Lists system logs, search and filters allow fine grained lists to be generated.\n     *\n     *      Query parameters can be added to performed more fine grained filtering of the system logs, these are handled by the SystemLogFilters class which defines the methods available',
      operationId: 'getSystemLogs',
      responses: {
        '200': {
          description: 'A list of system logs',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    data: Schema.optionalKey(Schema.Array(SystemLogSchema)),
                    meta: Schema.optionalKey(MetaSchema),
                  }),
                ),
              ),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        default: DefaultResponse,
      },
    }),
    validator(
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
    validator(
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
    describeRoute({
      tags: ['system_logs'],
      summary: 'Shows a system_logs',
      description: 'Displays a system_logs by id',
      operationId: 'showSystemLogs',
      responses: {
        '200': {
          description: 'Returns the system_logs object',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(SystemLogSchema)) },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        default: DefaultResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    validator(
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
    describeRoute({
      tags: ['task_schedulers'],
      summary: 'Task Scheduler Index',
      description: 'Get all schedulers with associated jobs',
      operationId: 'getTaskSchedulers',
      responses: {
        '200': {
          description: 'success',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.optionalKey(Schema.Array(TaskSchedulerSchema)) }),
                ),
              ),
            },
          },
        },
        '401': _401Response,
        default: DefaultResponse,
      },
    }),
    validator(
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
    describeRoute({
      tags: ['task_schedulers'],
      summary: 'Create task scheduler with job ',
      description:
        'Create task scheduler with a job (action(job) request should be sent via request also. Example: We want client report to be job which will be run\n     * multiple times, we should send the same parameters in the request as we would send if we wanted to get report, see example',
      operationId: 'createTaskScheduler',
      responses: {
        '200': {
          description: 'success',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.optionalKey(TaskSchedulerSchema) }),
                ),
              ),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        default: DefaultResponse,
      },
    }),
    validator(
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
    validator('json', Schema.toStandardSchemaV1(TaskSchedulerSchemaSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/task_schedulers/create',
    describeRoute({
      tags: ['task_schedulers'],
      summary: 'Gets a new blank scheduler object',
      description: 'Returns a blank object with default values',
      operationId: 'getTaskScheduler',
      responses: {
        '200': {
          description: 'A blank scheduler object',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.optionalKey(TaskSchedulerSchema) }),
                ),
              ),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        default: DefaultResponse,
      },
    }),
    validator(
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
    validator(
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
    describeRoute({
      tags: ['task_schedulers'],
      summary: 'Show given scheduler',
      description: 'Get scheduler with associated job',
      operationId: 'showTaskScheduler',
      responses: {
        '200': {
          description: 'success',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.optionalKey(TaskSchedulerSchema) }),
                ),
              ),
            },
          },
        },
        '401': _401Response,
        default: DefaultResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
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
    describeRoute({
      tags: ['task_schedulers'],
      summary: 'Update task scheduler ',
      description: 'Update task scheduler',
      operationId: 'updateTaskScheduler',
      responses: {
        '200': {
          description: 'success',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.optionalKey(TaskSchedulerSchema) }),
                ),
              ),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        default: DefaultResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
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
    validator('json', Schema.toStandardSchemaV1(TaskSchedulerSchemaSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/task_schedulers/:id',
    describeRoute({
      tags: ['task_schedulers'],
      summary: 'Destroy Task Scheduler',
      description: 'Destroy task scheduler and its associated job',
      operationId: 'destroyTaskScheduler',
      responses: {
        '200': {
          description: 'success',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.optionalKey(TaskSchedulerSchema) }),
                ),
              ),
            },
          },
        },
        '401': _401Response,
        default: DefaultResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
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
    describeRoute({
      tags: ['task_schedulers'],
      summary: 'Shows a task scheduler for editing',
      description: 'Get scheduler with associated job',
      operationId: 'editTaskScheduler',
      responses: {
        '200': {
          description: 'success',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.optionalKey(TaskSchedulerSchema) }),
                ),
              ),
            },
          },
        },
        '401': _401Response,
        default: DefaultResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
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
    describeRoute({
      tags: ['task_schedulers'],
      summary: 'Performs bulk actions on an array of task_schedulers',
      description: '',
      operationId: 'bulkTaskSchedulerActions',
      responses: {
        '200': {
          description: 'The TaskSchedule response',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.optionalKey(Schema.Array(TaskSchedulerSchema)) }),
                ),
              ),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        default: DefaultResponse,
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['user'] })),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(GenericBulkActionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/task_statuses',
    describeRoute({
      tags: ['task_status'],
      summary: 'Gets a list of task statuses',
      description: 'Lists task statuses',
      operationId: 'getTaskStatuses',
      responses: {
        '200': {
          description: 'A list of task statuses',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    data: Schema.optionalKey(Schema.Array(TaskStatusSchema)),
                    meta: Schema.optionalKey(MetaSchema),
                  }),
                ),
              ),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        default: DefaultResponse,
      },
    }),
    validator(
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
    validator(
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
    describeRoute({
      tags: ['task_status'],
      summary: 'Adds a TaskStatus',
      description: 'Adds a TaskStatusto the system',
      operationId: 'storeTaskStatus',
      responses: {
        '200': {
          description: 'Returns the saved TaskStatus object',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.optionalKey(TaskStatusSchema) }),
                ),
              ),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        default: DefaultResponse,
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(TaskStatusSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/task_statuses/create',
    describeRoute({
      tags: ['task_status'],
      summary: 'Gets a new blank TaskStatus object',
      description: 'Returns a blank object with default values',
      operationId: 'getTaskStatussCreate',
      responses: {
        '200': {
          description: 'A blank TaskStatus object',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.optionalKey(TaskStatusSchema) }),
                ),
              ),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        default: DefaultResponse,
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    validator(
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
    describeRoute({
      tags: ['task_status'],
      summary: 'Shows a TaskStatus Term',
      description: 'Displays an TaskStatusby id',
      operationId: 'showTaskStatus',
      responses: {
        '200': {
          description: 'Returns the TaskStatusobject',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.optionalKey(TaskStatusSchema) }),
                ),
              ),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        default: DefaultResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    validator(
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
    describeRoute({
      tags: ['task_status'],
      summary: 'Updates a TaskStatus Term',
      description: 'Handles the updating of an TaskStatus Termby id',
      operationId: 'updateTaskStatus',
      responses: {
        '200': {
          description: 'Returns the TaskStatusobject',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.optionalKey(TaskStatusSchema) }),
                ),
              ),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        default: DefaultResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(TaskStatusSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/task_statuses/:id',
    describeRoute({
      tags: ['task_status'],
      summary: 'Deletes a TaskStatus Term',
      description: 'Handles the deletion of an TaskStatus by id',
      operationId: 'deleteTaskStatus',
      responses: {
        '200': {
          description: 'Returns a HTTP status',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.optionalKey(TaskStatusSchema) }),
                ),
              ),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        default: DefaultResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    validator(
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
    describeRoute({
      tags: ['task_status'],
      summary: 'Shows an TaskStatusfor editting',
      description: 'Displays an TaskStatusby id',
      operationId: 'editTaskStatuss',
      responses: {
        '200': {
          description: 'Returns the TaskStatus object',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.optionalKey(TaskStatusSchema) }),
                ),
              ),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        default: DefaultResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    validator(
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
    describeRoute({
      tags: ['task_status'],
      summary: 'Performs bulk actions on an array of task statuses',
      description: '',
      operationId: 'bulkTaskStatuss',
      responses: {
        '200': {
          description: 'The TaskStatus Terms response',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.optionalKey(Schema.Array(TaskStatusSchema)) }),
                ),
              ),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        default: DefaultResponse,
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['user'] })),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(GenericBulkActionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/tax_rates',
    describeRoute({
      tags: ['tax_rates'],
      summary: 'Gets a list of tax_rates',
      description: 'Lists tax rates',
      operationId: 'getTaxRates',
      responses: {
        '200': {
          description: 'A list of tax_rates',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    data: Schema.optionalKey(Schema.Array(TaxRateSchema)),
                    meta: Schema.optionalKey(MetaSchema),
                  }),
                ),
              ),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        default: DefaultResponse,
      },
    }),
    validator(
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
    describeRoute({
      tags: ['tax_rates'],
      summary: 'Adds a tax rate',
      description: 'Adds a tax rate to the company. Administrator only.',
      operationId: 'storeTaxRate',
      responses: {
        '200': {
          description: 'Returns the TaxRate object',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.optionalKey(TaxRateSchema) }),
                ),
              ),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        default: DefaultResponse,
      },
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(TaxRateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/tax_rates/create',
    describeRoute({
      tags: ['tax_rates'],
      summary: 'Gets a new blank Tax Rate object',
      description: 'Returns a blank object with default values',
      operationId: 'getTaxRateCreate',
      responses: {
        '200': {
          description: 'A blank Tax Rate object',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.optionalKey(TaxRateSchema) }),
                ),
              ),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        default: DefaultResponse,
      },
    }),
    validator(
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
    describeRoute({
      tags: ['tax_rates'],
      summary: 'Shows a Tax Rate',
      description: 'Displays an TaxRate by id',
      operationId: 'showTaxRate',
      responses: {
        '200': {
          description: 'Returns the Tax Rate object',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.optionalKey(TaxRateSchema) }),
                ),
              ),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        default: DefaultResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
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
    describeRoute({
      tags: ['tax_rates'],
      summary: 'Updates a tax rate',
      description: 'Handles the updating of a tax rate by id',
      operationId: 'updateTaxRate',
      responses: {
        '200': {
          description: 'Returns the TaxRate object',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.optionalKey(TaxRateSchema) }),
                ),
              ),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        default: DefaultResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(TaxRateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/tax_rates/:id',
    describeRoute({
      tags: ['tax_rates'],
      summary: 'Deletes a TaxRate',
      description: 'Handles the deletion of an TaxRate by id',
      operationId: 'deleteTaxRate',
      responses: {
        '200': {
          description: 'Returns a HTTP status',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.optionalKey(TaxRateSchema) }),
                ),
              ),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        default: DefaultResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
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
    describeRoute({
      tags: ['tax_rates'],
      summary: 'Shows a Tax Rate for editting',
      description: 'Displays a Tax Rate by id',
      operationId: 'editTaxRate',
      responses: {
        '200': {
          description: 'Returns the Tax Rate object',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.optionalKey(TaxRateSchema) }),
                ),
              ),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        default: DefaultResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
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
    describeRoute({
      tags: ['tax_rates'],
      summary: 'Performs bulk actions on an array of TaxRates',
      description: '',
      operationId: 'bulkTaxRates',
      responses: {
        '200': {
          description: 'The TaxRate List response',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.optionalKey(Schema.Array(TaxRateSchema)) }),
                ),
              ),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        default: DefaultResponse,
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['user'] })),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(GenericBulkActionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/templates',
    describeRoute({
      tags: ['templates'],
      summary: 'Returns a entity template with the template variables replaced with the Entities',
      description:
        'Returns a entity template with the template variables replaced with the Entities',
      operationId: 'getShowTemplate',
      responses: {
        '200': {
          description: 'The template response',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    subject: Schema.optionalKey(Schema.String),
                    body: Schema.optionalKey(Schema.String),
                    wrapper: Schema.optionalKey(Schema.String),
                    raw_body: Schema.optionalKey(Schema.String),
                    raw_subject: Schema.optionalKey(Schema.String),
                  }),
                ),
              ),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        default: DefaultResponse,
      },
    }),
    validator(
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
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    validator(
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
    describeRoute({
      tags: ['templates'],
      summary: 'Preview template by hash',
      description: 'Returns a template preview for the given hash',
      operationId: 'getTemplatePreview',
      responses: {
        '200': {
          description: 'Template preview response',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        default: DefaultResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ hash: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(Schema.Struct({}))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/search',
    describeRoute({
      tags: ['search'],
      summary: 'Search',
      description: 'Performs a search across entities',
      operationId: 'postSearch',
      responses: {
        '200': {
          description: 'Search results',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    clients: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          name: Schema.optionalKey(Schema.String),
                          type: Schema.optionalKey(Schema.String),
                          id: Schema.optionalKey(Schema.String),
                          path: Schema.optionalKey(Schema.String),
                        }),
                      ),
                    ),
                    client_contacts: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          name: Schema.optionalKey(Schema.String),
                          type: Schema.optionalKey(Schema.String),
                          id: Schema.optionalKey(Schema.String),
                          path: Schema.optionalKey(Schema.String),
                        }),
                      ),
                    ),
                    invoices: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          name: Schema.optionalKey(Schema.String),
                          type: Schema.optionalKey(Schema.String),
                          id: Schema.optionalKey(Schema.String),
                          path: Schema.optionalKey(Schema.String),
                        }),
                      ),
                    ),
                    projects: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          name: Schema.optionalKey(Schema.String),
                          type: Schema.optionalKey(Schema.String),
                          id: Schema.optionalKey(Schema.String),
                          path: Schema.optionalKey(Schema.String),
                        }),
                      ),
                    ),
                    settings: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          name: Schema.optionalKey(Schema.String),
                          heading: Schema.optionalKey(Schema.String),
                          type: Schema.optionalKey(Schema.String),
                          id: Schema.optionalKey(Schema.String),
                          path: Schema.optionalKey(Schema.String),
                          keywords: Schema.optionalKey(Schema.String),
                        }),
                      ),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        default: DefaultResponse,
      },
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(Schema.Struct({}))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/tokens',
    describeRoute({
      tags: ['tokens'],
      summary: 'Gets a list of company tokens',
      description:
        'Lists company tokens.\n     *\n     *   Query parameters can be added to performed more fine grained filtering of the tokens, these are handled by the TokenFilters class which defines the methods available',
      operationId: 'getTokens',
      responses: {
        '200': {
          description: 'A list of tokens',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    data: Schema.optionalKey(Schema.Array(CompanyTokenSchema)),
                    meta: Schema.optionalKey(MetaSchema),
                  }),
                ),
              ),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        default: DefaultResponse,
      },
    }),
    validator(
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
    validator(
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
    describeRoute({
      tags: ['tokens'],
      summary: 'Adds a token',
      description: 'Adds an token to a company',
      operationId: 'storeToken',
      responses: {
        '200': {
          description: 'Returns the saved token object',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.optionalKey(CompanyTokenSchema) }),
                ),
              ),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        default: DefaultResponse,
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(CompanyTokenSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/tokens/:id',
    describeRoute({
      tags: ['tokens'],
      summary: 'Shows a token',
      description: 'Displays a token by id',
      operationId: 'showToken',
      responses: {
        '200': {
          description: 'Returns the token object',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.optionalKey(CompanyTokenSchema) }),
                ),
              ),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        default: DefaultResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    validator(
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
    describeRoute({
      tags: ['tokens'],
      summary: 'Updates a token',
      description: 'Handles the updating of a token by id',
      operationId: 'updateToken',
      responses: {
        '200': {
          description: 'Returns the token object',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.optionalKey(CompanyTokenSchema) }),
                ),
              ),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        default: DefaultResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(CompanyTokenSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/tokens/:id',
    describeRoute({
      tags: ['tokens'],
      summary: 'Deletes a token',
      description: 'Handles the deletion of a token by id',
      operationId: 'deleteToken',
      responses: {
        '200': {
          description: 'Returns a HTTP status',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.optionalKey(CompanyTokenSchema) }),
                ),
              ),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        default: DefaultResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    validator(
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
    describeRoute({
      tags: ['tokens'],
      summary: 'Shows a token for editting',
      description: 'Displays a token by id',
      operationId: 'editToken',
      responses: {
        '200': {
          description: 'Returns the token object',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.optionalKey(CompanyTokenSchema) }),
                ),
              ),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        default: DefaultResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    validator(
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
    describeRoute({
      tags: ['tokens'],
      summary: 'Gets a new blank token object',
      description: 'Returns a blank object with default values',
      operationId: 'getTokensCreate',
      responses: {
        '200': {
          description: 'A blank token object',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.optionalKey(CompanyTokenSchema) }),
                ),
              ),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        default: DefaultResponse,
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    validator(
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
    describeRoute({
      tags: ['tokens'],
      summary: 'Performs bulk actions on an array of tokens',
      description: '',
      operationId: 'bulkTokens',
      responses: {
        '200': {
          description: 'The Token response',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.optionalKey(Schema.Array(CompanyTokenSchema)) }),
                ),
              ),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        default: DefaultResponse,
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['user'] })),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(GenericBulkActionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/users',
    describeRoute({
      tags: ['users'],
      summary: 'Gets a list of users',
      description:
        'Lists users, search and filters allow fine grained lists to be generated.\n\n    Query parameters can be added to performed more fine grained filtering of the users, these are handled by the UserFilters class which defines the methods available',
      operationId: 'getUsers',
      responses: {
        '200': {
          description: 'A list of users',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    data: Schema.optionalKey(Schema.Array(UserSchema)),
                    meta: Schema.optionalKey(MetaSchema),
                  }),
                ),
              ),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        default: DefaultResponse,
      },
    }),
    validator(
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
    validator(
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
    describeRoute({
      tags: ['users'],
      summary: 'Adds a User',
      description: 'Adds an User to the system',
      operationId: 'storeUser',
      responses: {
        '200': {
          description: 'Returns the saved User object',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(UserSchema) })),
              ),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        default: DefaultResponse,
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(UserRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/users/create',
    describeRoute({
      tags: ['users'],
      summary: 'Gets a new blank User object',
      description: 'Returns a blank object with default values',
      operationId: 'getUsersCreate',
      responses: {
        '200': {
          description: 'A blank User object',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(UserSchema) })),
              ),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        default: DefaultResponse,
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    validator(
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
    describeRoute({
      tags: ['users'],
      summary: 'Shows an User',
      description: 'Displays an User by id',
      operationId: 'showUser',
      responses: {
        '200': {
          description: 'Returns the User object',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(UserSchema) })),
              ),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        default: DefaultResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    validator(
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
    describeRoute({
      tags: ['users'],
      summary: 'Updates an User',
      description: 'Handles the updating of an User by id',
      operationId: 'updateUser',
      responses: {
        '200': {
          description: 'Returns the User object',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(UserSchema) })),
              ),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        default: DefaultResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(UserRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/users/bulk',
    describeRoute({
      tags: ['users'],
      summary: 'Performs bulk actions on an array of users',
      description: '',
      operationId: 'bulkUsers',
      responses: {
        '200': {
          description: 'The User response',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.optionalKey(Schema.Array(UserSchema)) }),
                ),
              ),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        default: DefaultResponse,
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['user'] })),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(GenericBulkActionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/users/:user/detach_from_company',
    describeRoute({
      tags: ['users'],
      summary: 'Detach an existing user to a company',
      description: 'Detach an existing user from a company',
      operationId: 'detachUser',
      responses: {
        '200': {
          description: 'Success response',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
                ),
              ),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        default: DefaultResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ user: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    validator(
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
    describeRoute({
      tags: ['users'],
      summary: 'Reconfirm an existing user to a company',
      description: 'Reconfirm an existing user from a company',
      operationId: 'inviteUser',
      responses: {
        '200': {
          description: 'Success response',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
                ),
              ),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        default: DefaultResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ user: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    validator(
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
    describeRoute({
      tags: ['users'],
      summary: 'Reconfirm an existing user to a company',
      description: 'Reconfirm an existing user from a company',
      operationId: 'inviteUserReconfirm',
      responses: {
        '200': {
          description: 'Success response',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
                ),
              ),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        default: DefaultResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ user: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    validator(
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
    describeRoute({
      tags: ['webhooks'],
      summary: 'Gets a list of Webhooks',
      description:
        'Lists Webhooks, search and filters allow fine grained lists to be generated.\n     *\n     *      Query parameters can be added to performed more fine grained filtering of the Webhooks, these are handled by the WebhookFilters class which defines the methods available',
      operationId: 'getWebhooks',
      responses: {
        '200': {
          description: 'A list of Webhooks',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    data: Schema.optionalKey(Schema.Array(WebhookSchema)),
                    meta: Schema.optionalKey(MetaSchema),
                  }),
                ),
              ),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        default: DefaultResponse,
      },
    }),
    validator(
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
    validator(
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
    describeRoute({
      tags: ['webhooks'],
      summary: 'Adds a Webhook',
      description: 'Adds an Webhook to a company',
      operationId: 'storeWebhook',
      responses: {
        '200': {
          description: 'Returns the saved Webhook object',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.optionalKey(WebhookSchema) }),
                ),
              ),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        default: DefaultResponse,
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(WebhookSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/webhooks/:id',
    describeRoute({
      tags: ['webhooks'],
      summary: 'Shows a Webhook',
      description: 'Displays a Webhook by id',
      operationId: 'showWebhook',
      responses: {
        '200': {
          description: 'Returns the Webhook object',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.optionalKey(WebhookSchema) }),
                ),
              ),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        default: DefaultResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    validator(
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
    describeRoute({
      tags: ['webhooks'],
      summary: 'Updates a Webhook',
      description: 'Handles the updating of a Webhook by id',
      operationId: 'updateWebhook',
      responses: {
        '200': {
          description: 'Returns the Webhook object',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.optionalKey(WebhookSchema) }),
                ),
              ),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        default: DefaultResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(WebhookSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/webhooks/:id',
    describeRoute({
      tags: ['Webhooks'],
      summary: 'Deletes a Webhook',
      description: 'Handles the deletion of a Webhook by id',
      operationId: 'deleteWebhook',
      responses: {
        '200': {
          description: 'Returns a HTTP status',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.optionalKey(WebhookSchema) }),
                ),
              ),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        default: DefaultResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    validator(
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
    describeRoute({
      tags: ['webhooks'],
      summary: 'Shows a Webhook for editting',
      description: 'Displays a Webhook by id',
      operationId: 'editWebhook',
      responses: {
        '200': {
          description: 'Returns the Webhook object',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.optionalKey(WebhookSchema) }),
                ),
              ),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        default: DefaultResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    validator(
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
    describeRoute({
      tags: ['webhooks'],
      summary: 'Gets a new blank Webhook object',
      description: 'Returns a blank object with default values',
      operationId: 'getWebhooksCreate',
      responses: {
        '200': {
          description: 'A blank Webhook object',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.optionalKey(WebhookSchema) }),
                ),
              ),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        default: DefaultResponse,
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    validator(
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
    describeRoute({
      tags: ['webhooks'],
      summary: 'Performs bulk actions on an array of Webhooks',
      description: '',
      operationId: 'bulkWebhooks',
      responses: {
        '200': {
          description: 'The Webhook User response',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.optionalKey(Schema.Array(WebhookSchema)) }),
                ),
              ),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        default: DefaultResponse,
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['user'] })),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(GenericBulkActionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/reports/vendors',
    describeRoute({
      tags: ['reports'],
      summary: 'Vendor report',
      description:
        'Generates the vendor report. Returns a hash to fetch the result from /api/v1/reports/preview/{hash}, or emails the report when send_email is true.',
      operationId: 'postReportsVendors',
      responses: {
        '200': {
          description: 'Report vendors',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
                ),
              ),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        default: DefaultResponse,
      },
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    validator(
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
    describeRoute({
      tags: ['reports'],
      summary: 'Purchase order report',
      description:
        'Generates the purchase order report. Returns a hash to fetch the result from /api/v1/reports/preview/{hash}, or emails the report when send_email is true.',
      operationId: 'postReportsPurchaseOrders',
      responses: {
        '200': {
          description: 'Report purchase orders',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
                ),
              ),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        default: DefaultResponse,
      },
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    validator(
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
    describeRoute({
      tags: ['reports'],
      summary: 'Purchase order item report',
      description:
        'Generates the purchase order line item report. Returns a hash to fetch the result from /api/v1/reports/preview/{hash}, or emails the report when send_email is true.',
      operationId: 'postReportsPurchaseOrderItems',
      responses: {
        '200': {
          description: 'Report purchase order items',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
                ),
              ),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        default: DefaultResponse,
      },
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    validator(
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
    describeRoute({
      tags: ['reports'],
      summary: 'Recurring invoice item report',
      description:
        'Generates the recurring invoice line item report. Returns a hash to fetch the result from /api/v1/reports/preview/{hash}, or emails the report when send_email is true.',
      operationId: 'postReportsRecurringInvoiceItems',
      responses: {
        '200': {
          description: 'Report recurring invoice items',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
                ),
              ),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        default: DefaultResponse,
      },
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    validator(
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
    describeRoute({
      tags: ['reports'],
      summary: 'Location report',
      description:
        'Generates the location report. Returns a hash to fetch the result from /api/v1/reports/preview/{hash}, or emails the report when send_email is true.',
      operationId: 'postReportsLocations',
      responses: {
        '200': {
          description: 'Report locations',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
                ),
              ),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        default: DefaultResponse,
      },
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    validator(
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
    describeRoute({
      tags: ['reports'],
      summary: 'Client location report',
      description:
        'Generates the location report for client locations. Returns a hash to fetch the result from /api/v1/reports/preview/{hash}, or emails the report when send_email is true.',
      operationId: 'postReportsClientLocations',
      responses: {
        '200': {
          description: 'Report client locations',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
                ),
              ),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        default: DefaultResponse,
      },
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    validator(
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
    describeRoute({
      tags: ['subscriptions'],
      summary: 'List subscription purchase steps',
      description:
        'Returns the steps available for a subscription purchase flow and the steps each one depends on.',
      operationId: 'getSubscriptionsSteps',
      responses: {
        '200': {
          description: 'Subscription steps',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    'App\\Livewire\\BillingPortal\\Authentication\\Login': Schema.optionalKey(
                      Schema.Struct({
                        id: Schema.optionalKey(Schema.String),
                        dependencies: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
                      }),
                    ),
                    'App\\Livewire\\BillingPortal\\Authentication\\RegisterOrLogin':
                      Schema.optionalKey(
                        Schema.Struct({
                          id: Schema.optionalKey(Schema.String),
                          dependencies: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
                        }),
                      ),
                    'App\\Livewire\\BillingPortal\\Authentication\\Register': Schema.optionalKey(
                      Schema.Struct({
                        id: Schema.optionalKey(Schema.String),
                        dependencies: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
                      }),
                    ),
                    'App\\Livewire\\BillingPortal\\Cart\\Cart': Schema.optionalKey(
                      Schema.Struct({
                        id: Schema.optionalKey(Schema.String),
                        dependencies: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        default: DefaultResponse,
      },
    }),
    validator(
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
    describeRoute({
      tags: ['refresh_react'],
      summary: 'Refresh the session for the web app',
      description:
        'Returns the same payload as /api/v1/refresh for the web app, creating a system token for each company where one is missing. Pass current_company=true to return only the current company.',
      operationId: 'postRefreshReact',
      responses: {
        '200': {
          description: 'Refresh react',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    data: Schema.optionalKey(Schema.Array(CompanyUserSchema)),
                    meta: Schema.optionalKey(MetaSchema),
                  }),
                ),
              ),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        default: DefaultResponse,
      },
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    validator(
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
    describeRoute({
      tags: ['login'],
      summary: 'Check the login methods for an email',
      description:
        'Returns the login methods available for an email address (password, and totp when two factor authentication is enabled), and whether an API secret is required. Responses are padded to a minimum duration, so known and unknown email addresses take the same time.',
      operationId: 'postLoginPrecheck',
      responses: {
        '200': {
          description: 'Login precheck',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    methods: Schema.optionalKey(Schema.Array(Schema.String)),
                    secret_required: Schema.optionalKey(Schema.Boolean),
                  }),
                ),
              ),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        default: DefaultResponse,
      },
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(Schema.Struct({ email: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/company_gateways/:company_gateway/clone',
    describeRoute({
      tags: ['company_gateways'],
      summary: 'Clone a company gateway',
      description:
        'Creates a copy of the company gateway with "(Clone)" and a timestamp appended to its label, and returns the copy.',
      operationId: 'postCompanyGatewaysCompanyGatewayClone',
      responses: {
        '200': {
          description: 'Clone company gateway',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.optionalKey(CompanyGatewaySchema) }),
                ),
              ),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        default: DefaultResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ company_gateway: Schema.String })),
    ),
    validator(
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
    describeRoute({
      tags: ['webhooks'],
      summary: 'Resend a webhook',
      description: 'Sends the webhook again for the record given by entity and entity_id.',
      operationId: 'postWebhooksWebhookRetry',
      responses: {
        '200': {
          description: 'Retry webhook',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.optionalKey(WebhookSchema) }),
                ),
              ),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        default: DefaultResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ webhook: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    validator(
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
    describeRoute({
      tags: ['filters'],
      summary: 'List bulk actions for an entity',
      description:
        'Returns the bulk actions available for an entity type, such as mark_paid or email for invoices.',
      operationId: 'postFiltersEntity',
      responses: {
        '200': {
          description: 'Filters',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(Schema.String))),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        default: DefaultResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ entity: Schema.String }))),
    validator(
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
    describeRoute({
      tags: ['live_preview'],
      summary: 'Preview an unsaved entity',
      description:
        'Renders the PDF of an invoice, quote, credit, purchase order or recurring invoice from the request body without saving it.',
      operationId: 'postLivePreview',
      responses: {
        '200': {
          description: 'Live preview',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/pdf': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.instanceOf(File))),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        default: DefaultResponse,
      },
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    validator(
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
    describeRoute({
      tags: ['companies'],
      summary: 'Company logo',
      description:
        'Returns the logo image of the current company, or the Invoice Ninja logo when none is set.',
      operationId: 'getCompaniesCompanyLogo',
      responses: {
        '200': {
          description: 'Company logo',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'text/html': { schema: resolver(Schema.toStandardSchemaV1(Schema.instanceOf(File))) },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        default: DefaultResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ company: Schema.String }))),
    validator(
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
    describeRoute({
      tags: ['documents'],
      summary: 'Download a document',
      description: 'Returns the file of the document.',
      operationId: 'getDocumentsDocumentDownload',
      responses: {
        '200': {
          description: 'Download document',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'text/html': { schema: resolver(Schema.toStandardSchemaV1(Schema.instanceOf(File))) },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        default: DefaultResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ document: Schema.String }))),
    validator(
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
    describeRoute({
      tags: ['company_users'],
      summary: 'Update a company user',
      description: 'Updates the company user of a user in the current company and returns it.',
      operationId: 'putCompanyUsersUser',
      responses: {
        '200': {
          description: 'Update company user',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.optionalKey(CompanyUserRefSchema) }),
                ),
              ),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        default: DefaultResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ user: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    validator(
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
    describeRoute({
      tags: ['company_users'],
      summary: 'Update the flutter settings of a company user',
      description:
        'Applies a patch to the flutter_settings of the authenticated user in the current company and returns the user.\nEach key of flutter_settings is a dot separated path into the stored object; a null value removes that path.\nPaths not named are left as they are, so devices that change different paths do not overwrite each other.\n',
      operationId: 'putCompanyUsersUserFlutterSettings',
      responses: {
        '200': {
          description:
            'The user, with the updated flutter_settings under company_user when included',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(UserSchema) })),
              ),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        default: DefaultResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ user: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    validator(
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
    describeRoute({
      tags: ['credits'],
      summary: 'List credits',
      description:
        'Lists credits, search and filters allow fine grained lists to be generated.\n     *\n     *      Query parameters can be added to performed more fine grained filtering of the credits, these are handled by the CreditFilters class which defines the methods available',
      operationId: 'getCredits',
      responses: {
        '200': {
          description: 'A list of credits',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    data: Schema.optionalKey(Schema.Array(CreditSchema)),
                    meta: Schema.optionalKey(MetaSchema),
                  }),
                ),
              ),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        '429': _429Response,
        '5XX': { description: 'Server error' },
        default: DefaultResponse,
      },
    }),
    validator(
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
    validator(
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
    describeRoute({
      tags: ['credits'],
      summary: 'Create credit',
      description: 'Adds an credit to the system',
      operationId: 'storeCredit',
      responses: {
        '200': {
          description: 'Returns the saved credit object',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.optionalKey(CreditSchema) }),
                ),
              ),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        '429': _429Response,
        '5XX': { description: 'Server error' },
        default: DefaultResponse,
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(CreditRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/credits/:id',
    describeRoute({
      tags: ['credits'],
      summary: 'Show credit',
      description: 'Displays an credit by id',
      operationId: 'showCredit',
      responses: {
        '200': {
          description: 'Returns the credit object',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.optionalKey(CreditSchema) }),
                ),
              ),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        '429': _429Response,
        '5XX': { description: 'Server error' },
        default: DefaultResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    validator(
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
    describeRoute({
      tags: ['Credits'],
      summary: 'Update credit',
      description: 'Handles the updating of an Credit by id',
      operationId: 'updateCredit',
      responses: {
        '200': {
          description: 'Returns the Credit object',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.optionalKey(CreditSchema) }),
                ),
              ),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        '429': _429Response,
        '5XX': { description: 'Server error' },
        default: DefaultResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(CreditRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/credits/:id',
    describeRoute({
      tags: ['credits'],
      summary: 'Delete credit',
      description: 'Handles the deletion of an credit by id',
      operationId: 'deleteCredit',
      responses: {
        '200': {
          description: 'Returns a HTTP status',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.optionalKey(CreditSchema) }),
                ),
              ),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        '429': _429Response,
        '5XX': { description: 'Server error' },
        default: DefaultResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    validator(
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
    describeRoute({
      tags: ['credits'],
      summary: 'Edit credit',
      description: 'Displays an credit by id',
      operationId: 'editCredit',
      responses: {
        '200': {
          description: 'Returns the credit object',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.optionalKey(CreditSchema) }),
                ),
              ),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        '429': _429Response,
        '5XX': { description: 'Server error' },
        default: DefaultResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    validator(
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
    describeRoute({
      tags: ['credits'],
      summary: 'Blank credit',
      description: 'Returns a blank object with default values',
      operationId: 'getCreditsCreate',
      responses: {
        '200': {
          description: 'A blank credit object',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.optionalKey(CreditSchema) }),
                ),
              ),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        '429': _429Response,
        '5XX': { description: 'Server error' },
        default: DefaultResponse,
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    validator(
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
    describeRoute({
      tags: ['credits'],
      summary: 'Bulk credit actions',
      description: '',
      operationId: 'bulkCredits',
      responses: {
        '200': {
          description: 'The Bulk Action response',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.optionalKey(Schema.Array(CreditSchema)) }),
                ),
              ),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        '429': _429Response,
        '5XX': { description: 'Server error' },
        default: DefaultResponse,
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['user'] })),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(GenericBulkActionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/credit/:invitation_key/download',
    describeRoute({
      tags: ['quotes'],
      summary: 'Download quote PDF',
      description: 'Downloads a specific quote',
      operationId: 'downloadCredit',
      responses: {
        '200': {
          description: 'Returns the credit pdf',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/pdf': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.instanceOf(File))),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        '429': _429Response,
        '5XX': { description: 'Server error' },
        default: DefaultResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ invitation_key: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    validator(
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
    describeRoute({
      tags: ['credits'],
      summary: 'Upload a credit document',
      description: 'Handles the uploading of a document to a credit',
      operationId: 'uploadCredits',
      responses: {
        '200': {
          description: 'Returns the Credit object',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.optionalKey(CreditSchema) }),
                ),
              ),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        '429': _429Response,
        '5XX': { description: 'Server error' },
        default: DefaultResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    validator(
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
    describeRoute({
      tags: ['credits'],
      summary: 'Perform a credit action',
      description:
        'Requires edit access to the credit. Actions include mark_paid, clone_to_credit, mark_sent, archive, restore, delete, email and send_email. Download returns a PDF rather than JSON. This GET endpoint can mutate records and send mail.',
      operationId: 'actionCredit',
      responses: {
        '200': {
          description: 'Successful response.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.optionalKey(CreditSchema) }),
                ),
              ),
            },
            'application/pdf': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.instanceOf(File))),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
      },
    }),
    validator(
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
    validator(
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
    describeRoute({
      tags: ['documents'],
      summary: 'Show document metadata',
      description:
        'Returns a document. Requires view access to the document through its related entity.',
      operationId: 'showDocument',
      responses: {
        '200': {
          description: 'Show document',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.optionalKey(DocumentSchema) }),
                ),
              ),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        default: DefaultResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ document: Schema.String }))),
    validator(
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
    describeRoute({
      tags: ['documents'],
      summary: 'Update document metadata',
      description:
        'Updates a document and returns it. Requires edit access to the document. Updates metadata and touches its related entity.',
      operationId: 'updateDocument',
      responses: {
        '200': {
          description: 'Update document',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.optionalKey(DocumentSchema) }),
                ),
              ),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        default: DefaultResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ document: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(DocumentUpdateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/documents/:document',
    describeRoute({
      tags: ['documents'],
      summary: 'Delete a document',
      description: 'Deletes a document.',
      operationId: 'deleteDocumentsDocument',
      responses: {
        '200': {
          description: 'Delete document',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
                ),
              ),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        default: DefaultResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ document: Schema.String }))),
    validator(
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
    describeRoute({
      tags: ['documents'],
      summary: 'Get document metadata for editing',
      description: 'Requires edit access to the document.',
      operationId: 'editDocument',
      responses: {
        '200': {
          description: 'Successful response.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.optionalKey(DocumentSchema) }),
                ),
              ),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ document: Schema.String }))),
    validator(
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
    describeRoute({
      tags: ['documents'],
      summary: 'Apply an action to documents',
      description:
        'Archive, restore and delete require edit access to each related entity. Download requires document view access and queues ZIP delivery.',
      operationId: 'bulkDocument',
      responses: {
        '200': {
          description: 'Successful response.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Union([
                    Schema.Struct({
                      data: Schema.Array(DocumentSchema),
                      meta: Schema.optionalKey(MetaSchema),
                    }),
                    Schema.Struct({ message: Schema.String }),
                  ]),
                ),
              ),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
      },
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(DocumentBulkRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/tags',
    describeRoute({
      tags: ['tags'],
      summary: 'List tags',
      description:
        'Lists company tags for a single taggable entity type.\n\n`entity_type` is required so task tags and project tags never bleed into the same picker.\n',
      operationId: 'getTags',
      responses: {
        '200': {
          description: 'A list of tags',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    data: Schema.optionalKey(Schema.Array(TagSchema)),
                    meta: Schema.optionalKey(MetaSchema),
                  }),
                ),
              ),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        '429': _429Response,
        default: DefaultResponse,
      },
    }),
    validator(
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
    validator(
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
    describeRoute({
      tags: ['tags'],
      summary: 'Create tag',
      description: 'Creates a tag catalog entry for a supported entity type.',
      operationId: 'storeTag',
      responses: {
        '200': {
          description: 'Returns the saved tag object',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(TagSchema) })),
              ),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        '429': _429Response,
        default: DefaultResponse,
      },
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(TagRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/tags/create',
    describeRoute({
      tags: ['tags'],
      summary: 'Blank tag',
      description: 'Returns a blank tag object with default values.',
      operationId: 'getTagsCreate',
      responses: {
        '200': {
          description: 'A blank tag object',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(TagSchema) })),
              ),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '429': _429Response,
        default: DefaultResponse,
      },
    }),
    validator(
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
    describeRoute({
      tags: ['tags'],
      summary: 'Show tag',
      description: 'Displays a tag by id.',
      operationId: 'showTag',
      responses: {
        '200': {
          description: 'Returns the tag object',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(TagSchema) })),
              ),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '404': { description: 'Tag not found' },
        '429': _429Response,
        default: DefaultResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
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
    describeRoute({
      tags: ['tags'],
      summary: 'Update tag',
      description:
        'Updates a tag name or color. `entity_type` is immutable and should not be sent.',
      operationId: 'updateTag',
      responses: {
        '200': {
          description: 'Returns the updated tag object',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(TagSchema) })),
              ),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '404': { description: 'Tag not found' },
        '422': _422Response,
        '429': _429Response,
        default: DefaultResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    validator(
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
    describeRoute({
      tags: ['tags'],
      summary: 'Delete tag',
      description: 'Soft-deletes a tag catalog entry and cascades its pivot assignments.',
      operationId: 'deleteTag',
      responses: {
        '200': {
          description: 'Returns the deleted tag object',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(TagSchema) })),
              ),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '404': { description: 'Tag not found' },
        '429': _429Response,
        default: DefaultResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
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
    describeRoute({
      tags: ['tags'],
      summary: 'Edit tag',
      description: 'Displays a tag by id for editing.',
      operationId: 'editTag',
      responses: {
        '200': {
          description: 'Returns the tag object',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(TagSchema) })),
              ),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '404': { description: 'Tag not found' },
        '429': _429Response,
        default: DefaultResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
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
    describeRoute({
      tags: ['tags'],
      summary: 'Bulk tag actions',
      description: 'Archives, restores, or deletes multiple tags.',
      operationId: 'bulkTags',
      responses: {
        '200': {
          description: 'Returns the affected tag objects',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.optionalKey(Schema.Array(TagSchema)) }),
                ),
              ),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        '429': _429Response,
        default: DefaultResponse,
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ action: Schema.Literals(['archive', 'restore', 'delete']) }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(TagBulkActionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/locations',
    describeRoute({
      tags: ['locations'],
      summary: 'List locations',
      description:
        '##  GET /api/v1/locations\n\nLocations are additional addresses that are applicable to a client. This is useful when a client has multiple addresses for shipping, billing, etc.\n\nWhen retrieving a list of locations you can chain query parameters to filter the dataset. For example:\n\n```html\n/api/v1/locations?name=warehouse*\n```\n\nSorting uses `column|asc` or `column|desc`. Use a single `sort` parameter for one column, or repeated `sort[]` parameters for multi-level ordering (first is primary):\n\n```html\n/api/v1/locations?sort=id|desc\n/api/v1/locations?sort[]=id|desc&sort[]=name|asc\n```\n\nFor pagination, use per_page and page parameters:\n\n```html\n/api/v1/locations?per_page=15&page=2\n```\n\nThe default per_page value is 20.\n',
      operationId: 'getLocations',
      responses: {
        '200': {
          description: 'A list of locations',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.optionalKey(Schema.Array(LocationSchema)) }),
                ),
              ),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        '429': _429Response,
        default: DefaultResponse,
      },
    }),
    validator(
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
    validator(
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
    describeRoute({
      tags: ['locations'],
      summary: 'Create location',
      description: '##  POST /api/v1/locations\n\nAdds a location to a company\n',
      operationId: 'storeLocation',
      responses: {
        '200': {
          description: 'Returns the saved location object',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.optionalKey(LocationSchema) }),
                ),
              ),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        '429': _429Response,
        default: DefaultResponse,
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['user'] })),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(LocationRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/locations/:id',
    describeRoute({
      tags: ['locations'],
      summary: 'Show location',
      description: '##  GET /api/v1/locations/{id}\n\nDisplays a location by id\n',
      operationId: 'showLocation',
      responses: {
        '200': {
          description: 'Returns the location object',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.optionalKey(LocationSchema) }),
                ),
              ),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        '429': _429Response,
        default: DefaultResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['user'] })),
        }),
      ),
    ),
    validator(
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
    describeRoute({
      tags: ['locations'],
      summary: 'Update location',
      description: '##  PUT /api/v1/locations/{id}\n\nHandles the updating of a location by id\n',
      operationId: 'updateLocation',
      responses: {
        '200': {
          description: 'Returns the location object',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.optionalKey(LocationSchema) }),
                ),
              ),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        '429': _429Response,
        default: DefaultResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['user'] })),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(LocationRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/locations/:id',
    describeRoute({
      tags: ['locations'],
      summary: 'Delete location',
      description:
        '##  DELETE /api/v1/locations/{id}\n\nHandles the deletion of a location by id\n',
      operationId: 'deleteLocation',
      responses: {
        '200': {
          description: 'Returns a HTTP status',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.optionalKey(LocationSchema) }),
                ),
              ),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        '429': _429Response,
        default: DefaultResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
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
    describeRoute({
      tags: ['locations'],
      summary: 'Edit location',
      description:
        '##  GET /api/v1/locations/{id}/edit\n\nDisplays a location by id for editing. Requires edit access to the location.\n',
      operationId: 'editLocation',
      responses: {
        '200': {
          description: 'Returns the location object',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.optionalKey(LocationSchema) }),
                ),
              ),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        '429': _429Response,
        default: DefaultResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['user'] })),
        }),
      ),
    ),
    validator(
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
    describeRoute({
      tags: ['locations'],
      summary: 'Blank Location',
      description:
        '##  GET /api/v1/locations/create\n\nReturns a blank object with default values\n',
      operationId: 'getLocationsCreate',
      responses: {
        '200': {
          description: 'A blank location object',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.optionalKey(LocationSchema) }),
                ),
              ),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        '429': _429Response,
        default: DefaultResponse,
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['user'] })),
        }),
      ),
    ),
    validator(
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
    describeRoute({
      tags: ['locations'],
      summary: 'Bulk location actions',
      description:
        "##  POST /api/v1/locations/bulk\n\nBulk actions allow to make changes to multiple locations in a single request. The following actions are supported:\n\n- archive\n- restore\n- delete\n\nAll of these actions require an array of location ids to perform the requested action on ie.\n\n\"ids\":['id1','id2']\n",
      operationId: 'bulkLocations',
      responses: {
        '200': {
          description: 'The Location list Response of the updated locations that were bulk updated',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.optionalKey(Schema.Array(LocationSchema)) }),
                ),
              ),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        '429': _429Response,
        default: DefaultResponse,
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['user'] })),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(GenericBulkActionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/recurring_invoices',
    describeRoute({
      tags: ['Recurring Invoices'],
      summary: 'List recurring invoices',
      description:
        '## GET /api/v1/recurring_invoices\n\nLists invoices with the option to chain multiple query parameters allowing fine grained filtering of the list.  \n',
      operationId: 'getRecurringInvoices',
      responses: {
        '200': {
          description: 'A list of recurring_invoices',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    data: Schema.optionalKey(Schema.Array(RecurringInvoiceSchema)),
                    meta: Schema.optionalKey(MetaSchema),
                  }),
                ),
              ),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        '429': _429Response,
        '5XX': { description: 'Server error' },
        default: DefaultResponse,
      },
    }),
    validator(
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
    validator(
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
    describeRoute({
      tags: ['Recurring Invoices'],
      summary: 'Create recurring invoice',
      description: '## POST /api/v1/recurring_invoices\n\nAdds a Recurring Invoice to the system\n',
      operationId: 'storeRecurringInvoice',
      responses: {
        '200': {
          description: 'Returns the saved RecurringInvoice object',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.optionalKey(RecurringInvoiceSchema) }),
                ),
              ),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        '429': _429Response,
        '5XX': { description: 'Server error' },
        default: DefaultResponse,
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(RecurringInvoiceRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/recurring_invoices/:id',
    describeRoute({
      tags: ['Recurring Invoices'],
      summary: 'Show recurring invoice',
      description: 'Displays an RecurringInvoice by id',
      operationId: 'showRecurringInvoice',
      responses: {
        '200': {
          description: 'Returns the RecurringInvoice object',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.optionalKey(RecurringInvoiceSchema) }),
                ),
              ),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        '429': _429Response,
        '5XX': { description: 'Server error' },
        default: DefaultResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    validator(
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
    describeRoute({
      tags: ['Recurring Invoices'],
      summary: 'Update recurring invoice',
      description: 'Handles the updating of an RecurringInvoice by id',
      operationId: 'updateRecurringInvoice',
      responses: {
        '200': {
          description: 'Returns the RecurringInvoice object',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.optionalKey(RecurringInvoiceSchema) }),
                ),
              ),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        '429': _429Response,
        '5XX': { description: 'Server error' },
        default: DefaultResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(RecurringInvoiceRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/recurring_invoices/:id',
    describeRoute({
      tags: ['Recurring Invoices'],
      summary: 'Delete recurring invoice',
      description: 'Handles the deletion of an RecurringInvoice by id',
      operationId: 'deleteRecurringInvoice',
      responses: {
        '200': {
          description: 'Returns a HTTP status',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.optionalKey(RecurringInvoiceSchema) }),
                ),
              ),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        '429': _429Response,
        '5XX': { description: 'Server error' },
        default: DefaultResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    validator(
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
    describeRoute({
      tags: ['Recurring Invoices'],
      summary: 'Edit recurring invoice',
      description: 'Displays an RecurringInvoice by id',
      operationId: 'editRecurringInvoice',
      responses: {
        '200': {
          description: 'Returns the RecurringInvoice object',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.optionalKey(RecurringInvoiceSchema) }),
                ),
              ),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        '429': _429Response,
        '5XX': { description: 'Server error' },
        default: DefaultResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    validator(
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
    describeRoute({
      tags: ['Recurring Invoices'],
      summary: 'Blank recurring invoice',
      description: 'Returns a blank object with default values',
      operationId: 'getRecurringInvoicesCreate',
      responses: {
        '200': {
          description: 'A blank RecurringInvoice object',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.optionalKey(RecurringInvoiceSchema) }),
                ),
              ),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        '429': _429Response,
        '5XX': { description: 'Server error' },
        default: DefaultResponse,
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    validator(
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
    describeRoute({
      tags: ['Recurring Invoices'],
      summary: 'Bulk recurring invoice actions',
      description: 'There are multiple actions that are available including:\n',
      operationId: 'bulkRecurringInvoices',
      responses: {
        '200': {
          description: 'The RecurringInvoice response',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.optionalKey(Schema.Array(RecurringInvoiceSchema)) }),
                ),
              ),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        '429': _429Response,
        '5XX': { description: 'Server error' },
        default: DefaultResponse,
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['user'] })),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    validator(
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
    describeRoute({
      tags: ['Recurring Invoices'],
      summary: 'Add recurring invoice document',
      description: 'Handles the uploading of a document to a recurring_invoice',
      operationId: 'uploadRecurringInvoice',
      responses: {
        '200': {
          description: 'Returns the RecurringInvoice object',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.optionalKey(RecurringInvoiceSchema) }),
                ),
              ),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        '429': _429Response,
        '5XX': { description: 'Server error' },
        default: DefaultResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    validator(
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
    describeRoute({
      tags: ['tasks'],
      summary: 'List tasks',
      description:
        'Lists tasks, search and filters allow fine grained lists to be generated.\n     *\n     *   Query parameters can be added to performed more fine grained filtering of the tasks, these are handled by the TaskFilters class which defines the methods available',
      operationId: 'getTasks',
      responses: {
        '200': {
          description: 'A list of tasks',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    data: Schema.optionalKey(Schema.Array(TaskSchema)),
                    meta: Schema.optionalKey(MetaSchema),
                  }),
                ),
              ),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        '429': _429Response,
        '5XX': { description: 'Server error' },
        default: DefaultResponse,
      },
    }),
    validator(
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
    validator(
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
    describeRoute({
      tags: ['tasks'],
      summary: 'Create task',
      description: 'Adds an task to a company',
      operationId: 'storeTask',
      responses: {
        '200': {
          description: 'Returns the saved task object',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(TaskSchema) })),
              ),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        '429': _429Response,
        '5XX': { description: 'Server error' },
        default: DefaultResponse,
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(TaskRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/tasks/:id',
    describeRoute({
      tags: ['tasks'],
      summary: 'Show task',
      description: 'Displays a task by id',
      operationId: 'showTask',
      responses: {
        '200': {
          description: 'Returns the task object',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(TaskSchema) })),
              ),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        '429': _429Response,
        '5XX': { description: 'Server error' },
        default: DefaultResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    validator(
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
    describeRoute({
      tags: ['tasks'],
      summary: 'Update task',
      description: 'Handles the updating of a task by id',
      operationId: 'updateTask',
      responses: {
        '200': {
          description: 'Returns the task object',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(TaskSchema) })),
              ),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        '429': _429Response,
        '5XX': { description: 'Server error' },
        default: DefaultResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(TaskRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/tasks/:id',
    describeRoute({
      tags: ['tasks'],
      summary: 'Delete task',
      description: 'Handles the deletion of a task by id',
      operationId: 'deleteTask',
      responses: {
        '200': {
          description: 'Returns a HTTP status',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(TaskSchema) })),
              ),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        '429': _429Response,
        '5XX': { description: 'Server error' },
        default: DefaultResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    validator(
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
    describeRoute({
      tags: ['tasks'],
      summary: 'Edit task',
      description: 'Displays a task by id',
      operationId: 'editTask',
      responses: {
        '200': {
          description: 'Returns the client object',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(TaskSchema) })),
              ),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        '429': _429Response,
        '5XX': { description: 'Server error' },
        default: DefaultResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    validator(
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
    describeRoute({
      tags: ['tasks'],
      summary: 'Blank task',
      description: 'Returns a blank task with default values',
      operationId: 'getTasksCreate',
      responses: {
        '200': {
          description: 'A blank task object',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(TaskSchema) })),
              ),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        '429': _429Response,
        '5XX': { description: 'Server error' },
        default: DefaultResponse,
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    validator(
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
    describeRoute({
      tags: ['tasks'],
      summary: 'Bulk task actions',
      description: '',
      operationId: 'bulkTasks',
      responses: {
        '200': {
          description: 'The Task User response',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.optionalKey(Schema.Array(TaskSchema)) }),
                ),
              ),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        '429': _429Response,
        '5XX': { description: 'Server error' },
        default: DefaultResponse,
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['user'] })),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(GenericBulkActionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/tasks/:id/upload',
    describeRoute({
      tags: ['tasks'],
      summary: 'Uploads a task document',
      description: 'Handles the uploading of a document to a task',
      operationId: 'uploadTask',
      responses: {
        '200': {
          description: 'Returns the Task object',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(TaskSchema) })),
              ),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        '429': _429Response,
        '5XX': { description: 'Server error' },
        default: DefaultResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    validator(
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
    describeRoute({
      tags: ['tasks'],
      summary: 'Sort tasks on KanBan',
      description: 'Sorts tasks after drag and drop on the KanBan.',
      operationId: 'sortTasks',
      responses: {
        '200': {
          description: 'Returns an Ok, 200 HTTP status',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
                ),
              ),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        '429': _429Response,
        '5XX': { description: 'Server error' },
        default: DefaultResponse,
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(TaskSortRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/designs/set/default',
    describeRoute({
      tags: ['designs'],
      summary: 'Apply a default design',
      description:
        'Sets a design as the default for an entity at the company, group or client settings level. Administrator only. Updates existing entities at company, group settings or client scope.',
      operationId: 'setDefaultDesign',
      responses: {
        '200': {
          description: 'Default design',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
                ),
              ),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        default: DefaultResponse,
      },
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(DesignDefaultRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/quotes',
    describeRoute({
      tags: ['quotes'],
      summary: 'List quotes',
      description:
        '## GET /api/v1/quotes\n\nLists quotes, search and filters allow fine grained lists to be generated.\n\nQuery parameters can be added to performed more fine grained filtering of the quotes, these are handled by the QuoteFilters class which defines the methods available\n',
      operationId: 'getQuotes',
      responses: {
        '200': {
          description: 'A list of quotes',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    data: Schema.optionalKey(Schema.Array(QuoteSchema)),
                    meta: Schema.optionalKey(MetaSchema),
                  }),
                ),
              ),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        '429': _429Response,
        '5XX': { description: 'Server error' },
        default: DefaultResponse,
      },
    }),
    validator(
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
    validator(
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
    describeRoute({
      tags: ['quotes'],
      summary: 'Create quote',
      description:
        '## POST /api/v1/quotes\nCreates an quote for a client.\n\nTriggered actions are available when updating or creating an quote.\n\nThese are query parameters that can be chained in order to perform additional actions on the entity, these include:\n\n```\n?send_email=true [Saves and sends the quote]\n?mark_sent=true [Saves and marks the quote as sent]\n?approve=true [Saves and approves the quote]\n?convert=true [Saves and converts the quote to an invoice]\n?save_default_footer=true [Saves the current footer as the default footer]\n?save_default_terms=true [Saves the current terms as the default terms]\n\n```\n',
      operationId: 'storeQuote',
      responses: {
        '200': {
          description: 'Returns the saved Quote object',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(QuoteSchema) })),
              ),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        '429': _429Response,
        '5XX': { description: 'Server error' },
        default: DefaultResponse,
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(QuoteRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/quotes/:id',
    describeRoute({
      tags: ['quotes'],
      summary: 'Show quote',
      description: '## GET /api/v1/quotes/{id}\n\nDisplays an Quote by id\n',
      operationId: 'showQuote',
      responses: {
        '200': {
          description: 'Returns the Quote object',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(QuoteSchema) })),
              ),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        '429': _429Response,
        '5XX': { description: 'Server error' },
        default: DefaultResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    validator(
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
    describeRoute({
      tags: ['quotes'],
      summary: 'Update quote',
      description:
        '## PUT /api/v1/quotes/{id}\n\nHandles the updating of an Quote by id.\n\nTriggered actions are available when updating or creating an quote.\n\nThese are query parameters that can be chained in order to perform additional actions on the entity, these include:\n\n```\n?send_email=true [Saves and sends the quote]\n?mark_sent=true [Saves and marks the quote as sent]\n?approve=true [Saves and approves the quote]\n?convert=true [Saves and converts the quote to an invoice]\n?save_default_footer=true [Saves the current footer as the default footer]\n?save_default_terms=true [Saves the current terms as the default terms]\n\n```\n',
      operationId: 'updateQuote',
      responses: {
        '200': {
          description: 'Returns the Quote object',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(QuoteSchema) })),
              ),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        '429': _429Response,
        '5XX': { description: 'Server error' },
        default: DefaultResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(QuoteRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/quotes/:id',
    describeRoute({
      tags: ['quotes'],
      summary: 'Delete quote',
      description: '## DELETE /api/v1/quotes/{id}\n\nHandles the deletion of an Quote by id.\n',
      operationId: 'deleteQuote',
      responses: {
        '200': {
          description: 'Returns a HTTP status',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(QuoteSchema) })),
              ),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        '429': _429Response,
        '5XX': { description: 'Server error' },
        default: DefaultResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    validator(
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
    describeRoute({
      tags: ['quotes'],
      summary: 'Edit quote',
      description: '## GET /api/v1/quotes/{id}/edit\n\nDisplays an Quote by id for editting\n',
      operationId: 'editQuote',
      responses: {
        '200': {
          description: 'Returns the Quote object',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(QuoteSchema) })),
              ),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        '429': _429Response,
        '5XX': { description: 'Server error' },
        default: DefaultResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    validator(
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
    describeRoute({
      tags: ['quotes'],
      summary: 'Blank quote',
      description: '## GET /api/v1/quotes/create\n\nReturns a blank object with default values\n',
      operationId: 'getQuotesCreate',
      responses: {
        '200': {
          description: 'A blank Quote object',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(QuoteSchema) })),
              ),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        '429': _429Response,
        '5XX': { description: 'Server error' },
        default: DefaultResponse,
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    validator(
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
    describeRoute({
      tags: ['quotes'],
      summary: 'Bulk quote actions',
      description: '## POST /api/v1/quotes/bulk\n\nPerforms bulk actions on an array of quotes\n',
      operationId: 'bulkQuotes',
      responses: {
        '200': {
          description: 'The Quote response',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.optionalKey(Schema.Array(QuoteSchema)) }),
                ),
              ),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        '429': _429Response,
        '5XX': { description: 'Server error' },
        default: DefaultResponse,
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['user'] })),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    validator(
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
    describeRoute({
      deprecated: true,
      tags: ['quotes'],
      summary: 'Performs a custom action on an Quote',
      description:
        'Performs a custom action on an Quote.\n\n    The current range of actions are as follows\n    - clone_to_quote\n    - history\n    - delivery_note\n    - mark_paid\n    - download\n    - archive\n    - delete\n    - convert\n    - convert_to_invoice\n    - email',
      operationId: 'actionQuote',
      responses: {
        '200': {
          description: 'Returns the Quote object',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(QuoteSchema) })),
              ),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        '429': _429Response,
        '5XX': { description: 'Server error' },
        default: DefaultResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, action: Schema.String })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    validator(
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
    describeRoute({
      tags: ['quotes'],
      summary: 'Download quote PDF',
      description: 'Downloads a specific quote',
      operationId: 'downloadQuote',
      responses: {
        '200': {
          description: 'Returns the quote pdf',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/pdf': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.instanceOf(File))),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        '429': _429Response,
        '5XX': { description: 'Server error' },
        default: DefaultResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ invitation_key: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    validator(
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
    describeRoute({
      tags: ['quotes'],
      summary: 'Upload a quote document',
      description: 'Handles the uploading of a document to a quote',
      operationId: 'uploadQuote',
      responses: {
        '200': {
          description: 'Returns the Quote object',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(QuoteSchema) })),
              ),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        '429': _429Response,
        '5XX': { description: 'Server error' },
        default: DefaultResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    validator(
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
    describeRoute({
      tags: ['invoices'],
      summary: 'List invoices',
      description:
        '##  GET /api/v1/invoices\n\nLists invoices with the option to chain multiple query parameters allowing fine grained filtering of the list.  \n',
      operationId: 'getInvoices',
      responses: {
        '200': {
          description: 'A list of invoices',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    data: Schema.optionalKey(Schema.Array(InvoiceSchema)),
                    meta: Schema.optionalKey(MetaSchema),
                  }),
                ),
              ),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        '429': _429Response,
        '5XX': { description: 'Server error' },
        default: DefaultResponse,
      },
    }),
    validator(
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
    validator(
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
    describeRoute({
      tags: ['invoices'],
      summary: 'Create invoice',
      description:
        '## POST /api/v1/invoices\nCreates an invoice for a client.\n\nTriggered actions are available when updating or creating an invoice.\n\nThese are query parameters that can be chained in order to perform additional actions on the entity, these include:\n\n  ```\n  ?send_email=true [Saves and sends the invoice]\n  ?mark_sent=true [Saves and marks the invoice as sent]\n  ?paid=true [Saves and marks the invoice as paid]\n  ?amount_paid=100 [Saves and marks the invoice as paid with the given amount]\n  ?cancel=true [Saves and marks the invoice as cancelled]\n  ?save_default_footer=true [Saves the current footer as the default footer]\n  ?save_default_terms=true [Saves the current terms as the default terms]\n  ?retry_e_send=true [Saves and retries the e-send for the invoice]\n  ?redirect=https://example.com [Saves and redirects to the given url]\n  ```\n',
      operationId: 'storeInvoice',
      responses: {
        '200': {
          description: 'Returns the saved invoice entity',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.optionalKey(InvoiceSchema) }),
                ),
              ),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        '429': _429Response,
        '5XX': { description: 'Server error' },
        default: DefaultResponse,
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(InvoiceRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/invoices/:id',
    describeRoute({
      tags: ['invoices'],
      summary: 'Show invoice',
      description: '## GET /api/v1/invoices/{id}\n\nDisplays an invoice by id\n',
      operationId: 'showInvoice',
      responses: {
        '200': {
          description: 'Returns the invoice object',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.optionalKey(InvoiceSchema) }),
                ),
              ),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        '429': _429Response,
        '5XX': { description: 'Server error' },
        default: DefaultResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    validator(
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
    describeRoute({
      tags: ['invoices'],
      summary: 'Update invoice',
      description:
        '## PUT /api/v1/invoices/{id}\nHandles the updating of an invoice by id.\n\nTriggered actions are available when updating or creating an invoice.  \nThese are query parameters that can be chained in order to perform additional actions on the entity, these include:\n\n  ```\n  ?send_email=true [Saves and sends the invoice]\n  ?mark_sent=true [Saves and marks the invoice as sent]\n  ?paid=true [Saves and marks the invoice as paid]\n  ?amount_paid=100 [Saves and marks the invoice as paid with the given amount]\n  ?cancel=true [Saves and marks the invoice as cancelled]\n  ?save_default_footer=true [Saves the current footer as the default footer]\n  ?save_default_terms=true [Saves the current terms as the default terms]\n  ?retry_e_send=true [Saves and retries the e-send for the invoice]\n  ?redirect=https://example.com [Saves and redirects to the given url]\n  ```\n',
      operationId: 'updateInvoice',
      responses: {
        '200': {
          description: 'Returns the invoice object',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.optionalKey(InvoiceSchema) }),
                ),
              ),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        '429': _429Response,
        '5XX': { description: 'Server error' },
        default: DefaultResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(InvoiceRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/invoices/:id',
    describeRoute({
      tags: ['invoices'],
      summary: 'Delete invoice',
      description: '## DELETE /api/v1/invoices/{id}\n\nHandles the deletion of an invoice by id.\n',
      operationId: 'deleteInvoice',
      responses: {
        '200': {
          description: 'Returns a HTTP status',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.optionalKey(InvoiceSchema) }),
                ),
              ),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        '429': _429Response,
        '5XX': { description: 'Server error' },
        default: DefaultResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    validator(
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
    describeRoute({
      tags: ['invoices'],
      summary: 'Edit invoice',
      description: '## GET /api/v1/invoices/{id}/edit\n\nDisplays an invoice by id for editting\n',
      operationId: 'editInvoice',
      responses: {
        '200': {
          description: 'Returns the invoice object',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.optionalKey(InvoiceSchema) }),
                ),
              ),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        '429': _429Response,
        '5XX': { description: 'Server error' },
        default: DefaultResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    validator(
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
    '/api/v1/invoices/create',
    describeRoute({
      operationId: 'getInvoiceCreate',
      tags: ['invoices'],
      summary: 'Blank invoice',
      description: '## GET /api/v1/invoices/create\n\nReturns a blank object with default values\n',
      responses: {
        '200': {
          description: 'A blank invoice object',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.optionalKey(InvoiceSchema) }),
                ),
              ),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        '429': _429Response,
        '5XX': { description: 'Server error' },
        default: DefaultResponse,
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/invoices/bulk',
    describeRoute({
      tags: ['invoices'],
      summary: 'Bulk invoice actions',
      description:
        '## POST /api/v1/invoices/bulk\n\nThere are multiple actions that are available including:  \n',
      operationId: 'bulkInvoices',
      responses: {
        '200': {
          description: 'The Bulk Action response',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.optionalKey(Schema.Array(InvoiceSchema)) }),
                ),
              ),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        '429': _429Response,
        '5XX': { description: 'Server error' },
        default: DefaultResponse,
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['user'] })),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    validator(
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
    describeRoute({
      deprecated: true,
      tags: ['invoices'],
      summary: 'Custom invoice action',
      description:
        'Performs a custom action on an invoice.  \nThe current range of actions are as follows  \n- clone_to_invoice  \n- clone_to_quote  \n- history  \n- delivery_note  \n- mark_paid  \n- download  \n- archive  \n- delete  \n- email  \n',
      operationId: 'actionInvoice',
      responses: {
        '200': {
          description: 'Returns the invoice object',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.optionalKey(InvoiceSchema) }),
                ),
              ),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        '429': _429Response,
        '5XX': { description: 'Server error' },
        default: DefaultResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, action: Schema.String })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    validator(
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
    describeRoute({
      operationId: 'downloadInvoiceByInvitation',
      tags: ['invoices'],
      summary: 'Download invoice PDF',
      description:
        "## GET /api/v1/invoice/{invitation_key}/download\n\nDownloads the invoice PDF by an invitation key: the key in the link a client contact receives.\nTo download by the invoice's hashed id, use /api/v1/invoices/{id}/download.\n",
      responses: {
        '200': {
          description: 'Returns the invoice pdf',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/pdf': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.instanceOf(File))),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        '429': _429Response,
        '5XX': { description: 'Server error' },
        default: DefaultResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ invitation_key: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    validator(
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
    describeRoute({
      operationId: 'downloadInvoice',
      tags: ['invoices'],
      summary: 'Download invoice PDF by id',
      description:
        "## GET /api/v1/invoices/{id}/download\n\nDownloads the invoice PDF by the invoice's hashed id.\nTo download with the invitation key from a client contact's link instead, use /api/v1/invoice/{invitation_key}/download.\n",
      responses: {
        '200': {
          description: 'Returns the invoice pdf',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/pdf': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.instanceOf(File))),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '404': { description: 'No invoice with this id' },
        '429': _429Response,
        '5XX': { description: 'Server error' },
        default: DefaultResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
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
    describeRoute({
      operationId: 'getInvoiceDeliveryNote',
      tags: ['invoices'],
      summary: 'Download delivery note',
      description:
        '## GET /api/v1/invoices/{id}/delivery_note\n\nDownloads a specific invoice delivery notes\n',
      responses: {
        '200': {
          description: 'Returns the invoice delivery note pdf',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/pdf': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.instanceOf(File))),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        '429': _429Response,
        '5XX': { description: 'Server error' },
        default: DefaultResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    validator(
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
    describeRoute({
      operationId: 'uploadInvoiceDocument',
      tags: ['invoices'],
      summary: 'Add invoice document',
      description:
        '## POST /api/v1/invoices/{id}/upload\n\nHandles the uploading of a document to a invoice\n',
      responses: {
        '200': {
          description: 'Returns the Invoice object',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.optionalKey(InvoiceSchema) }),
                ),
              ),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        '429': _429Response,
        '5XX': { description: 'Server error' },
        default: DefaultResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    validator(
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
    describeRoute({
      tags: ['invoices'],
      summary: 'Create an invoice payment schedule',
      description:
        'Creates a payment schedule for the invoice from the schedule in the request body, and returns the invoice. Requires edit access to the invoice. Creates a payment scheduler using the existing scheduler repository.',
      operationId: 'setInvoicePaymentSchedule',
      responses: {
        '200': {
          description: 'Payment schedule',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.optionalKey(InvoiceSchema) }),
                ),
              ),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        default: DefaultResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ invoice: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(InvoicePaymentScheduleRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/invoices/:invoice/payment_schedule',
    describeRoute({
      tags: ['invoices'],
      summary: 'Delete an invoice payment schedule',
      description:
        'Requires edit access to the invoice. Deletes its payment scheduler and resets partial payment fields.',
      operationId: 'deleteInvoicePaymentSchedule',
      responses: {
        '200': {
          description: 'Successful response.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.optionalKey(InvoiceSchema) }),
                ),
              ),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ invoice: Schema.String }))),
    validator(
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
    describeRoute({
      tags: ['invoices'],
      summary: 'Recalculate company invoice reminders',
      description:
        'Queues a job that recalculates the next reminder date of every open invoice of the company. Administrator only. Dispatches the existing reminder update job for the authenticated company.',
      operationId: 'updateInvoiceReminders',
      responses: {
        '200': {
          description: 'Update reminders',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
                ),
              ),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        default: DefaultResponse,
      },
    }),
    validator(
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
    describeRoute({
      tags: ['projects'],
      summary: 'List projects',
      description: 'Lists projects',
      operationId: 'getProjects',
      responses: {
        '200': {
          description: 'A list of projects',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    data: Schema.optionalKey(Schema.Array(ProjectSchema)),
                    meta: Schema.optionalKey(MetaSchema),
                  }),
                ),
              ),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        '429': _429Response,
        '5XX': { description: 'Server error' },
        default: DefaultResponse,
      },
    }),
    validator(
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
    validator(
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
    describeRoute({
      tags: ['projects'],
      summary: 'Create project',
      description: 'Adds an project to a company',
      operationId: 'storeProject',
      responses: {
        '200': {
          description: 'Returns the saved project object',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.optionalKey(ProjectSchema) }),
                ),
              ),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        '429': _429Response,
        '5XX': { description: 'Server error' },
        default: DefaultResponse,
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(ProjectRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/projects/:id',
    describeRoute({
      tags: ['projects'],
      summary: 'Show project',
      description: 'Displays a project by id',
      operationId: 'showProject',
      responses: {
        '200': {
          description: 'Returns the expense object',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.optionalKey(ProjectSchema) }),
                ),
              ),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        '429': _429Response,
        '5XX': { description: 'Server error' },
        default: DefaultResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    validator(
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
    describeRoute({
      tags: ['projects'],
      summary: 'Update project',
      description: 'Handles the updating of a project by id',
      operationId: 'updateProject',
      responses: {
        '200': {
          description: 'Returns the project object',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.optionalKey(ProjectSchema) }),
                ),
              ),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        '429': _429Response,
        '5XX': { description: 'Server error' },
        default: DefaultResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(ProjectRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/projects/:id',
    describeRoute({
      tags: ['projects'],
      summary: 'Delete project',
      description: 'Handles the deletion of a project by id',
      operationId: 'deleteProject',
      responses: {
        '200': {
          description: 'Returns a HTTP status',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.optionalKey(ProjectSchema) }),
                ),
              ),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        '429': _429Response,
        '5XX': { description: 'Server error' },
        default: DefaultResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    validator(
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
    describeRoute({
      tags: ['projects'],
      summary: 'Edit project',
      description: 'Displays a project by id',
      operationId: 'editProject',
      responses: {
        '200': {
          description: 'Returns the project object',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.optionalKey(ProjectSchema) }),
                ),
              ),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        '429': _429Response,
        '5XX': { description: 'Server error' },
        default: DefaultResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    validator(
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
    describeRoute({
      tags: ['projects'],
      summary: 'Blank project',
      description: 'Returns a blank object with default values',
      operationId: 'getProjectsCreate',
      responses: {
        '200': {
          description: 'A blank project object',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.optionalKey(ProjectSchema) }),
                ),
              ),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        '429': _429Response,
        '5XX': { description: 'Server error' },
        default: DefaultResponse,
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    validator(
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
    describeRoute({
      tags: ['projects'],
      summary: 'Bulk project actions',
      description: '',
      operationId: 'bulkProjects',
      responses: {
        '200': {
          description: 'The Project User response',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.optionalKey(Schema.Array(ProjectSchema)) }),
                ),
              ),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        '429': _429Response,
        '5XX': { description: 'Server error' },
        default: DefaultResponse,
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['user'] })),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(GenericBulkActionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/projects/:id/upload',
    describeRoute({
      tags: ['projects'],
      summary: 'Uploads a project document',
      description: 'Handles the uploading of a document to a project',
      operationId: 'uploadProject',
      responses: {
        '200': {
          description: 'Returns the Project object',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.optionalKey(ProjectSchema) }),
                ),
              ),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        '429': _429Response,
        '5XX': { description: 'Server error' },
        default: DefaultResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    validator(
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
    describeRoute({
      tags: ['vendors'],
      summary: 'List vendors',
      description:
        'Lists vendors, search and filters allow fine grained lists to be generated.\n\n    Query parameters can be added to performed more fine grained filtering of the vendors, these are handled by the VendorFilters class which defines the methods available',
      operationId: 'getVendors',
      responses: {
        '200': {
          description: 'A list of vendors',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    data: Schema.optionalKey(Schema.Array(VendorSchema)),
                    meta: Schema.optionalKey(MetaSchema),
                  }),
                ),
              ),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        '429': _429Response,
        '5XX': { description: 'Server error' },
        default: DefaultResponse,
      },
    }),
    validator(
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
    validator(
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
    describeRoute({
      tags: ['vendors'],
      summary: 'Create vendor',
      description: 'Adds a vendor to a company',
      operationId: 'storeVendor',
      responses: {
        '200': {
          description: 'Returns the saved vendor object',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.optionalKey(VendorSchema) }),
                ),
              ),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        '429': _429Response,
        '5XX': { description: 'Server error' },
        default: DefaultResponse,
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(VendorRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/vendors/:id',
    describeRoute({
      tags: ['vendors'],
      summary: 'Show vendor',
      description: 'Displays a vendor by id',
      operationId: 'showVendor',
      responses: {
        '200': {
          description: 'Returns the vendor object',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.optionalKey(VendorSchema) }),
                ),
              ),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        '429': _429Response,
        '5XX': { description: 'Server error' },
        default: DefaultResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    validator(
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
    describeRoute({
      tags: ['vendors'],
      summary: 'Update vendor',
      description: 'Handles the updating of a vendor by id',
      operationId: 'updateVendor',
      responses: {
        '200': {
          description: 'Returns the vendor object',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.optionalKey(VendorSchema) }),
                ),
              ),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        '429': _429Response,
        '5XX': { description: 'Server error' },
        default: DefaultResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(VendorRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/vendors/:id',
    describeRoute({
      tags: ['vendors'],
      summary: 'Delete vendor',
      description: 'Handles the deletion of a vendor by id',
      operationId: 'deleteVendor',
      responses: {
        '200': {
          description: 'Returns a HTTP status',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.optionalKey(VendorSchema) }),
                ),
              ),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        '429': _429Response,
        '5XX': { description: 'Server error' },
        default: DefaultResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    validator(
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
    describeRoute({
      tags: ['vendors'],
      summary: 'Edit vendor',
      description: 'Displays a vendor by id',
      operationId: 'editVendor',
      responses: {
        '200': {
          description: 'Returns the vendor object',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.optionalKey(VendorSchema) }),
                ),
              ),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        '429': _429Response,
        '5XX': { description: 'Server error' },
        default: DefaultResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    validator(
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
    describeRoute({
      tags: ['vendors'],
      summary: 'Blank vendor',
      description: 'Returns a blank vendor with default values',
      operationId: 'getVendorsCreate',
      responses: {
        '200': {
          description: 'A blank vendor object',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.optionalKey(VendorSchema) }),
                ),
              ),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        '429': _429Response,
        '5XX': { description: 'Server error' },
        default: DefaultResponse,
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    validator(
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
    describeRoute({
      tags: ['vendors'],
      summary: 'Bulk vendor actions',
      description: '',
      operationId: 'bulkVendors',
      responses: {
        '200': {
          description: 'The Vendor User response',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.optionalKey(Schema.Array(VendorSchema)) }),
                ),
              ),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        '429': _429Response,
        '5XX': { description: 'Server error' },
        default: DefaultResponse,
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['user'] })),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(GenericBulkActionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/vendors/:id/upload',
    describeRoute({
      tags: ['vendors'],
      summary: 'Uploads a vendor document',
      description: 'Handles the uploading of a document to a vendor',
      operationId: 'uploadVendor',
      responses: {
        '200': {
          description: 'Returns the Vendor object',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.optionalKey(VendorSchema) }),
                ),
              ),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        '429': _429Response,
        '5XX': { description: 'Server error' },
        default: DefaultResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    validator(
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
    describeRoute({
      tags: ['payments'],
      summary: 'List payments',
      description:
        'Lists payments, search and filters allow fine grained lists to be generated.\n\n        Query parameters can be added to performed more fine grained filtering of the payments, these are handled by the PaymentFilters class which defines the methods available',
      operationId: 'getPayments',
      responses: {
        '200': {
          description: 'A list of payments',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    data: Schema.optionalKey(Schema.Array(PaymentSchema)),
                    meta: Schema.optionalKey(MetaSchema),
                  }),
                ),
              ),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        '429': _429Response,
        '5XX': { description: 'Server error' },
        default: DefaultResponse,
      },
    }),
    validator(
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
    validator(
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
    describeRoute({
      tags: ['payments'],
      summary: 'Create payment',
      description: 'Adds an Payment to the system',
      operationId: 'storePayment',
      responses: {
        '200': {
          description: 'Returns the saved Payment object',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.optionalKey(PaymentSchema) }),
                ),
              ),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        '429': _429Response,
        '5XX': { description: 'Server error' },
        default: DefaultResponse,
      },
    }),
    validator(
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
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(PaymentRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/payments/:id',
    describeRoute({
      tags: ['payments'],
      summary: 'Show payment',
      description: 'Displays an Payment by id',
      operationId: 'showPayment',
      responses: {
        '200': {
          description: 'Returns the Payment object',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.optionalKey(PaymentSchema) }),
                ),
              ),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        '429': _429Response,
        '5XX': { description: 'Server error' },
        default: DefaultResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    validator(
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
    describeRoute({
      tags: ['payments'],
      summary: 'Update payment',
      description: 'Handles the updating of an Payment by id',
      operationId: 'updatePayment',
      responses: {
        '200': {
          description: 'Returns the Payment object',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.optionalKey(PaymentSchema) }),
                ),
              ),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        '429': _429Response,
        '5XX': { description: 'Server error' },
        default: DefaultResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(PaymentRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/payments/:id',
    describeRoute({
      tags: ['payments'],
      summary: 'Delete payment',
      description: 'Handles the deletion of an Payment by id',
      operationId: 'deletePayment',
      responses: {
        '200': {
          description: 'Returns a HTTP status',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.optionalKey(PaymentSchema) }),
                ),
              ),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        '429': _429Response,
        '5XX': { description: 'Server error' },
        default: DefaultResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    validator(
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
    describeRoute({
      tags: ['payments'],
      summary: 'Edit payment',
      description: 'Displays an Payment by id',
      operationId: 'editPayment',
      responses: {
        '200': {
          description: 'Returns the Payment object',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.optionalKey(PaymentSchema) }),
                ),
              ),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        '429': _429Response,
        '5XX': { description: 'Server error' },
        default: DefaultResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    validator(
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
    describeRoute({
      tags: ['payments'],
      summary: 'Blank payment',
      description: 'Returns a blank object with default values',
      operationId: 'getPaymentsCreate',
      responses: {
        '200': {
          description: 'A blank Payment object',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.optionalKey(PaymentSchema) }),
                ),
              ),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        '429': _429Response,
        '5XX': { description: 'Server error' },
        default: DefaultResponse,
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    validator(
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
    describeRoute({
      tags: ['payments'],
      summary: 'Refund payment',
      description: 'Adds an Refund to the system',
      operationId: 'storeRefund',
      responses: {
        '200': {
          description: 'Returns the saved Payment object',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.optionalKey(PaymentSchema) }),
                ),
              ),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        '429': _429Response,
        '5XX': { description: 'Server error' },
        default: DefaultResponse,
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(PaymentSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/payments/bulk',
    describeRoute({
      tags: ['payments'],
      summary: 'Bulk payment actions',
      description: '',
      operationId: 'bulkPayments',
      responses: {
        '200': {
          description: 'The Payment response',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.optionalKey(Schema.Array(PaymentSchema)) }),
                ),
              ),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        '429': _429Response,
        '5XX': { description: 'Server error' },
        default: DefaultResponse,
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['user'] })),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(GenericBulkActionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/payments/:id/upload',
    describeRoute({
      tags: ['payments'],
      summary: 'Upload a payment document',
      description: 'Handles the uploading of a document to a payment',
      operationId: 'uploadPayment',
      responses: {
        '200': {
          description: 'Returns the Payment object',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.optionalKey(PaymentSchema) }),
                ),
              ),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        '429': _429Response,
        '5XX': { description: 'Server error' },
        default: DefaultResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    validator(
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
    describeRoute({
      tags: ['emails'],
      summary: 'Get client email history',
      description: 'Read-only POST. Requires view access to the client.',
      operationId: 'getClientEmailHistory',
      responses: {
        '200': {
          description: 'Successful response.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(Schema.Struct({})))),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ client: Schema.String }))),
    validator(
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
    describeRoute({
      tags: ['emails'],
      summary: 'Get entity email history',
      description: 'Read-only POST. The entity must belong to the authenticated company.',
      operationId: 'getEntityEmailHistory',
      responses: {
        '200': {
          description: 'Successful response.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(Schema.Struct({})))),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
      },
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(EntityEmailHistoryRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/clients',
    describeRoute({
      tags: ['clients'],
      summary: 'List clients\n',
      description:
        '###  GET /api/v1/clients  \nWhen retrieving a list of clients you can also chain query parameters in order to filter the dataset that is returned. For example, you can send a request to the following URL to retrieve clients that have a balance greater than 1000\n  \n```\n/api/v1/clients?balance=gt:1000\n``` \n\nYou can also sort the results by adding a sort parameter. The following example will sort the results by the client name in descending order\n\n```\n/api/v1/clients?sort=name|desc\n```\n\nYou can also combine multiple filters together. The following example will return clients that have a balance greater than 1000 and are not deleted and have a name that starts with "Bob"\n\n```\n/api/v1/clients?balance=gt:1000&name=Bob\n```\n\nIf you wish to retrieve child relations, you can also combine the query parameter `?include=` with a comma separated list of relationships\n\n```\n/api/v1/clients?include=activities,ledger,system_logs\'\n```\n\nThe per_page and page variables allow pagination of the list of clients. The following example will return the second page of clients with 15 clients per page\n\n```\n/api/v1/clients?per_page=15&page=2\n```\n\nThe default per_page value is 20.\n',
      operationId: 'getClients',
      responses: {
        '200': {
          description: 'A list of clients',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    data: Schema.optionalKey(Schema.Array(ClientSchema)),
                    meta: Schema.optionalKey(MetaSchema),
                  }),
                ),
              ),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        '429': _429Response,
        default: DefaultResponse,
      },
    }),
    validator(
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
    validator(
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
    describeRoute({
      tags: ['clients'],
      summary: 'Create client',
      description:
        '\n##  POST /api/v1/clients  \nAdds a client to a company\n  \n> 🚨 Important    \nWhen creating (or updating) a client you must include the child contacts with all mutating requests. Client contacts cannot be modified in isolation.\n',
      operationId: 'storeClient',
      responses: {
        '200': {
          description: 'Returns the saved client object',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.optionalKey(ClientSchema) }),
                ),
              ),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        '429': _429Response,
        default: DefaultResponse,
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['user'] })),
          include: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(ClientRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/clients/:id',
    describeRoute({
      tags: ['clients'],
      summary: 'Show client',
      description: '##  GET /api/v1/clients/{id}\n\nDisplays a client by id\n',
      operationId: 'showClient',
      responses: {
        '200': {
          description: 'Returns the client object',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.optionalKey(ClientSchema) }),
                ),
              ),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        '429': _429Response,
        default: DefaultResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['user'] })),
          include: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator(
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
    describeRoute({
      tags: ['clients'],
      summary: 'Update client',
      description:
        '##  PUT /api/v1/clients/{id}\n\nHandles the updating of a client by id\n\n> 🚨 Important    \nWhen creating (or updating) a client you must include the child contacts with all mutating requests. Client contacts cannot be modified in isolation.\n',
      operationId: 'updateClient',
      responses: {
        '200': {
          description: 'Returns the client object',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.optionalKey(ClientSchema) }),
                ),
              ),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        '429': _429Response,
        default: DefaultResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['user'] })),
          include: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(ClientRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/clients/:id',
    describeRoute({
      tags: ['clients'],
      summary: 'Delete client',
      description:
        '##  DELETE /api/v1/clients/{id}\n\nHandles the deletion of a client by id\n\n> ❗ Note\nDeleting a client does not purge the client from the system. The delete action will remove the clients data from all \nviews in the application but keep it on file in case it needs to be restored.\n\nA Client can be later restored reversing this action.  \n\nTo permanently wipe a client and all of their records from the system, use the [/purge route](/#tag/clients/POST/api/v1/clients/{id}/purge)\n',
      operationId: 'deleteClient',
      responses: {
        '200': {
          description: 'Returns a HTTP status',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.optionalKey(ClientSchema) }),
                ),
              ),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        '429': _429Response,
        default: DefaultResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['user'] })),
          include: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator(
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
    describeRoute({
      tags: ['clients'],
      summary: 'Edit Client',
      description:
        '##  GET /api/v1/clients/{id}/edit\nDisplays a client by id, essentially an alias of the show route\n',
      operationId: 'editClient',
      responses: {
        '200': {
          description: 'Returns the client object',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.optionalKey(ClientSchema) }),
                ),
              ),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        '429': _429Response,
        default: DefaultResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['user'] })),
          include: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator(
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
    describeRoute({
      tags: ['clients'],
      summary: 'Blank Client',
      description:
        '##  GET /api/v1/clients/create  \n\nReturns a blank object with default values\n',
      operationId: 'getClientsCreate',
      responses: {
        '200': {
          description: 'A blank client object',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.optionalKey(ClientSchema) }),
                ),
              ),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        '429': _429Response,
        default: DefaultResponse,
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['user'] })),
          include: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator(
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
    describeRoute({
      tags: ['clients'],
      summary: 'Bulk client actions',
      description:
        "##  POST /api/v1/clients/bulk\n\nBulk actions allow to make changes to multiple clients in a single request the following actions are supported\n\n- archive\n- restore\n- delete\n- template _requires template,template_id properties also_\n- assign_group _requires group_settings_id also_\n- bulk_update _requires column,new_value also_\n\nAll of these actions require an array of client ids to perform the requested action on ie.\n\n\"ids\":['id1','id2']\n\nactions such as template, assign_group and bulk_update also require additional properties to be passed in the request\n\n- template\n\nThe template bulk action allows the creation of a custom template using the provided template_id to be run against the array of clients provided.\n\n- assign_group\n\nAllows setting multiple clients to a single group\n\n- bulk_update\n\nAllows updating certain columns on the client model in bulk. the current list of supported columns that can be updated archived_at:\n\n- public_notes\n- industry_id\n- size_id\n- country_id\n- custom_value1\n- custom_value2\n- custom_value3\n- custom_value4\n",
      operationId: 'bulkClients',
      responses: {
        '200': {
          description: 'The Client list Response of the updated clients that were bulk updated',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.optionalKey(Schema.Array(ClientSchema)) }),
                ),
              ),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        '429': _429Response,
        default: DefaultResponse,
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['user'] })),
          include: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(GenericBulkActionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/clients/:id/upload',
    describeRoute({
      tags: ['clients'],
      summary: 'Add client document',
      description:
        '##  POST /api/v1/clients/{id}/upload\n\nHandles the uploading of a document to a client, please note due to a quirk in REST you will need to use a _method parameter with value of POST\n',
      operationId: 'uploadClient',
      responses: {
        '200': {
          description: 'Returns the client object',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.optionalKey(ClientSchema) }),
                ),
              ),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        '429': _429Response,
        default: DefaultResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['user'] })),
          include: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    validator(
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
    describeRoute({
      tags: ['clients'],
      summary: 'Purge client',
      description:
        '##  POST /api/v1/clients/{id}/purge\n\nHandles purging a client.\n\n> ❗ Note\nThis is a destructive action.\nThis action will remove all data associated with the client and cannot be undone.\n',
      operationId: 'purgeClient',
      responses: {
        '200': {
          description: 'Returns the client object',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
                ),
              ),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        '429': _429Response,
        default: DefaultResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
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
    describeRoute({
      tags: ['clients'],
      summary: 'Merge client',
      description:
        '##  POST /api/v1/clients/{id}/{mergeable_client_hashed_id}/merge\n\nHandles merging 2 clients\n\nThe id parameter is the client that will be the primary client after the merge has completed. \n\nThe mergeable_client_hashed_id is the client that will be merged into the primary client, this clients records will be updated and associated with the primary client.\n\n> 🚨 **Important**    \nThis action requires elevated permissions, please note the X-API-PASSWORD header requirements for this route.\n',
      operationId: 'mergeClient',
      responses: {
        '200': {
          description: 'Returns the client object',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        '429': _429Response,
        default: DefaultResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String, mergeable_client_hashed_id: Schema.String }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['user'] })),
          include: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator(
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
    describeRoute({
      tags: ['clients'],
      summary: 'Client statement PDF',
      description:
        '##  POST /api/v1/client_statement\n\nReturn a PDF of the client statement\n\nYou may also pass the query parameter `?send_email=true` to send the statement via email to the client.\n',
      operationId: 'clientStatement',
      responses: {
        '200': {
          description: 'Returns the client object',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/pdf': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.instanceOf(File))),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        '429': _429Response,
        '5XX': { description: 'Server error' },
        default: DefaultResponse,
      },
    }),
    validator(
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
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    validator(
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
    describeRoute({
      tags: ['clients'],
      summary: 'Removes email suppression of a user in the system',
      description:
        '##  POST /api/v1/reactivate_email/{bounce_id}\n\nEmails are suppressed by PostMark, when they receive a Hard bounce / Spam Complaint. This endpoint allows you to remove the suppression and send emails to the user again.\n',
      operationId: 'reactivateEmail',
      responses: {
        '200': {
          description: 'Success',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
        },
        '400': {
          description:
            'Postmark exception - generated if the suppression cannot be removed for any reason',
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        '429': _429Response,
        '5XX': { description: 'Server error' },
        default: DefaultResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ bounce_id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['user'] })),
          include: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator(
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
    describeRoute({
      tags: ['clients'],
      summary: 'Update tax data',
      description:
        '##  POST /api/v1/clients/{client}/updateTaxData\n\nUpdates the clients tax data - if their address has changed\n',
      operationId: 'updateClientTaxData',
      responses: {
        '200': {
          description: 'Success',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
        },
        '400': {
          description:
            'Postmark exception - generated if the suppression cannot be removed for any reason',
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        '429': _429Response,
        '5XX': { description: 'Server error' },
        default: DefaultResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ client: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['user'] })),
          include: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator(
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
    describeRoute({
      tags: ['clients'],
      summary: 'List client documents',
      description: 'Read-only POST. Requires view access to the client.',
      operationId: 'getClientDocuments',
      responses: {
        '200': {
          description: 'Successful response.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    data: Schema.optionalKey(Schema.Array(DocumentSchema)),
                    meta: Schema.optionalKey(MetaSchema),
                  }),
                ),
              ),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ client: Schema.String }))),
    validator(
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
    validator(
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
    describeRoute({
      tags: ['clients'],
      summary: 'Get resolved client settings map',
      description:
        'Returns the settings set on the client itself and the settings inherited only from its group, with their labels and values. Read-only POST. Requires view access to the client. Returns the effective settings map and its sources.',
      operationId: 'getClientSettingsMap',
      responses: {
        '200': {
          description: 'Client settings',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    group_settings: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
                    client_settings: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
                  }),
                ),
              ),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        default: DefaultResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ client: Schema.String }))),
    validator(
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
    describeRoute({
      tags: ['clients'],
      summary: 'Get cached client VAT status',
      description:
        'Requires view access to the client. A completed cached status is consumed by this request.',
      operationId: 'getClientVatStatus',
      responses: {
        '200': {
          description: 'Successful response.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ message: Schema.optionalKey(Schema.NullOr(Schema.String)) }),
                ),
              ),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ client: Schema.String }))),
    validator(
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
    describeRoute({
      tags: ['Purchase Orders'],
      summary: 'List purchase orders',
      description:
        'Lists purchase orders, search and filters allow fine grained lists to be generated.\n     *\n     *      Query parameters can be added to performed more fine grained filtering of the purchase orders, these are handled by the PurchaseOrderFilters class which defines the methods available',
      operationId: 'getPurchaseOrders',
      responses: {
        '200': {
          description: 'A list of purchase orders',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    data: Schema.optionalKey(Schema.Array(PurchaseOrderSchema)),
                    meta: Schema.optionalKey(MetaSchema),
                  }),
                ),
              ),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        '429': _429Response,
        '5XX': { description: 'Server error' },
        default: DefaultResponse,
      },
    }),
    validator(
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
    validator(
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
    describeRoute({
      tags: ['Purchase Orders'],
      summary: 'Create purchase order',
      description: 'Adds a purchase order to the system',
      operationId: 'storePurchaseOrder',
      responses: {
        '200': {
          description: 'Returns the saved purchase order object',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.optionalKey(PurchaseOrderSchema) }),
                ),
              ),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        '429': _429Response,
        '5XX': { description: 'Server error' },
        default: DefaultResponse,
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(PurchaseOrderRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/purchase_orders/:id',
    describeRoute({
      tags: ['Purchase Orders'],
      summary: 'Show purchase order',
      description: 'Displays an purchase order by id',
      operationId: 'showPurchaseOrder',
      responses: {
        '200': {
          description: 'Returns the purchase order object',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.optionalKey(PurchaseOrderSchema) }),
                ),
              ),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        '429': _429Response,
        '5XX': { description: 'Server error' },
        default: DefaultResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    validator(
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
    describeRoute({
      tags: ['Purchase Orders'],
      summary: 'Update purchase order',
      description: 'Handles the updating of a purchase order by id',
      operationId: 'updatePurchaseOrder',
      responses: {
        '200': {
          description: 'Returns the purchase order object',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.optionalKey(PurchaseOrderSchema) }),
                ),
              ),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        '429': _429Response,
        '5XX': { description: 'Server error' },
        default: DefaultResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(PurchaseOrderRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/purchase_orders/:id',
    describeRoute({
      tags: ['Purchase Orders'],
      summary: 'Delete purchase order',
      description: 'Handles the deletion of an purchase orders by id',
      operationId: 'deletePurchaseOrder',
      responses: {
        '200': {
          description: 'Returns a HTTP status',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.optionalKey(PurchaseOrderSchema) }),
                ),
              ),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        '429': _429Response,
        '5XX': { description: 'Server error' },
        default: DefaultResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    validator(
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
    describeRoute({
      tags: ['Purchase Orders'],
      summary: 'Edit purchase order',
      description: 'Displays an purchase order by id',
      operationId: 'editPurchaseOrder',
      responses: {
        '200': {
          description: 'Returns the purchase order object',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.optionalKey(PurchaseOrderSchema) }),
                ),
              ),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        '429': _429Response,
        '5XX': { description: 'Server error' },
        default: DefaultResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    validator(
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
    describeRoute({
      tags: ['Purchase Orders'],
      summary: 'Blank purchase order',
      description: 'Returns a blank object with default values',
      operationId: 'getPurchaseOrderCreate',
      responses: {
        '200': {
          description: 'A blank purchase order object',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.optionalKey(PurchaseOrderSchema) }),
                ),
              ),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        '429': _429Response,
        '5XX': { description: 'Server error' },
        default: DefaultResponse,
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    validator(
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
    describeRoute({
      tags: ['Purchase Orders'],
      summary: 'Bulk purchase order action',
      description: '',
      operationId: 'bulkPurchaseOrderss',
      responses: {
        '200': {
          description: 'The Bulk Action response',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.optionalKey(Schema.Array(PurchaseOrderSchema)) }),
                ),
              ),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        '429': _429Response,
        '5XX': { description: 'Server error' },
        default: DefaultResponse,
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['user'] })),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(GenericBulkActionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/purchase_orders/:id/:action',
    describeRoute({
      deprecated: true,
      tags: ['Purchase Orders'],
      summary: 'Custom purchase order actions',
      description:
        'Performs a custom action on an purchase order.\n     *\n     *        The current range of actions are as follows\n     *        - mark_paid\n     *        - download\n     *        - archive\n     *        - delete\n     *        - email',
      operationId: 'actionPurchaseOrder',
      responses: {
        '200': {
          description: 'Returns the purchase order object',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.optionalKey(PurchaseOrderSchema) }),
                ),
              ),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        '429': _429Response,
        '5XX': { description: 'Server error' },
        default: DefaultResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, action: Schema.String })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    validator(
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
    describeRoute({
      tags: ['Purchase Orders'],
      summary: 'Uploads a purchase order document',
      description: 'Handles the uploading of a document to a purchase_order',
      operationId: 'uploadPurchaseOrder',
      responses: {
        '200': {
          description: 'Returns the Purchase Order object',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.optionalKey(PurchaseOrderSchema) }),
                ),
              ),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        '429': _429Response,
        '5XX': { description: 'Server error' },
        default: DefaultResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    validator(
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
    describeRoute({
      tags: ['Purchase Orders'],
      summary: 'Download a purchase order PDF',
      description: 'Downloads a specific purchase order',
      operationId: 'downloadPurchaseOrder',
      responses: {
        '200': {
          description: 'Returns the Purchase Order pdf',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/pdf': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.instanceOf(File))),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        '429': _429Response,
        '5XX': { description: 'Server error' },
        default: DefaultResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ invitation_key: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    validator(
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
    describeRoute({
      tags: ['charts'],
      summary: 'Get dashboard chart summary',
      description:
        'Returns the invoice, outstanding, payment and expense series for the dashboard chart between start_date and end_date, per currency id and aggregated under key 999. Requires administrator access or view_dashboard permission. Results retain the current user visibility scope.',
      operationId: 'getChartSummary',
      responses: {
        '200': {
          description: 'Chart summary',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.StructWithRest(
                    Schema.Struct({
                      start_date: Schema.optionalKey(Schema.String),
                      end_date: Schema.optionalKey(Schema.String),
                    }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  ).check(
                    Schema.makeFilter((input) =>
                      Object.entries(input).every(
                        ([key, value]) =>
                          ['start_date', 'end_date'].includes(key) ||
                          Schema.is(Schema.toEncoded(Schema.Struct({})))(value),
                      ),
                    ),
                  ),
                ),
              ),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        default: DefaultResponse,
      },
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(ChartDateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/charts/entity_totals',
    describeRoute({
      tags: ['charts'],
      summary: 'Get entity totals',
      description:
        'Returns the amount and record count of an entity list per currency id. Archived and deleted records are excluded, as are records of archived or deleted clients and purchase orders of archived or deleted vendors. Results retain the current user visibility scope of the entity list. Client totals require permission to view client balances.',
      operationId: 'getChartEntityTotals',
      responses: {
        '200': {
          description: 'Entity totals keyed by currency id',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    data: Schema.optionalKey(
                      Schema.Record(
                        Schema.String,
                        Schema.Struct({
                          amount: Schema.optionalKey(
                            Schema.String.annotate({ jsonSchemaExamples: ['123.45'] }),
                          ),
                          count: Schema.optionalKey(
                            Schema.Number.check(Schema.isInt()).annotate({
                              jsonSchemaExamples: [3],
                            }),
                          ),
                        }),
                      ),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        default: DefaultResponse,
      },
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    validator(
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
    describeRoute({
      tags: ['charts'],
      summary: 'Get analytics summary',
      description:
        'Returns the time series for the analytics charts between start_date and end_date, per currency id and aggregated under key 999. Requires administrator access or view_dashboard permission. Results retain the current user visibility scope.',
      operationId: 'getAnalyticsSummary',
      responses: {
        '200': {
          description: 'Chart analytics summary',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.StructWithRest(
                    Schema.Struct({
                      start_date: Schema.optionalKey(Schema.String),
                      end_date: Schema.optionalKey(Schema.String),
                    }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  ).check(
                    Schema.makeFilter((input) =>
                      Object.entries(input).every(
                        ([key, value]) =>
                          ['start_date', 'end_date'].includes(key) ||
                          Schema.is(Schema.toEncoded(Schema.Struct({})))(value),
                      ),
                    ),
                  ),
                ),
              ),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        default: DefaultResponse,
      },
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(ChartDateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/charts/analytics_totals',
    describeRoute({
      tags: ['charts'],
      summary: 'Get analytics totals',
      description:
        'Returns the KPI totals for the analytics dashboard cards between start_date and end_date, per currency id and aggregated under key 999. Requires administrator access or view_dashboard permission. Results retain the current user visibility scope.',
      operationId: 'getAnalyticsTotals',
      responses: {
        '200': {
          description: 'Chart analytics totals',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.StructWithRest(
                    Schema.Struct({
                      currencies: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
                      start_date: Schema.optionalKey(Schema.String),
                      end_date: Schema.optionalKey(Schema.String),
                    }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  ).check(
                    Schema.makeFilter((input) =>
                      Object.entries(input).every(
                        ([key, value]) =>
                          ['currencies', 'start_date', 'end_date'].includes(key) ||
                          Schema.is(Schema.toEncoded(Schema.Struct({})))(value),
                      ),
                    ),
                  ),
                ),
              ),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        default: DefaultResponse,
      },
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(ChartDateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/charts/cashflow_forecast',
    describeRoute({
      tags: ['charts'],
      summary: 'Get cash flow forecast',
      description:
        'Returns the projected inflows and outflows between start_date and end_date, grouped by bucket_type (monthly by default). Requires administrator access or view_dashboard permission. Results retain the current user visibility scope.',
      operationId: 'getCashflowForecast',
      responses: {
        '200': {
          description: 'Chart cashflow forecast',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    start_date: Schema.optionalKey(Schema.String),
                    end_date: Schema.optionalKey(Schema.String),
                    bucket_type: Schema.optionalKey(Schema.String),
                    buckets: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          period: Schema.optionalKey(Schema.String),
                          period_start: Schema.optionalKey(Schema.String),
                          period_end: Schema.optionalKey(Schema.String),
                          inflows: Schema.optionalKey(Schema.Unknown),
                          outflows: Schema.optionalKey(Schema.Unknown),
                          net: Schema.optionalKey(Schema.Number),
                          weighted_net: Schema.optionalKey(Schema.Number),
                          confidence: Schema.optionalKey(Schema.Number),
                        }),
                      ),
                    ),
                    totals: Schema.optionalKey(
                      Schema.Struct({
                        total_inflows: Schema.optionalKey(Schema.Number),
                        weighted_inflows: Schema.optionalKey(Schema.Number),
                        total_outflows: Schema.optionalKey(Schema.Number),
                        net: Schema.optionalKey(Schema.Number),
                        weighted_net: Schema.optionalKey(Schema.Number),
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        default: DefaultResponse,
      },
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(ChartForecastRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/charts/client_payment_analytics',
    describeRoute({
      tags: ['charts'],
      summary: 'Get client payment analytics',
      description:
        'Returns payment scorecards per client, including a payment risk score. Requires administrator access or view_dashboard permission. Results retain the current user visibility scope.',
      operationId: 'getClientPaymentAnalytics',
      responses: {
        '200': {
          description: 'Chart client payment analytics',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    company_summary: Schema.optionalKey(
                      Schema.Struct({
                        avg_payment_days: Schema.optionalKey(Schema.Number),
                        stddev_payment_days: Schema.optionalKey(Schema.Number),
                        total_invoices: Schema.optionalKey(Schema.Number),
                        late_payment_ratio: Schema.optionalKey(Schema.Number),
                      }),
                    ),
                    thresholds: Schema.optionalKey(
                      Schema.Struct({
                        avg_days: Schema.optionalKey(
                          Schema.Struct({
                            green: Schema.optionalKey(Schema.Number),
                            yellow: Schema.optionalKey(Schema.Number),
                          }),
                        ),
                        stddev: Schema.optionalKey(
                          Schema.Struct({
                            green: Schema.optionalKey(Schema.Number),
                            yellow: Schema.optionalKey(Schema.Number),
                          }),
                        ),
                        late_rate: Schema.optionalKey(
                          Schema.Struct({
                            green: Schema.optionalKey(Schema.Number),
                            yellow: Schema.optionalKey(Schema.Number),
                          }),
                        ),
                        data_points: Schema.optionalKey(
                          Schema.Struct({
                            green: Schema.optionalKey(Schema.Number),
                            yellow: Schema.optionalKey(Schema.Number),
                          }),
                        ),
                      }),
                    ),
                    clients: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
                  }),
                ),
              ),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        default: DefaultResponse,
      },
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(ChartDateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/charts/project_analytics/:project',
    describeRoute({
      tags: ['charts'],
      summary: 'Get project analytics',
      description:
        'Returns the execution and financial datasets for the charts of a project. Draft invoices are included when include_drafts is true. Requires view access to an undeleted project. Results retain the current user visibility scope.',
      operationId: 'getProjectAnalytics',
      responses: {
        '200': {
          description: 'Chart project analytics',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    budget_summary: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          project_id: Schema.optionalKey(Schema.String),
                          project_name: Schema.optionalKey(Schema.String),
                          client_id: Schema.optionalKey(Schema.String),
                          budgeted_hours: Schema.optionalKey(Schema.Number),
                          current_hours: Schema.optionalKey(Schema.Number),
                          task_rate: Schema.optionalKey(Schema.Number),
                          due_date: Schema.optionalKey(Schema.NullOr(Schema.Unknown)),
                          total_tasks: Schema.optionalKey(Schema.Number),
                          invoiced_tasks: Schema.optionalKey(Schema.Number),
                          uninvoiced_tasks: Schema.optionalKey(Schema.Number),
                          running_tasks: Schema.optionalKey(Schema.Number),
                          utilization: Schema.optionalKey(Schema.Number),
                          hours_remaining: Schema.optionalKey(Schema.Number),
                          budgeted_amount: Schema.optionalKey(Schema.Number),
                          actual_amount: Schema.optionalKey(Schema.Number),
                          remaining_budget: Schema.optionalKey(Schema.Number),
                          budget_utilization: Schema.optionalKey(Schema.Number),
                          currency_id: Schema.optionalKey(Schema.String),
                        }),
                      ),
                    ),
                    budget_vs_actual: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          project_id: Schema.optionalKey(Schema.String),
                          project_name: Schema.optionalKey(Schema.String),
                          budgeted_amount: Schema.optionalKey(Schema.Number),
                          actual_amount: Schema.optionalKey(Schema.Number),
                          labor_value: Schema.optionalKey(Schema.Number),
                          expense_amount: Schema.optionalKey(Schema.Number),
                          remaining_budget: Schema.optionalKey(Schema.Number),
                          budget_utilization: Schema.optionalKey(Schema.Number),
                          currency_id: Schema.optionalKey(Schema.String),
                        }),
                      ),
                    ),
                    estimated_vs_logged_hours: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          project_id: Schema.optionalKey(Schema.String),
                          project_name: Schema.optionalKey(Schema.String),
                          estimated_hours: Schema.optionalKey(Schema.Number),
                          logged_hours: Schema.optionalKey(Schema.Number),
                          billable_hours: Schema.optionalKey(Schema.Number),
                          remaining_hours: Schema.optionalKey(Schema.Number),
                          task_estimated_hours: Schema.optionalKey(Schema.Number),
                          remaining_estimated_hours: Schema.optionalKey(Schema.Number),
                          unestimated_active_task_count: Schema.optionalKey(Schema.Number),
                          active_tasks_over_estimate_count: Schema.optionalKey(Schema.Number),
                          utilization: Schema.optionalKey(Schema.Number),
                        }),
                      ),
                    ),
                    invoice_progress: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          project_id: Schema.optionalKey(Schema.String),
                          project_name: Schema.optionalKey(Schema.String),
                          completion_percentage: Schema.optionalKey(Schema.Number),
                          work_value: Schema.optionalKey(Schema.Number),
                          invoiced_amount: Schema.optionalKey(Schema.Number),
                          paid_amount: Schema.optionalKey(Schema.Number),
                          outstanding_amount: Schema.optionalKey(Schema.Number),
                          unbilled_amount: Schema.optionalKey(Schema.Number),
                          invoice_progress: Schema.optionalKey(Schema.Number),
                          paid_progress: Schema.optionalKey(Schema.Number),
                          currency_id: Schema.optionalKey(Schema.String),
                        }),
                      ),
                    ),
                    forecast_completion: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          project_id: Schema.optionalKey(Schema.String),
                          project_name: Schema.optionalKey(Schema.String),
                          average_daily_velocity: Schema.optionalKey(Schema.Number),
                          remaining_hours: Schema.optionalKey(Schema.Number),
                          forecast_finish_date: Schema.optionalKey(Schema.String),
                          due_date: Schema.optionalKey(Schema.NullOr(Schema.Unknown)),
                          schedule_variance_days: Schema.optionalKey(Schema.NullOr(Schema.Unknown)),
                        }),
                      ),
                    ),
                    project_health: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          project_id: Schema.optionalKey(Schema.String),
                          project_name: Schema.optionalKey(Schema.String),
                          health_score: Schema.optionalKey(Schema.Number),
                          health_status: Schema.optionalKey(Schema.String),
                          indicators: Schema.optionalKey(Schema.Unknown),
                        }),
                      ),
                    ),
                    team_contribution: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          project_id: Schema.optionalKey(Schema.String),
                          project_name: Schema.optionalKey(Schema.String),
                          team_contribution: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
                        }),
                      ),
                    ),
                    time_distribution: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          project_id: Schema.optionalKey(Schema.String),
                          project_name: Schema.optionalKey(Schema.String),
                          time_distribution: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
                        }),
                      ),
                    ),
                    unbilled_hours: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          project_id: Schema.optionalKey(Schema.String),
                          project_name: Schema.optionalKey(Schema.String),
                          unbilled_hours: Schema.optionalKey(Schema.Number),
                          unbilled_amount: Schema.optionalKey(Schema.Number),
                          uninvoiced_tasks: Schema.optionalKey(Schema.Number),
                          currency_id: Schema.optionalKey(Schema.String),
                        }),
                      ),
                    ),
                    velocity_trend: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          project_id: Schema.optionalKey(Schema.String),
                          project_name: Schema.optionalKey(Schema.String),
                          velocity_trend: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
                        }),
                      ),
                    ),
                    timeline_variance: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          project_id: Schema.optionalKey(Schema.String),
                          project_name: Schema.optionalKey(Schema.String),
                          due_date: Schema.optionalKey(Schema.NullOr(Schema.Unknown)),
                          forecast_finish_date: Schema.optionalKey(Schema.String),
                          completion_percentage: Schema.optionalKey(Schema.Number),
                          ideal_progress_percentage: Schema.optionalKey(
                            Schema.NullOr(Schema.Unknown),
                          ),
                          schedule_variance_days: Schema.optionalKey(Schema.NullOr(Schema.Unknown)),
                        }),
                      ),
                    ),
                    expense_breakdown: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          project_id: Schema.optionalKey(Schema.String),
                          project_name: Schema.optionalKey(Schema.String),
                          expense_breakdown: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
                        }),
                      ),
                    ),
                    cumulative_spend: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          project_id: Schema.optionalKey(Schema.String),
                          project_name: Schema.optionalKey(Schema.String),
                          cumulative_spend: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
                        }),
                      ),
                    ),
                    profitability: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          project_id: Schema.optionalKey(Schema.String),
                          project_name: Schema.optionalKey(Schema.String),
                          client_id: Schema.optionalKey(Schema.String),
                          invoiced_amount: Schema.optionalKey(Schema.Number),
                          expense_amount: Schema.optionalKey(Schema.Number),
                          net_margin: Schema.optionalKey(Schema.Number),
                          margin_ratio: Schema.optionalKey(Schema.Number),
                          currency_id: Schema.optionalKey(Schema.String),
                        }),
                      ),
                    ),
                    metadata: Schema.optionalKey(
                      Schema.Struct({
                        project_count: Schema.optionalKey(Schema.Number),
                        include_drafts: Schema.optionalKey(Schema.Boolean),
                        generated_at: Schema.optionalKey(Schema.String),
                        can_view_financials: Schema.optionalKey(Schema.Boolean),
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        default: DefaultResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ project: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(ChartDateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/charts/project_burnup/:project',
    describeRoute({
      tags: ['charts'],
      summary: 'Get project burnup',
      description:
        'Returns the cumulative logged time, invoiced, paid and expense series of a project between start_date and end_date, grouped by bucket_type (daily by default). Requires view access to an undeleted project. Results retain the current user visibility scope.',
      operationId: 'getProjectBurnup',
      responses: {
        '200': {
          description: 'Chart project burnup',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    start_date: Schema.optionalKey(Schema.String),
                    end_date: Schema.optionalKey(Schema.String),
                    bucket_type: Schema.optionalKey(Schema.String),
                    project: Schema.optionalKey(
                      Schema.Struct({
                        id: Schema.optionalKey(Schema.String),
                        name: Schema.optionalKey(Schema.String),
                        client_id: Schema.optionalKey(Schema.String),
                        start_date: Schema.optionalKey(Schema.String),
                        due_date: Schema.optionalKey(Schema.NullOr(Schema.Unknown)),
                        budgeted_hours: Schema.optionalKey(Schema.Number),
                        task_estimated_hours: Schema.optionalKey(Schema.Number),
                        task_rate: Schema.optionalKey(Schema.Number),
                        budgeted_amount: Schema.optionalKey(Schema.Number),
                        currency_id: Schema.optionalKey(Schema.String),
                      }),
                    ),
                    markers: Schema.optionalKey(
                      Schema.Struct({
                        due_date: Schema.optionalKey(Schema.NullOr(Schema.Unknown)),
                        budgeted_hours: Schema.optionalKey(Schema.Number),
                        task_estimated_hours: Schema.optionalKey(Schema.Number),
                        budgeted_amount: Schema.optionalKey(Schema.Number),
                      }),
                    ),
                    series: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          period: Schema.optionalKey(Schema.String),
                          date: Schema.optionalKey(Schema.String),
                          period_start: Schema.optionalKey(Schema.String),
                          period_end: Schema.optionalKey(Schema.String),
                          logged_hours: Schema.optionalKey(Schema.Number),
                          billable_hours: Schema.optionalKey(Schema.Number),
                          task_value: Schema.optionalKey(Schema.Number),
                          invoiced_amount: Schema.optionalKey(Schema.Number),
                          paid_to_date: Schema.optionalKey(Schema.Number),
                          outstanding_amount: Schema.optionalKey(Schema.Number),
                          expense_amount: Schema.optionalKey(Schema.Number),
                          net_invoiced_amount: Schema.optionalKey(Schema.Number),
                          net_paid_amount: Schema.optionalKey(Schema.Number),
                          task_log_count: Schema.optionalKey(Schema.Number),
                          invoice_count: Schema.optionalKey(Schema.Number),
                          expense_count: Schema.optionalKey(Schema.Number),
                          cumulative_logged_hours: Schema.optionalKey(Schema.Number),
                          cumulative_billable_hours: Schema.optionalKey(Schema.Number),
                          cumulative_task_value: Schema.optionalKey(Schema.Number),
                          cumulative_invoiced_amount: Schema.optionalKey(Schema.Number),
                          cumulative_paid_to_date: Schema.optionalKey(Schema.Number),
                          cumulative_outstanding_amount: Schema.optionalKey(Schema.Number),
                          cumulative_expense_amount: Schema.optionalKey(Schema.Number),
                          cumulative_net_invoiced_amount: Schema.optionalKey(Schema.Number),
                          cumulative_net_paid_amount: Schema.optionalKey(Schema.Number),
                          budgeted_hours: Schema.optionalKey(Schema.Number),
                          task_estimated_hours: Schema.optionalKey(Schema.Number),
                          budgeted_amount: Schema.optionalKey(Schema.Number),
                          ideal_hours: Schema.optionalKey(Schema.Number),
                          ideal_amount: Schema.optionalKey(Schema.Number),
                        }),
                      ),
                    ),
                    totals: Schema.optionalKey(
                      Schema.Struct({
                        logged_hours: Schema.optionalKey(Schema.Number),
                        billable_hours: Schema.optionalKey(Schema.Number),
                        task_value: Schema.optionalKey(Schema.Number),
                        invoiced_amount: Schema.optionalKey(Schema.Number),
                        paid_to_date: Schema.optionalKey(Schema.Number),
                        outstanding_amount: Schema.optionalKey(Schema.Number),
                        expense_amount: Schema.optionalKey(Schema.Number),
                        net_invoiced_amount: Schema.optionalKey(Schema.Number),
                        net_paid_amount: Schema.optionalKey(Schema.Number),
                      }),
                    ),
                    metadata: Schema.optionalKey(
                      Schema.Struct({
                        can_view_financials: Schema.optionalKey(Schema.Boolean),
                        unestimated_task_count: Schema.optionalKey(Schema.Number),
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        default: DefaultResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ project: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(ProjectBurnupRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/products',
    describeRoute({
      tags: ['products'],
      summary: 'List products',
      description:
        '##  GET /api/v1/products\nLists products within your company.\n\nYou can search and filter the result set using query parameters. These can be chained together allowing fine grained lists to be generated.    \n',
      operationId: 'getProducts',
      responses: {
        '200': {
          description: 'A list of products',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    data: Schema.optionalKey(Schema.Array(ProductSchema)),
                    meta: Schema.optionalKey(MetaSchema),
                  }),
                ),
              ),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        '429': _429Response,
        '5XX': { description: 'Server error' },
        default: DefaultResponse,
      },
    }),
    validator(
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
    validator(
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
    describeRoute({
      tags: ['products'],
      summary: 'Create Product',
      description: '##  POST /api/v1/products\nAdds a product to a company\n',
      operationId: 'storeProduct',
      responses: {
        '200': {
          description: 'Returns the saved product object',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.optionalKey(ProductSchema) }),
                ),
              ),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        '429': _429Response,
        '5XX': { description: 'Server error' },
        default: DefaultResponse,
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(ProductRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/products/:id',
    describeRoute({
      tags: ['products'],
      summary: 'Show product',
      description: '##  GET /api/v1/products/{id}\nDisplays a product by id\n',
      operationId: 'showProduct',
      responses: {
        '200': {
          description: 'Returns the product object',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.optionalKey(ProductSchema) }),
                ),
              ),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        '429': _429Response,
        '5XX': { description: 'Server error' },
        default: DefaultResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    validator(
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
    describeRoute({
      tags: ['products'],
      summary: 'Update product',
      description: '##  PUT /api/v1/products/{id}\nHandles the updating of a product by id\n',
      operationId: 'updateProduct',
      responses: {
        '200': {
          description: 'Returns the Product object',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.optionalKey(ProductSchema) }),
                ),
              ),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        '429': _429Response,
        '5XX': { description: 'Server error' },
        default: DefaultResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(ProductRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/products/:id',
    describeRoute({
      tags: ['products'],
      summary: 'Delete product',
      description: '##  DELETE /api/v1/products/{id}\nHandles the deletion of a product by id\n',
      operationId: 'deleteProduct',
      responses: {
        '200': {
          description: 'Returns a HTTP status',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.optionalKey(ProductSchema) }),
                ),
              ),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        '429': _429Response,
        '5XX': { description: 'Server error' },
        default: DefaultResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    validator(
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
    describeRoute({
      tags: ['products'],
      summary: 'Edit product',
      description: '##  GET /api/v1/products/{id}/edit\nDisplays an Product by id\n',
      operationId: 'editProduct',
      responses: {
        '200': {
          description: 'Returns the Product object',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.optionalKey(ProductSchema) }),
                ),
              ),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        '429': _429Response,
        '5XX': { description: 'Server error' },
        default: DefaultResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    validator(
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
    describeRoute({
      tags: ['products'],
      summary: 'Blank product',
      description:
        '##  GET /api/v1/products/create\nReturns a blank product object with default values\n',
      operationId: 'getProductsCreate',
      responses: {
        '200': {
          description: 'A blank Product object',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.optionalKey(ProductSchema) }),
                ),
              ),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        '429': _429Response,
        '5XX': { description: 'Server error' },
        default: DefaultResponse,
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    ),
    validator(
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
    describeRoute({
      tags: ['products'],
      summary: 'Bulk product actions',
      description:
        '##  POST /api/v1/products/bulk\nArchive / Restore / Delete  / Set tax id in bulk\n',
      operationId: 'bulkProducts',
      responses: {
        '200': {
          description: 'The Product response',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.optionalKey(Schema.Array(ProductSchema)) }),
                ),
              ),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        '429': _429Response,
        '5XX': { description: 'Server error' },
        default: DefaultResponse,
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['user'] })),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(ProductBulkActionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/products/:id/upload',
    describeRoute({
      tags: ['products'],
      summary: 'Add product document',
      description:
        '##  POST /api/v1/products/{id}/upload\nHandles the uploading of a document to a product"\n',
      operationId: 'uploadProduct',
      responses: {
        '200': {
          description: 'Returns the Product object',
          headers: {
            'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.optionalKey(ProductSchema) }),
                ),
              ),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        '429': _429Response,
        '5XX': { description: 'Server error' },
        default: DefaultResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ include: Schema.optionalKey(Schema.String) })),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
          'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
        }),
      ),
    ),
    validator(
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
