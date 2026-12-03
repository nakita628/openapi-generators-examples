import { t, type UnwrapSchema } from 'elysia'
import {
  ActivitySchema,
  BankIntegrationSchema,
  BankTransactionSchema,
  BankTransactionRuleSchema,
  ClientSchema,
  ClientGatewayTokenSchema,
  CompanySchema,
  CompanyGatewaySchema,
  CompanyLedgerSchema,
  CompanyTokenSchema,
  CompanyUserSchema,
  CompanyUserRefSchema,
  CreditSchema,
  DesignSchema,
  DocumentSchema,
  ExpenseSchema,
  ExpenseCategorySchema,
  GroupSettingSchema,
  InvoiceSchema,
  LocationSchema,
  MetaSchema,
  PaymentSchema,
  PaymentTermSchema,
  ProductSchema,
  ProjectSchema,
  PurchaseOrderSchema,
  QuoteSchema,
  RecurringExpenseSchema,
  RecurringInvoiceSchema,
  RecurringQuoteSchema,
  SubscriptionSchema,
  SystemLogSchema,
  TagSchema,
  TagAssignmentSchema,
  TaskSchema,
  TaskSchedulerSchema,
  TaskStatusSchema,
  TaxRateSchema,
  UserSchema,
  VendorSchema,
  WebhookSchema,
} from '../../components/schemas'

export const ApiModel = {
  postLoginQuery: t.Object({
    include: t.Optional(t.String()),
    include_static: t.Optional(t.String({ example: 'include_static=true' })),
    clear_cache: t.Optional(t.String({ example: 'clear_cache=true' })),
  }),
  postLoginHeaders: t.Object({
    'x-api-secret': t.Optional(t.String({ example: 'password' })),
    'x-api-token': t.String({ example: 'TOKEN' }),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  postLoginBody: t.Object({
    email: t.String({ example: 'demo@invoiceninja.com', description: 'The users email address.' }),
    password: t.Optional(
      t.String({
        example: 'Password0',
        description: 'The user password. Optional when performing passkey passwordless login.',
      }),
    ),
    one_time_password: t.Optional(
      t.String({ example: '123456', description: 'The one time password if 2FA is enabled' }),
    ),
    passkey_challenge_token: t.Optional(
      t.String({
        example: 'f8f0cf1f4f6c4de5b6d6c5d4a0f8e5b2b89e1f1a',
        description:
          'Challenge token returned by passkey login options or second-factor challenge.',
      }),
    ),
    passkey_authentication: t.Optional(
      t.Object({}, { description: 'WebAuthn assertion payload.' }),
    ),
  }),
  postLoginResponse200: t.Object({
    data: t.Optional(t.Array(CompanyUserSchema)),
    meta: t.Optional(MetaSchema),
  }),
  getActivitiesQuery: t.Object({
    include: t.Optional(t.String()),
    index: t.Optional(t.String({ example: 'user' })),
    per_page: t.Optional(t.Integer({ maximum: 9007199254740991, example: 20 })),
    page: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1 })),
  }),
  getActivitiesHeaders: t.Object({
    'x-api-token': t.String({ example: 'TOKEN' }),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  getActivitiesResponse200: t.Object({
    data: t.Optional(t.Array(ActivitySchema)),
    meta: t.Optional(MetaSchema),
  }),
  getActivityHistoricalEntityPdfParams: t.Object({ activity_id: t.String() }),
  getActivityHistoricalEntityPdfQuery: t.Object({ include: t.Optional(t.String()) }),
  getActivityHistoricalEntityPdfHeaders: t.Object({
    'x-api-token': t.String({ example: 'TOKEN' }),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  postActivitiesEntityHeaders: t.Object({
    'x-api-token': t.String({ example: 'TOKEN' }),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  postActivitiesEntityBody: t.Object({}),
  postActivitiesEntityResponse200: t.Object({
    data: t.Optional(
      t.Array(
        t.Object({
          user: t.Optional(t.Object({})),
          invoice: t.Optional(t.Object({})),
          client: t.Optional(t.Object({})),
          activity_type_id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          id: t.Optional(t.String()),
          hashed_id: t.Optional(t.String()),
          notes: t.Optional(t.String()),
          created_at: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          ip: t.Optional(t.String()),
        }),
      ),
    ),
  }),
  postActivitiesNotesHeaders: t.Object({
    'x-api-token': t.String({ example: 'TOKEN' }),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  postActivitiesNotesBody: t.Object({}),
  postActivitiesNotesResponse200: t.Object({ data: t.Optional(ActivitySchema) }),
  postPasskeyLoginOptionsBody: t.Object({ email: t.String({ example: 'demo@invoiceninja.com' }) }),
  postPasskeyLoginOptionsResponse404: t.Object({
    message: t.Optional(
      t.String({
        example:
          'No passkeys registered for this account. Please use password login or register a passkey first.',
      }),
    ),
  }),
  getSettingsPasskeysHeaders: t.Object({ 'x-api-token': t.String({ example: 'TOKEN' }) }),
  postSettingsPasskeysHeaders: t.Object({ 'x-api-token': t.String({ example: 'TOKEN' }) }),
  postSettingsPasskeysBody: t.Object({
    challenge_token: t.String(),
    credential: t.Object({}),
    name: t.Optional(t.String()),
  }),
  postSettingsPasskeysOptionsHeaders: t.Object({ 'x-api-token': t.String({ example: 'TOKEN' }) }),
  deleteSettingsPasskeyParams: t.Object({ passkey: t.String() }),
  deleteSettingsPasskeyHeaders: t.Object({ 'x-api-token': t.String({ example: 'TOKEN' }) }),
  postRefreshQuery: t.Object({
    updated_at: t.Optional(t.Number({ format: 'integer' })),
    include: t.Optional(t.String({ example: 'first_load' })),
    include_static: t.Optional(t.String({ example: 'include_static=true' })),
    clear_cache: t.Optional(t.String({ example: 'clear_cache=true' })),
  }),
  postRefreshHeaders: t.Object({
    'x-api-token': t.String({ example: 'TOKEN' }),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  postRefreshBody: t.Object({
    updated_at: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'Return only data changed since this Unix timestamp; 0 or absent returns everything',
      }),
    ),
  }),
  postRefreshResponse200: t.Object({
    data: t.Optional(t.Array(CompanyUserSchema)),
    meta: t.Optional(MetaSchema),
  }),
  yodleeRefreshWebhookHeaders: t.Object({
    'x-api-token': t.String({ example: 'TOKEN' }),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  getBankIntegrationsQuery: t.Object({
    include: t.Optional(t.String()),
    index: t.Optional(t.String({ example: 'user' })),
    rows: t.Optional(t.Number({ format: 'integer' })),
    per_page: t.Optional(t.Integer({ maximum: 9007199254740991, example: 20 })),
    page: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1 })),
    sort: t.Optional(t.Array(t.String(), { example: ['id|desc'] })),
  }),
  getBankIntegrationsHeaders: t.Object({
    'x-api-token': t.String({ example: 'TOKEN' }),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  getBankIntegrationsResponse200: t.Object({
    data: t.Optional(t.Array(BankIntegrationSchema)),
    meta: t.Optional(MetaSchema),
  }),
  storeBankIntegrationQuery: t.Object({ include: t.Optional(t.String({ example: 'first_load' })) }),
  storeBankIntegrationHeaders: t.Object({
    'x-api-token': t.String({ example: 'TOKEN' }),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  storeBankIntegrationResponse200: t.Object({ data: t.Optional(BankIntegrationSchema) }),
  showBankIntegrationParams: t.Object({ id: t.String() }),
  showBankIntegrationQuery: t.Object({ include: t.Optional(t.String({ example: 'first_load' })) }),
  showBankIntegrationHeaders: t.Object({
    'x-api-token': t.String({ example: 'TOKEN' }),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  showBankIntegrationResponse200: t.Object({ data: t.Optional(BankIntegrationSchema) }),
  updateBankIntegrationParams: t.Object({ id: t.String() }),
  updateBankIntegrationQuery: t.Object({
    include: t.Optional(t.String({ example: 'first_load' })),
  }),
  updateBankIntegrationHeaders: t.Object({
    'x-api-token': t.String({ example: 'TOKEN' }),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  updateBankIntegrationResponse200: t.Object({ data: t.Optional(BankIntegrationSchema) }),
  deleteBankIntegrationParams: t.Object({ id: t.String() }),
  deleteBankIntegrationQuery: t.Object({
    include: t.Optional(t.String({ example: 'first_load' })),
  }),
  deleteBankIntegrationHeaders: t.Object({
    'x-api-token': t.String({ example: 'TOKEN' }),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  deleteBankIntegrationResponse200: t.Object({ data: t.Optional(BankIntegrationSchema) }),
  editBankIntegrationParams: t.Object({ id: t.String() }),
  editBankIntegrationQuery: t.Object({ include: t.Optional(t.String({ example: 'first_load' })) }),
  editBankIntegrationHeaders: t.Object({
    'x-api-token': t.String({ example: 'TOKEN' }),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  editBankIntegrationResponse200: t.Object({ data: t.Optional(BankIntegrationSchema) }),
  getBankIntegrationsCreateQuery: t.Object({
    include: t.Optional(t.String({ example: 'first_load' })),
  }),
  getBankIntegrationsCreateHeaders: t.Object({
    'x-api-token': t.String({ example: 'TOKEN' }),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  getBankIntegrationsCreateResponse200: t.Object({ data: t.Optional(BankIntegrationSchema) }),
  bulkBankIntegrationsQuery: t.Object({ index: t.Optional(t.String({ example: 'user' })) }),
  bulkBankIntegrationsHeaders: t.Object({
    'x-api-token': t.String({ example: 'TOKEN' }),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  bulkBankIntegrationsResponse200: t.Object({ data: t.Optional(t.Array(BankIntegrationSchema)) }),
  getRefreshAccountsQuery: t.Object({ include: t.Optional(t.String({ example: 'first_load' })) }),
  getRefreshAccountsHeaders: t.Object({
    'x-api-token': t.String({ example: 'TOKEN' }),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  getRemoveAccountParams: t.Object({ acc_id: t.String() }),
  getRemoveAccountQuery: t.Object({ include: t.Optional(t.String({ example: 'first_load' })) }),
  getRemoveAccountHeaders: t.Object({
    'x-api-token': t.String({ example: 'TOKEN' }),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  getAccountTransactionsParams: t.Object({ acc_id: t.String() }),
  getAccountTransactionsQuery: t.Object({
    include: t.Optional(t.String({ example: 'first_load' })),
  }),
  getAccountTransactionsHeaders: t.Object({
    'x-api-token': t.String({ example: 'TOKEN' }),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  getBankTransactionsQuery: t.Object({
    include: t.Optional(t.String({ example: 'first_load' })),
    index: t.Optional(t.String({ example: 'user' })),
    rows: t.Optional(t.Number({ format: 'integer' })),
    per_page: t.Optional(t.Integer({ maximum: 9007199254740991, example: 20 })),
    page: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1 })),
    sort: t.Optional(t.Array(t.String(), { example: ['date|desc', 'amount|asc'] })),
  }),
  getBankTransactionsHeaders: t.Object({
    'x-api-token': t.String({ example: 'TOKEN' }),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  getBankTransactionsResponse200: t.Object({
    data: t.Optional(t.Array(BankTransactionSchema)),
    meta: t.Optional(MetaSchema),
  }),
  storeBankTransactionQuery: t.Object({ include: t.Optional(t.String({ example: 'first_load' })) }),
  storeBankTransactionHeaders: t.Object({
    'x-api-token': t.String({ example: 'TOKEN' }),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  storeBankTransactionResponse200: t.Object({ data: t.Optional(BankTransactionSchema) }),
  showBankTransactionParams: t.Object({ id: t.String() }),
  showBankTransactionQuery: t.Object({ include: t.Optional(t.String({ example: 'first_load' })) }),
  showBankTransactionHeaders: t.Object({
    'x-api-token': t.String({ example: 'TOKEN' }),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  showBankTransactionResponse200: t.Object({ data: t.Optional(BankTransactionSchema) }),
  updateBankTransactionParams: t.Object({ id: t.String() }),
  updateBankTransactionQuery: t.Object({
    include: t.Optional(t.String({ example: 'first_load' })),
  }),
  updateBankTransactionHeaders: t.Object({
    'x-api-token': t.String({ example: 'TOKEN' }),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  updateBankTransactionResponse200: t.Object({ data: t.Optional(BankTransactionSchema) }),
  deleteBankTransactionParams: t.Object({ id: t.String() }),
  deleteBankTransactionQuery: t.Object({
    include: t.Optional(t.String({ example: 'first_load' })),
  }),
  deleteBankTransactionHeaders: t.Object({
    'x-api-token': t.String({ example: 'TOKEN' }),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  deleteBankTransactionResponse200: t.Object({ data: t.Optional(BankTransactionSchema) }),
  editBankTransactionParams: t.Object({ id: t.String() }),
  editBankTransactionQuery: t.Object({ include: t.Optional(t.String({ example: 'first_load' })) }),
  editBankTransactionHeaders: t.Object({
    'x-api-token': t.String({ example: 'TOKEN' }),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  editBankTransactionResponse200: t.Object({ data: t.Optional(BankTransactionSchema) }),
  getBankTransactionsCreateQuery: t.Object({
    include: t.Optional(t.String({ example: 'first_load' })),
  }),
  getBankTransactionsCreateHeaders: t.Object({
    'x-api-token': t.String({ example: 'TOKEN' }),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  getBankTransactionsCreateResponse200: t.Object({ data: t.Optional(BankTransactionSchema) }),
  bulkBankTransactionsQuery: t.Object({ index: t.Optional(t.String({ example: 'user' })) }),
  bulkBankTransactionsHeaders: t.Object({
    'x-api-token': t.String({ example: 'TOKEN' }),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  bulkBankTransactionsResponse200: t.Object({ data: t.Optional(t.Array(BankTransactionSchema)) }),
  matchBankTransactionsQuery: t.Object({ index: t.Optional(t.String({ example: 'user' })) }),
  matchBankTransactionsHeaders: t.Object({
    'x-api-token': t.String({ example: 'TOKEN' }),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  matchBankTransactionsBody: t.Object({
    transactions: t.Array(
      t.Object({
        id: t.String({ description: 'The hashed id of the bank transaction' }),
        invoice_ids: t.Optional(
          t.Union([
            t.String({
              description: 'Comma separated hashed invoice ids to pay with a credit transaction',
            }),
            t.Null(),
          ]),
        ),
        payment_id: t.Optional(
          t.Union([
            t.String({ description: 'The hashed id of an existing payment to link' }),
            t.Null(),
          ]),
        ),
        expense_id: t.Optional(
          t.Union([
            t.String({
              description:
                'Comma separated hashed ids of existing expenses to link to a debit transaction',
            }),
            t.Null(),
          ]),
        ),
        vendor_id: t.Optional(
          t.Union([
            t.String({
              description: 'The hashed vendor id for the expense created from a debit transaction',
            }),
            t.Null(),
          ]),
        ),
        ninja_category_id: t.Optional(
          t.Union([
            t.String({ description: 'The hashed expense category id for the created expense' }),
            t.Null(),
          ]),
        ),
        client_id: t.Optional(
          t.Union([
            t.String({ description: 'The hashed client id for the created expense' }),
            t.Null(),
          ]),
        ),
        project_id: t.Optional(
          t.Union([
            t.String({ description: 'The hashed project id for the created expense' }),
            t.Null(),
          ]),
        ),
        should_be_invoiced: t.Optional(
          t.Boolean({ description: 'Whether the created expense should be invoiced' }),
        ),
      }),
    ),
  }),
  matchBankTransactionsResponse200: t.Object({
    data: t.Optional(t.Array(BankTransactionSchema)),
    meta: t.Optional(MetaSchema),
  }),
  getBankTransactionRulesQuery: t.Object({
    include: t.Optional(t.String({ example: 'first_load' })),
    index: t.Optional(t.String({ example: 'user' })),
    rows: t.Optional(t.Number({ format: 'integer' })),
    per_page: t.Optional(t.Integer({ maximum: 9007199254740991, example: 20 })),
    page: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1 })),
    sort: t.Optional(t.Array(t.String(), { example: ['id|desc'] })),
  }),
  getBankTransactionRulesHeaders: t.Object({
    'x-api-token': t.String({ example: 'TOKEN' }),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  getBankTransactionRulesResponse200: t.Object({
    data: t.Optional(t.Array(BankTransactionRuleSchema)),
    meta: t.Optional(MetaSchema),
  }),
  storeBankTransactionRuleQuery: t.Object({
    include: t.Optional(t.String({ example: 'first_load' })),
  }),
  storeBankTransactionRuleHeaders: t.Object({
    'x-api-token': t.String({ example: 'TOKEN' }),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  storeBankTransactionRuleResponse200: t.Object({ data: t.Optional(BankTransactionRuleSchema) }),
  showBankTransactionRuleParams: t.Object({ id: t.String() }),
  showBankTransactionRuleQuery: t.Object({
    include: t.Optional(t.String({ example: 'first_load' })),
  }),
  showBankTransactionRuleHeaders: t.Object({
    'x-api-token': t.String({ example: 'TOKEN' }),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  showBankTransactionRuleResponse200: t.Object({ data: t.Optional(BankTransactionRuleSchema) }),
  updateBankTransactionRuleParams: t.Object({ id: t.String() }),
  updateBankTransactionRuleQuery: t.Object({
    include: t.Optional(t.String({ example: 'first_load' })),
  }),
  updateBankTransactionRuleHeaders: t.Object({
    'x-api-token': t.String({ example: 'TOKEN' }),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  updateBankTransactionRuleResponse200: t.Object({ data: t.Optional(BankTransactionRuleSchema) }),
  deleteBankTransactionRuleParams: t.Object({ id: t.String() }),
  deleteBankTransactionRuleQuery: t.Object({
    include: t.Optional(t.String({ example: 'first_load' })),
  }),
  deleteBankTransactionRuleHeaders: t.Object({
    'x-api-token': t.String({ example: 'TOKEN' }),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  deleteBankTransactionRuleResponse200: t.Object({ data: t.Optional(BankTransactionRuleSchema) }),
  editBankTransactionRuleParams: t.Object({ id: t.String() }),
  editBankTransactionRuleQuery: t.Object({
    include: t.Optional(t.String({ example: 'first_load' })),
  }),
  editBankTransactionRuleHeaders: t.Object({
    'x-api-token': t.String({ example: 'TOKEN' }),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  editBankTransactionRuleResponse200: t.Object({ data: t.Optional(BankTransactionRuleSchema) }),
  getBankTransactionRulesCreateQuery: t.Object({
    include: t.Optional(t.String({ example: 'first_load' })),
  }),
  getBankTransactionRulesCreateHeaders: t.Object({
    'x-api-token': t.String({ example: 'TOKEN' }),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  getBankTransactionRulesCreateResponse200: t.Object({
    data: t.Optional(BankTransactionRuleSchema),
  }),
  bulkBankTransactionRulesQuery: t.Object({ index: t.Optional(t.String({ example: 'user' })) }),
  bulkBankTransactionRulesHeaders: t.Object({
    'x-api-token': t.String({ example: 'TOKEN' }),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  bulkBankTransactionRulesResponse200: t.Object({
    data: t.Optional(t.Array(BankTransactionRuleSchema)),
  }),
  getChartTotalsQuery: t.Object({
    include: t.Optional(t.String({ example: 'first_load' })),
    index: t.Optional(t.String({ example: 'user' })),
    rows: t.Optional(t.Number({ format: 'integer' })),
  }),
  getChartTotalsHeaders: t.Object({
    'x-api-token': t.String({ example: 'TOKEN' }),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  getChartTotalsBody: t.Object({
    date_range: t.Optional(
      t.UnionEnum(
        [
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
        ],
        {
          description:
            'Accepted for every listed value, but totals only acts on all_time, which starts the range at the first chart date; other values use start_date and end_date',
          default: undefined,
        },
      ),
    ),
    start_date: t.Optional(t.Date({ example: '2026-01-01' })),
    end_date: t.Optional(t.Date({ example: '2026-12-31' })),
  }),
  getChartTotalsResponse200: t.Object(
    {
      currencies: t.Optional(t.Record(t.String(), t.String())),
      start_date: t.Optional(t.String()),
      end_date: t.Optional(t.String()),
    },
    { additionalProperties: t.Object({}) },
  ),
  getChartTotalsV2Headers: t.Object({
    'x-api-token': t.String({ example: 'TOKEN' }),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  getChartTotalsV2Body: t.Object({}),
  getChartTotalsV2Response200: t.Object(
    {
      currencies: t.Optional(t.Record(t.String(), t.String())),
      start_date: t.Optional(t.String()),
      end_date: t.Optional(t.String()),
    },
    { additionalProperties: t.Object({}) },
  ),
  getChartSummaryV2Headers: t.Object({
    'x-api-token': t.String({ example: 'TOKEN' }),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  getChartSummaryV2Body: t.Object({}),
  getChartSummaryV2Response200: t.Object(
    { start_date: t.Optional(t.String()), end_date: t.Optional(t.String()) },
    { additionalProperties: t.Object({}) },
  ),
  getChartCalculatedFieldsHeaders: t.Object({
    'x-api-token': t.String({ example: 'TOKEN' }),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  getChartCalculatedFieldsBody: t.Object({}),
  getChartCalculatedFieldsResponse200: t.Number(),
  getClientGatewayTokensQuery: t.Object({
    include: t.Optional(t.String({ example: 'first_load' })),
    index: t.Optional(t.String({ example: 'user' })),
    per_page: t.Optional(t.Integer({ maximum: 9007199254740991, example: 20 })),
    page: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1 })),
  }),
  getClientGatewayTokensHeaders: t.Object({
    'x-api-token': t.String({ example: 'TOKEN' }),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  getClientGatewayTokensResponse200: t.Object({
    data: t.Optional(t.Array(ClientGatewayTokenSchema)),
    meta: t.Optional(MetaSchema),
  }),
  storeClientGatewayTokenQuery: t.Object({
    include: t.Optional(t.String({ example: 'first_load' })),
  }),
  storeClientGatewayTokenHeaders: t.Object({
    'x-api-token': t.String({ example: 'TOKEN' }),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  storeClientGatewayTokenResponse200: t.Object({ data: t.Optional(ClientGatewayTokenSchema) }),
  showClientGatewayTokenParams: t.Object({ id: t.String() }),
  showClientGatewayTokenQuery: t.Object({
    include: t.Optional(t.String({ example: 'first_load' })),
  }),
  showClientGatewayTokenHeaders: t.Object({
    'x-api-token': t.String({ example: 'TOKEN' }),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  showClientGatewayTokenResponse200: t.Object({ data: t.Optional(ClientGatewayTokenSchema) }),
  updateClientGatewayTokenParams: t.Object({ id: t.String() }),
  updateClientGatewayTokenQuery: t.Object({
    include: t.Optional(t.String({ example: 'first_load' })),
  }),
  updateClientGatewayTokenHeaders: t.Object({
    'x-api-token': t.String({ example: 'TOKEN' }),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  updateClientGatewayTokenResponse200: t.Object({ data: t.Optional(ClientGatewayTokenSchema) }),
  deleteClientGatewayTokenParams: t.Object({ id: t.String() }),
  deleteClientGatewayTokenQuery: t.Object({
    include: t.Optional(t.String({ example: 'first_load' })),
  }),
  deleteClientGatewayTokenHeaders: t.Object({
    'x-api-token': t.String({ example: 'TOKEN' }),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  deleteClientGatewayTokenResponse200: t.Object({ data: t.Optional(ClientGatewayTokenSchema) }),
  editClientGatewayTokenParams: t.Object({ id: t.String() }),
  editClientGatewayTokenQuery: t.Object({
    include: t.Optional(t.String({ example: 'first_load' })),
  }),
  editClientGatewayTokenHeaders: t.Object({
    'x-api-token': t.String({ example: 'TOKEN' }),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  editClientGatewayTokenResponse200: t.Object({ data: t.Optional(ClientGatewayTokenSchema) }),
  getClientGatewayTokensCreateQuery: t.Object({
    include: t.Optional(t.String({ example: 'first_load' })),
  }),
  getClientGatewayTokensCreateHeaders: t.Object({
    'x-api-token': t.String({ example: 'TOKEN' }),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  getClientGatewayTokensCreateResponse200: t.Object({ data: t.Optional(ClientGatewayTokenSchema) }),
  getCompaniesQuery: t.Object({
    include: t.Optional(t.String({ example: 'first_load' })),
    per_page: t.Optional(t.Integer({ maximum: 9007199254740991, example: 20 })),
    page: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1 })),
  }),
  getCompaniesHeaders: t.Object({
    'x-api-token': t.String({ example: 'TOKEN' }),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  getCompaniesResponse200: t.Object({
    data: t.Optional(t.Array(CompanySchema)),
    meta: t.Optional(MetaSchema),
  }),
  storeCompanyQuery: t.Object({ include: t.Optional(t.String({ example: 'first_load' })) }),
  storeCompanyHeaders: t.Object({
    'x-api-token': t.String({ example: 'TOKEN' }),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  storeCompanyResponse200: t.Object({ data: t.Optional(t.Array(CompanyUserSchema)) }),
  getCompaniesCreateQuery: t.Object({ include: t.Optional(t.String({ example: 'first_load' })) }),
  getCompaniesCreateHeaders: t.Object({
    'x-api-token': t.String({ example: 'TOKEN' }),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  getCompaniesCreateResponse200: t.Object({ data: t.Optional(CompanySchema) }),
  showCompanyParams: t.Object({ company: t.String() }),
  showCompanyQuery: t.Object({ include: t.Optional(t.String({ example: 'first_load' })) }),
  showCompanyHeaders: t.Object({
    'x-api-token': t.String({ example: 'TOKEN' }),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  showCompanyResponse200: t.Object({ data: t.Optional(CompanySchema) }),
  updateCompanyParams: t.Object({ company: t.String() }),
  updateCompanyQuery: t.Object({ include: t.Optional(t.String({ example: 'first_load' })) }),
  updateCompanyHeaders: t.Object({
    'x-api-token': t.String({ example: 'TOKEN' }),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  updateCompanyResponse200: t.Object({ data: t.Optional(CompanySchema) }),
  deleteCompanyParams: t.Object({ company: t.String() }),
  deleteCompanyQuery: t.Object({ include: t.Optional(t.String({ example: 'first_load' })) }),
  deleteCompanyHeaders: t.Object({
    'x-api-token': t.String({ example: 'TOKEN' }),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  deleteCompanyResponse200: t.Object({ data: t.Optional(CompanySchema) }),
  editCompanyParams: t.Object({ company: t.String() }),
  editCompanyQuery: t.Object({ include: t.Optional(t.String({ example: 'first_load' })) }),
  editCompanyHeaders: t.Object({
    'x-api-token': t.String({ example: 'TOKEN' }),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  editCompanyResponse200: t.Object({ data: t.Optional(CompanySchema) }),
  uploadCompaniesParams: t.Object({ company: t.String() }),
  uploadCompaniesQuery: t.Object({ include: t.Optional(t.String({ example: 'first_load' })) }),
  uploadCompaniesHeaders: t.Object({
    'x-api-token': t.String({ example: 'TOKEN' }),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  uploadCompaniesBody: t.Form({
    _method: t.Optional(t.String({ example: 'PUT' })),
    documents: t.Optional(t.Files()),
  }),
  uploadCompaniesResponse200: t.Object({ data: t.Optional(CompanySchema) }),
  setDefaultCompanyParams: t.Object({ company: t.String() }),
  setDefaultCompanyQuery: t.Object({ include: t.Optional(t.String({ example: 'first_load' })) }),
  setDefaultCompanyHeaders: t.Object({
    'x-api-token': t.String({ example: 'TOKEN' }),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  setDefaultCompanyResponse200: t.Object({ data: t.Optional(CompanySchema) }),
  showCurrentCompanyQuery: t.Object({ include: t.Optional(t.String({ example: 'first_load' })) }),
  showCurrentCompanyHeaders: t.Object({
    'x-api-token': t.String({ example: 'TOKEN' }),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  showCurrentCompanyResponse200: t.Object({ data: t.Optional(CompanySchema) }),
  getCompanyGatewaysQuery: t.Object({
    include: t.Optional(t.String({ example: 'first_load' })),
    per_page: t.Optional(t.Integer({ maximum: 9007199254740991, example: 20 })),
    page: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1 })),
    sort: t.Optional(t.Array(t.String(), { example: ['label|asc'] })),
  }),
  getCompanyGatewaysHeaders: t.Object({
    'x-api-token': t.String({ example: 'TOKEN' }),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  getCompanyGatewaysResponse200: t.Object({
    data: t.Optional(t.Array(CompanyGatewaySchema)),
    meta: t.Optional(MetaSchema),
  }),
  storeCompanyGatewayQuery: t.Object({ include: t.Optional(t.String({ example: 'first_load' })) }),
  storeCompanyGatewayHeaders: t.Object({
    'x-api-token': t.String({ example: 'TOKEN' }),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  storeCompanyGatewayResponse200: t.Object({ data: t.Optional(CompanyGatewaySchema) }),
  getCompanyGatewaysCreateQuery: t.Object({
    include: t.Optional(t.String({ example: 'first_load' })),
  }),
  getCompanyGatewaysCreateHeaders: t.Object({
    'x-api-token': t.String({ example: 'TOKEN' }),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  getCompanyGatewaysCreateResponse200: t.Object({ data: t.Optional(CompanyGatewaySchema) }),
  showCompanyGatewayParams: t.Object({ company_gateway: t.String() }),
  showCompanyGatewayQuery: t.Object({ include: t.Optional(t.String({ example: 'first_load' })) }),
  showCompanyGatewayHeaders: t.Object({
    'x-api-token': t.String({ example: 'TOKEN' }),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  showCompanyGatewayResponse200: t.Object({ data: t.Optional(CompanyGatewaySchema) }),
  updateCompanyGatewayParams: t.Object({ company_gateway: t.String() }),
  updateCompanyGatewayQuery: t.Object({ include: t.Optional(t.String({ example: 'first_load' })) }),
  updateCompanyGatewayHeaders: t.Object({
    'x-api-token': t.String({ example: 'TOKEN' }),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  updateCompanyGatewayResponse200: t.Object({ data: t.Optional(CompanyGatewaySchema) }),
  deleteCompanyGatewayParams: t.Object({ company_gateway: t.String() }),
  deleteCompanyGatewayQuery: t.Object({ include: t.Optional(t.String({ example: 'first_load' })) }),
  deleteCompanyGatewayHeaders: t.Object({
    'x-api-token': t.String({ example: 'TOKEN' }),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  deleteCompanyGatewayResponse200: t.Object({ data: t.Optional(CompanyGatewaySchema) }),
  editCompanyGatewayParams: t.Object({ company_gateway: t.String() }),
  editCompanyGatewayQuery: t.Object({ include: t.Optional(t.String({ example: 'first_load' })) }),
  editCompanyGatewayHeaders: t.Object({
    'x-api-token': t.String({ example: 'TOKEN' }),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  editCompanyGatewayResponse200: t.Object({ data: t.Optional(CompanyGatewaySchema) }),
  bulkCompanyGatewaysQuery: t.Object({ index: t.Optional(t.String({ example: 'user' })) }),
  bulkCompanyGatewaysHeaders: t.Object({
    'x-api-token': t.String({ example: 'TOKEN' }),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  bulkCompanyGatewaysResponse200: t.Object({ data: t.Optional(t.Array(CompanyGatewaySchema)) }),
  getCompanyLedgerQuery: t.Object({ include: t.Optional(t.String({ example: 'first_load' })) }),
  getCompanyLedgerHeaders: t.Object({
    'x-api-token': t.String({ example: 'TOKEN' }),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  getCompanyLedgerResponse200: t.Object({
    data: t.Optional(t.Array(CompanyLedgerSchema)),
    meta: t.Optional(MetaSchema),
  }),
  postConnectedAccountQuery: t.Object({
    include: t.Optional(t.String({ example: 'first_load' })),
    include_static: t.Optional(t.String({ example: 'include_static=true' })),
    clear_cache: t.Optional(t.String({ example: 'clear_cache=true' })),
  }),
  postConnectedAccountHeaders: t.Object({
    'x-api-token': t.String({ example: 'TOKEN' }),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  getDesignsQuery: t.Object({
    include: t.Optional(t.String({ example: 'first_load' })),
    index: t.Optional(t.String({ example: 'user' })),
    per_page: t.Optional(t.Integer({ maximum: 9007199254740991, example: 20 })),
    page: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1 })),
    sort: t.Optional(t.Array(t.String(), { example: ['name|asc'] })),
  }),
  getDesignsHeaders: t.Object({
    'x-api-token': t.String({ example: 'TOKEN' }),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  getDesignsResponse200: t.Object({
    data: t.Optional(t.Array(DesignSchema)),
    meta: t.Optional(MetaSchema),
  }),
  storeDesignQuery: t.Object({ include: t.Optional(t.String({ example: 'first_load' })) }),
  storeDesignHeaders: t.Object({
    'x-api-token': t.String({ example: 'TOKEN' }),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  storeDesignResponse200: t.Object({ data: t.Optional(DesignSchema) }),
  showDesignParams: t.Object({ id: t.String() }),
  showDesignQuery: t.Object({ include: t.Optional(t.String({ example: 'first_load' })) }),
  showDesignHeaders: t.Object({
    'x-api-token': t.String({ example: 'TOKEN' }),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  showDesignResponse200: t.Object({ data: t.Optional(DesignSchema) }),
  updateDesignParams: t.Object({ id: t.String() }),
  updateDesignQuery: t.Object({ include: t.Optional(t.String({ example: 'first_load' })) }),
  updateDesignHeaders: t.Object({
    'x-api-token': t.String({ example: 'TOKEN' }),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  updateDesignResponse200: t.Object({ data: t.Optional(DesignSchema) }),
  deleteDesignParams: t.Object({ id: t.String() }),
  deleteDesignQuery: t.Object({ include: t.Optional(t.String({ example: 'first_load' })) }),
  deleteDesignHeaders: t.Object({
    'x-api-token': t.String({ example: 'TOKEN' }),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  deleteDesignResponse200: t.Object({ data: t.Optional(DesignSchema) }),
  editDesignParams: t.Object({ id: t.String() }),
  editDesignQuery: t.Object({ include: t.Optional(t.String({ example: 'first_load' })) }),
  editDesignHeaders: t.Object({
    'x-api-token': t.String({ example: 'TOKEN' }),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  editDesignResponse200: t.Object({ data: t.Optional(DesignSchema) }),
  getDesignsCreateQuery: t.Object({ include: t.Optional(t.String({ example: 'first_load' })) }),
  getDesignsCreateHeaders: t.Object({
    'x-api-token': t.String({ example: 'TOKEN' }),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  getDesignsCreateResponse200: t.Object({ data: t.Optional(DesignSchema) }),
  bulkDesignsQuery: t.Object({ index: t.Optional(t.String({ example: 'user' })) }),
  bulkDesignsHeaders: t.Object({
    'x-api-token': t.String({ example: 'TOKEN' }),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  bulkDesignsResponse200: t.Object({ data: t.Optional(t.Array(DesignSchema)) }),
  getDocumentsQuery: t.Object({
    include: t.Optional(t.String({ example: 'first_load' })),
    index: t.Optional(t.String({ example: 'user' })),
    per_page: t.Optional(t.Integer({ maximum: 9007199254740991, example: 20 })),
    page: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1 })),
    sort: t.Optional(t.Array(t.String(), { example: ['created_at|desc'] })),
  }),
  getDocumentsHeaders: t.Object({
    'x-api-token': t.String({ example: 'TOKEN' }),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  getDocumentsResponse200: t.Object({
    data: t.Optional(t.Array(DocumentSchema)),
    meta: t.Optional(MetaSchema),
  }),
  sendEmailTemplateHeaders: t.Object({
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  sendEmailTemplateBody: t.Object({
    subject: t.Optional(t.String({ description: 'The email subject' })),
    body: t.Optional(t.String({ description: 'The email body' })),
    entity: t.String({ description: 'The entity name' }),
    entity_id: t.String({ description: 'The entity_id' }),
    cc_email: t.Optional(
      t.String({ description: "The email address of a user to be CC'd on the email" }),
    ),
    template: t.UnionEnum(
      [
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
      ],
      {
        example: 'email_template_invoice',
        description: 'The template required',
        default: undefined,
      },
    ),
  }),
  sendEmailTemplateResponse200: t.Object({ data: t.Optional(InvoiceSchema) }),
  getExpenseCategorysQuery: t.Object({
    index: t.Optional(t.String({ example: 'user' })),
    per_page: t.Optional(t.Integer({ maximum: 9007199254740991, example: 20 })),
    page: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1 })),
    sort: t.Optional(t.Array(t.String(), { example: ['name|asc'] })),
  }),
  getExpenseCategorysResponse200: t.Object({
    data: t.Optional(t.Array(ExpenseCategorySchema)),
    meta: t.Optional(MetaSchema),
  }),
  storeExpenseCategoryQuery: t.Object({ include: t.Optional(t.String({ example: 'first_load' })) }),
  storeExpenseCategoryHeaders: t.Object({
    'x-api-token': t.String({ example: 'TOKEN' }),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  storeExpenseCategoryResponse200: t.Object({ data: t.Optional(ExpenseCategorySchema) }),
  getExpenseCategoryCreateHeaders: t.Object({
    'x-api-token': t.String({ example: 'TOKEN' }),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  getExpenseCategoryCreateResponse200: t.Object({ data: t.Optional(ExpenseCategorySchema) }),
  showExpenseCategoryParams: t.Object({ id: t.String() }),
  showExpenseCategoryHeaders: t.Object({
    'x-api-token': t.String({ example: 'TOKEN' }),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  showExpenseCategoryResponse200: t.Object({ data: t.Optional(ExpenseCategorySchema) }),
  updateExpenseCategoryParams: t.Object({ id: t.String() }),
  updateExpenseCategoryHeaders: t.Object({
    'x-api-token': t.String({ example: 'TOKEN' }),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  updateExpenseCategoryResponse200: t.Object({ data: t.Optional(ExpenseCategorySchema) }),
  deleteExpenseCategoryParams: t.Object({ id: t.String() }),
  deleteExpenseCategoryHeaders: t.Object({
    'x-api-token': t.String({ example: 'TOKEN' }),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  deleteExpenseCategoryResponse200: t.Object({ data: t.Optional(ExpenseCategorySchema) }),
  editExpenseCategoryParams: t.Object({ id: t.String() }),
  editExpenseCategoryHeaders: t.Object({
    'x-api-token': t.String({ example: 'TOKEN' }),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  editExpenseCategoryResponse200: t.Object({ data: t.Optional(ExpenseCategorySchema) }),
  bulkExpenseCategorysQuery: t.Object({ index: t.Optional(t.String({ example: 'user' })) }),
  bulkExpenseCategorysHeaders: t.Object({
    'x-api-token': t.String({ example: 'TOKEN' }),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  bulkExpenseCategorysResponse200: t.Object({ data: t.Optional(t.Array(ExpenseCategorySchema)) }),
  getExpensesQuery: t.Object({
    include: t.Optional(t.String({ example: 'first_load' })),
    index: t.Optional(t.String({ example: 'user' })),
    per_page: t.Optional(t.Integer({ maximum: 9007199254740991, example: 20 })),
    page: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1 })),
    sort: t.Optional(t.Array(t.String(), { example: ['date|desc', 'amount|asc'] })),
  }),
  getExpensesHeaders: t.Object({
    'x-api-token': t.String({ example: 'TOKEN' }),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  getExpensesResponse200: t.Object({
    data: t.Optional(t.Array(ExpenseSchema)),
    meta: t.Optional(MetaSchema),
  }),
  storeExpenseQuery: t.Object({ include: t.Optional(t.String({ example: 'first_load' })) }),
  storeExpenseHeaders: t.Object({
    'x-api-token': t.String({ example: 'TOKEN' }),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  storeExpenseResponse200: t.Object({ data: t.Optional(ExpenseSchema) }),
  showExpenseParams: t.Object({ id: t.String() }),
  showExpenseQuery: t.Object({ include: t.Optional(t.String({ example: 'first_load' })) }),
  showExpenseHeaders: t.Object({
    'x-api-token': t.String({ example: 'TOKEN' }),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  showExpenseResponse200: t.Object({ data: t.Optional(ExpenseSchema) }),
  updateExpenseParams: t.Object({ id: t.String() }),
  updateExpenseQuery: t.Object({ include: t.Optional(t.String({ example: 'first_load' })) }),
  updateExpenseHeaders: t.Object({
    'x-api-token': t.String({ example: 'TOKEN' }),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  updateExpenseResponse200: t.Object({ data: t.Optional(ExpenseSchema) }),
  deleteExpenseParams: t.Object({ id: t.String() }),
  deleteExpenseQuery: t.Object({ include: t.Optional(t.String({ example: 'first_load' })) }),
  deleteExpenseHeaders: t.Object({
    'x-api-token': t.String({ example: 'TOKEN' }),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  deleteExpenseResponse200: t.Object({ data: t.Optional(ExpenseSchema) }),
  editExpenseParams: t.Object({ id: t.String() }),
  editExpenseQuery: t.Object({ include: t.Optional(t.String({ example: 'first_load' })) }),
  editExpenseHeaders: t.Object({
    'x-api-token': t.String({ example: 'TOKEN' }),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  editExpenseResponse200: t.Object({ data: t.Optional(ExpenseSchema) }),
  getExpensesCreateQuery: t.Object({ include: t.Optional(t.String({ example: 'first_load' })) }),
  getExpensesCreateHeaders: t.Object({
    'x-api-token': t.String({ example: 'TOKEN' }),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  getExpensesCreateResponse200: t.Object({ data: t.Optional(ExpenseSchema) }),
  bulkExpensesQuery: t.Object({ index: t.Optional(t.String({ example: 'user' })) }),
  bulkExpensesHeaders: t.Object({
    'x-api-token': t.String({ example: 'TOKEN' }),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  bulkExpensesResponse200: t.Object({ data: t.Optional(t.Array(ExpenseSchema)) }),
  uploadExpenseParams: t.Object({ id: t.String() }),
  uploadExpenseQuery: t.Object({ include: t.Optional(t.String({ example: 'first_load' })) }),
  uploadExpenseHeaders: t.Object({
    'x-api-token': t.String({ example: 'TOKEN' }),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  uploadExpenseBody: t.Form({
    _method: t.Optional(t.String({ example: 'PUT' })),
    documents: t.Optional(t.Files()),
  }),
  uploadExpenseResponse200: t.Object({ data: t.Optional(ExpenseSchema) }),
  getExportHeaders: t.Object({ 'x-requested-with': t.String({ example: 'XMLHttpRequest' }) }),
  getExportResponse200: t.Object({ message: t.Optional(t.String()), url: t.Optional(t.String()) }),
  getGroupSettingsQuery: t.Object({
    include: t.Optional(t.String({ example: 'first_load' })),
    per_page: t.Optional(t.Integer({ maximum: 9007199254740991, example: 20 })),
    page: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1 })),
    sort: t.Optional(t.Array(t.String(), { example: ['id|desc'] })),
  }),
  getGroupSettingsHeaders: t.Object({
    'x-api-token': t.String({ example: 'TOKEN' }),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  getGroupSettingsResponse200: t.Object({
    data: t.Optional(t.Array(GroupSettingSchema)),
    meta: t.Optional(MetaSchema),
  }),
  storeGroupSettingQuery: t.Object({ include: t.Optional(t.String({ example: 'first_load' })) }),
  storeGroupSettingHeaders: t.Object({
    'x-api-token': t.String({ example: 'TOKEN' }),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  storeGroupSettingResponse200: t.Object({ data: t.Optional(GroupSettingSchema) }),
  getGroupSettingsCreateQuery: t.Object({
    include: t.Optional(t.String({ example: 'first_load' })),
  }),
  getGroupSettingsCreateHeaders: t.Object({
    'x-api-token': t.String({ example: 'TOKEN' }),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  getGroupSettingsCreateResponse200: t.Object({ data: t.Optional(GroupSettingSchema) }),
  showGroupSettingParams: t.Object({ id: t.String() }),
  showGroupSettingQuery: t.Object({ include: t.Optional(t.String({ example: 'first_load' })) }),
  showGroupSettingHeaders: t.Object({
    'x-api-token': t.String({ example: 'TOKEN' }),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  showGroupSettingResponse200: t.Object({ data: t.Optional(GroupSettingSchema) }),
  updateGroupSettingParams: t.Object({ id: t.String() }),
  updateGroupSettingQuery: t.Object({ include: t.Optional(t.String({ example: 'first_load' })) }),
  updateGroupSettingHeaders: t.Object({
    'x-api-token': t.String({ example: 'TOKEN' }),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  updateGroupSettingResponse200: t.Object({ data: t.Optional(GroupSettingSchema) }),
  deleteGroupSettingParams: t.Object({ id: t.String() }),
  deleteGroupSettingQuery: t.Object({ include: t.Optional(t.String({ example: 'first_load' })) }),
  deleteGroupSettingHeaders: t.Object({
    'x-api-token': t.String({ example: 'TOKEN' }),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  deleteGroupSettingResponse200: t.Object({ data: t.Optional(GroupSettingSchema) }),
  editGroupSettingParams: t.Object({ id: t.String() }),
  editGroupSettingQuery: t.Object({ include: t.Optional(t.String({ example: 'first_load' })) }),
  editGroupSettingHeaders: t.Object({
    'x-api-token': t.String({ example: 'TOKEN' }),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  editGroupSettingResponse200: t.Object({ data: t.Optional(GroupSettingSchema) }),
  bulkGroupSettingsQuery: t.Object({ index: t.Optional(t.String({ example: 'user' })) }),
  bulkGroupSettingsHeaders: t.Object({
    'x-api-token': t.String({ example: 'TOKEN' }),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  bulkGroupSettingsResponse200: t.Object({ data: t.Optional(t.Array(GroupSettingSchema)) }),
  uploadGroupSettingParams: t.Object({ id: t.String() }),
  uploadGroupSettingQuery: t.Object({ include: t.Optional(t.String({ example: 'first_load' })) }),
  uploadGroupSettingHeaders: t.Object({
    'x-api-token': t.String({ example: 'TOKEN' }),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  uploadGroupSettingBody: t.Form({
    _method: t.Optional(t.String({ example: 'PUT' })),
    documents: t.Optional(t.Files()),
  }),
  uploadGroupSettingResponse200: t.Object({ data: t.Optional(GroupSettingSchema) }),
  preimportQuery: t.Object({ include: t.Optional(t.String({ example: 'first_load' })) }),
  preimportHeaders: t.Object({
    'x-api-token': t.String({ example: 'TOKEN' }),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  preimportBody: t.Form({
    import_type: t.String({
      example: 'invoice',
      description: 'The type of import being performed',
    }),
    'files[invoice]': t.Optional(t.File({ description: 'CSV file for invoices' })),
    'files[client]': t.Optional(t.File({ description: 'CSV file for clients' })),
    'files[product]': t.Optional(t.File({ description: 'CSV file for products' })),
    'files[payment]': t.Optional(t.File({ description: 'CSV file for payments' })),
    'files[vendor]': t.Optional(t.File({ description: 'CSV file for vendors' })),
    'files[expense]': t.Optional(t.File({ description: 'CSV file for expenses' })),
  }),
  preimportResponse200: t.Object({
    hash: t.Optional(
      t.String({
        example: 'MvKeSwMnhAfgkzdYKgxM5ummxGbLIdNm',
        description:
          'Unique reference to the uploaded file(s), required for the subsequent import call.',
      }),
    ),
    mappings: t.Optional(
      t.Record(
        t.String(),
        t.Object({
          available: t.Optional(
            t.Array(t.String(), {
              example: [
                'invoice.number',
                'invoice.amount',
                'client.name',
                'item.quantity',
                'item.cost',
              ],
              description: 'System fields available for mapping.',
            }),
          ),
          headers: t.Optional(
            t.Array(t.Array(t.String()), {
              example: [
                ['Client Name', 'Invoice Number', 'Amount'],
                ['Acme Corp', 'INV-001', '1500.00'],
              ],
              description:
                'A two-element array: the first element is the CSV column headers, the second is a sample data row.',
            }),
          ),
          hints: t.Optional(
            t.Array(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()]), {
              example: [4, 0, 2],
              description:
                'Suggested mapping indices into the `available` array for each CSV column. A value of null indicates no suggested match.',
            }),
          ),
        }),
        {
          description:
            'An object keyed by entity type containing field mapping data for each uploaded CSV.',
        },
      ),
    ),
  }),
  postImportQuery: t.Object({ include: t.Optional(t.String({ example: 'first_load' })) }),
  postImportHeaders: t.Object({
    'x-api-token': t.String({ example: 'TOKEN' }),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  postImportBody: t.Object({
    hash: t.String({
      example: 'MvKeSwMnhAfgkzdYKgxM5ummxGbLIdNm',
      description: 'The unique file reference returned by the preimport endpoint.',
    }),
    import_type: t.String({ example: 'csv', description: 'The source format of the import.' }),
    skip_header: t.Optional(
      t.Boolean({
        example: true,
        description:
          'When true, the first row of the CSV is treated as a header row and skipped during import.',
        default: true,
      }),
    ),
    column_map: t.Record(
      t.String(),
      t.Object({
        mapping: t.Optional(
          t.Record(t.String(), t.String(), {
            example: {
              '0': 'client.name',
              '1': 'client.email',
              '2': '',
              '3': 'invoice.number',
              '4': 'invoice.amount',
            },
            description:
              'Maps CSV column indices (as string keys) to system field names from the `available` array. Use an empty string to skip a column.',
          }),
        ),
      }),
      {
        description:
          'An object keyed by entity type. Each entity contains a mapping of CSV column indices to system fields.',
      },
    ),
  }),
  postImportResponse200: t.Object({
    message: t.Optional(
      t.String({ example: "Your import has started, we'll send you an email once it completes." }),
    ),
  }),
  getImportJsonHeaders: t.Object({ 'x-requested-with': t.String({ example: 'XMLHttpRequest' }) }),
  confirmApplePurchaseQuery: t.Object({ include: t.Optional(t.String({ example: 'first_load' })) }),
  confirmApplePurchaseHeaders: t.Object({
    'x-api-token': t.String({ example: 'TOKEN' }),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  processAppleWebhookQuery: t.Object({ include: t.Optional(t.String({ example: 'first_load' })) }),
  processAppleWebhookHeaders: t.Object({
    'x-api-token': t.String({ example: 'TOKEN' }),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  getClaimLicenseQuery: t.Object({ license_key: t.String(), product_id: t.String() }),
  getClaimLicenseHeaders: t.Object({ 'x-requested-with': t.String({ example: 'XMLHttpRequest' }) }),
  getLogoutQuery: t.Object({
    include: t.Optional(t.String({ example: 'first_load' })),
    index: t.Optional(t.String({ example: 'user' })),
  }),
  getLogoutHeaders: t.Object({
    'x-api-token': t.String({ example: 'TOKEN' }),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  getLogoutResponse200: t.Object({ message: t.Optional(t.String()) }),
  postPurgeCompanyParams: t.Object({ company: t.String() }),
  postPurgeCompanyHeaders: t.Object({
    'x-api-token': t.String({ example: 'TOKEN' }),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  postPurgeCompanySaveSettingsParams: t.Object({ company: t.String() }),
  postPurgeCompanySaveSettingsHeaders: t.Object({
    'x-api-token': t.String({ example: 'TOKEN' }),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  postOneTimeTokenHeaders: t.Object({
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  postOneTimeTokenBody: t.Object({
    context: t.String({
      description: 'What the token is for, stored with it and returned when it is redeemed',
    }),
    platform: t.Optional(
      t.Union([
        t.UnionEnum(['flutter_native', 'flutter_web', 'react'], {
          description: 'The client app requesting the token',
          default: undefined,
        }),
        t.Null(),
      ]),
    ),
    institution_id: t.Optional(
      t.String({ description: 'Bank institution id, for bank integration tokens' }),
    ),
  }),
  postOneTimeTokenResponse200: t.Object({ hash: t.Optional(t.String()) }),
  getPaymentTermsQuery: t.Object({
    include: t.Optional(t.String({ example: 'first_load' })),
    index: t.Optional(t.String({ example: 'user' })),
    per_page: t.Optional(t.Integer({ maximum: 9007199254740991, example: 20 })),
    page: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1 })),
    sort: t.Optional(t.Array(t.String(), { example: ['number_of_days|asc'] })),
  }),
  getPaymentTermsHeaders: t.Object({
    'x-api-token': t.String({ example: 'TOKEN' }),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  getPaymentTermsResponse200: t.Object({
    data: t.Optional(t.Array(PaymentTermSchema)),
    meta: t.Optional(MetaSchema),
  }),
  storePaymentTermQuery: t.Object({ include: t.Optional(t.String({ example: 'first_load' })) }),
  storePaymentTermHeaders: t.Object({
    'x-api-token': t.String({ example: 'TOKEN' }),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  storePaymentTermResponse200: t.Object({ data: t.Optional(PaymentTermSchema) }),
  getPaymentTermsCreateQuery: t.Object({
    include: t.Optional(t.String({ example: 'first_load' })),
  }),
  getPaymentTermsCreateHeaders: t.Object({
    'x-api-token': t.String({ example: 'TOKEN' }),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  getPaymentTermsCreateResponse200: t.Object({ data: t.Optional(PaymentTermSchema) }),
  showPaymentTermParams: t.Object({ id: t.String() }),
  showPaymentTermQuery: t.Object({ include: t.Optional(t.String({ example: 'first_load' })) }),
  showPaymentTermHeaders: t.Object({
    'x-api-token': t.String({ example: 'TOKEN' }),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  showPaymentTermResponse200: t.Object({ data: t.Optional(PaymentTermSchema) }),
  updatePaymentTermParams: t.Object({ id: t.String() }),
  updatePaymentTermQuery: t.Object({ include: t.Optional(t.String({ example: 'first_load' })) }),
  updatePaymentTermHeaders: t.Object({
    'x-api-token': t.String({ example: 'TOKEN' }),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  updatePaymentTermResponse200: t.Object({ data: t.Optional(PaymentTermSchema) }),
  deletePaymentTermParams: t.Object({ id: t.String() }),
  deletePaymentTermQuery: t.Object({ include: t.Optional(t.String({ example: 'first_load' })) }),
  deletePaymentTermHeaders: t.Object({
    'x-api-token': t.String({ example: 'TOKEN' }),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  deletePaymentTermResponse200: t.Object({ data: t.Optional(PaymentTermSchema) }),
  editPaymentTermsParams: t.Object({ id: t.String() }),
  editPaymentTermsQuery: t.Object({ include: t.Optional(t.String({ example: 'first_load' })) }),
  editPaymentTermsHeaders: t.Object({
    'x-api-token': t.String({ example: 'TOKEN' }),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  editPaymentTermsResponse200: t.Object({ data: t.Optional(PaymentTermSchema) }),
  bulkPaymentTermsQuery: t.Object({ index: t.Optional(t.String({ example: 'user' })) }),
  bulkPaymentTermsHeaders: t.Object({
    'x-api-token': t.String({ example: 'TOKEN' }),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  bulkPaymentTermsResponse200: t.Object({ data: t.Optional(t.Array(PaymentTermSchema)) }),
  getPingHeaders: t.Object({ 'x-requested-with': t.String({ example: 'XMLHttpRequest' }) }),
  getPingResponse200: t.Object({
    company_name: t.Optional(t.String()),
    user_name: t.Optional(t.String()),
  }),
  getHealthCheckHeaders: t.Object({ 'x-requested-with': t.String({ example: 'XMLHttpRequest' }) }),
  getHealthCheckResponse200: t.Object({
    system_health: t.Optional(t.Boolean()),
    extensions: t.Optional(t.Array(t.Object({}))),
    php_version: t.Optional(
      t.Object({
        minimum_php_version: t.Optional(t.String()),
        current_php_version: t.Optional(t.String()),
        current_php_cli_version: t.Optional(t.String()),
        is_okay: t.Optional(t.Boolean()),
        memory_limit: t.Optional(t.String()),
      }),
    ),
    env_writable: t.Optional(t.Boolean()),
    simple_db_check: t.Optional(t.Boolean()),
    cache_enabled: t.Optional(t.Boolean()),
    phantom_enabled: t.Optional(t.Boolean()),
    exec: t.Optional(t.Boolean()),
    open_basedir: t.Optional(t.Boolean()),
    mail_mailer: t.Optional(t.String()),
    flutter_renderer: t.Optional(t.String()),
    pdf_engine: t.Optional(t.String()),
    queue: t.Optional(t.String()),
    queue_data: t.Optional(
      t.Object({
        failed: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        pending: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        last_error: t.Optional(t.String()),
      }),
    ),
    jobs_pending: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    trailing_slash: t.Optional(t.Boolean()),
    file_permissions: t.Optional(t.String()),
    exchange_rate_api_not_configured: t.Optional(t.Boolean()),
    api_version: t.Optional(t.String()),
    is_docker: t.Optional(t.Boolean()),
    pending_migrations: t.Optional(t.Boolean()),
  }),
  getLastErrorHeaders: t.Object({
    'x-api-token': t.String({ example: 'TOKEN' }),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  getLastErrorResponse200: t.Object({ last_error: t.Optional(t.String()) }),
  postmarkWebhookQuery: t.Object({ include: t.Optional(t.String({ example: 'first_load' })) }),
  postmarkWebhookHeaders: t.Object({
    'x-api-token': t.String({ example: 'TOKEN' }),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  getPreviewHeaders: t.Object({ 'x-requested-with': t.String({ example: 'XMLHttpRequest' }) }),
  getPreviewBody: t.Object({
    entity: t.Optional(
      t.UnionEnum(['invoice', 'quote', 'credit', 'recurring_invoice'], {
        description: 'The entity type to render',
        default: undefined,
      }),
    ),
    entity_id: t.Optional(
      t.String({
        description: 'The hashed id of the entity to render; -1 or absent renders a blank entity',
      }),
    ),
    design: t.Optional(
      t.Object(
        {},
        {
          description:
            'The design to render with, as stored on a Design (its design property holds body, header, footer, includes, product and task)',
        },
      ),
    ),
  }),
  getPreviewPurchaseOrderHeaders: t.Object({
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  getPreviewPurchaseOrderBody: t.Object({
    entity: t.Optional(t.Literal('purchase_order', { description: 'The entity type to render' })),
    entity_id: t.Optional(
      t.String({
        description:
          'The hashed id of the purchase order to render; -1 or absent renders a blank entity',
      }),
    ),
    design: t.Optional(
      t.Object(
        {},
        {
          description:
            'The design to render with, as stored on a Design (its design property holds body, header, footer, includes, product and task)',
        },
      ),
    ),
  }),
  getRecurringExpensesQuery: t.Object({
    include: t.Optional(t.String({ example: 'first_load' })),
    index: t.Optional(t.String({ example: 'user' })),
    per_page: t.Optional(t.Integer({ maximum: 9007199254740991, example: 20 })),
    page: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1 })),
    sort: t.Optional(t.Array(t.String(), { example: ['next_send_date|asc'] })),
  }),
  getRecurringExpensesHeaders: t.Object({
    'x-api-token': t.String({ example: 'TOKEN' }),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  getRecurringExpensesResponse200: t.Object({
    data: t.Optional(t.Array(RecurringExpenseSchema)),
    meta: t.Optional(MetaSchema),
  }),
  storeRecurringExpenseQuery: t.Object({
    include: t.Optional(t.String({ example: 'first_load' })),
  }),
  storeRecurringExpenseHeaders: t.Object({
    'x-api-token': t.String({ example: 'TOKEN' }),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  storeRecurringExpenseResponse200: t.Object({ data: t.Optional(RecurringExpenseSchema) }),
  showRecurringExpenseParams: t.Object({ id: t.String() }),
  showRecurringExpenseQuery: t.Object({ include: t.Optional(t.String({ example: 'first_load' })) }),
  showRecurringExpenseHeaders: t.Object({
    'x-api-token': t.String({ example: 'TOKEN' }),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  showRecurringExpenseResponse200: t.Object({ data: t.Optional(RecurringExpenseSchema) }),
  updateRecurringExpenseParams: t.Object({ id: t.String() }),
  updateRecurringExpenseQuery: t.Object({
    include: t.Optional(t.String({ example: 'first_load' })),
  }),
  updateRecurringExpenseHeaders: t.Object({
    'x-api-token': t.String({ example: 'TOKEN' }),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  updateRecurringExpenseResponse200: t.Object({ data: t.Optional(RecurringExpenseSchema) }),
  deleteRecurringExpenseParams: t.Object({ id: t.String() }),
  deleteRecurringExpenseQuery: t.Object({
    include: t.Optional(t.String({ example: 'first_load' })),
  }),
  deleteRecurringExpenseHeaders: t.Object({
    'x-api-token': t.String({ example: 'TOKEN' }),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  deleteRecurringExpenseResponse200: t.Object({ data: t.Optional(RecurringExpenseSchema) }),
  editRecurringExpenseParams: t.Object({ id: t.String() }),
  editRecurringExpenseQuery: t.Object({ include: t.Optional(t.String({ example: 'first_load' })) }),
  editRecurringExpenseHeaders: t.Object({
    'x-api-token': t.String({ example: 'TOKEN' }),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  editRecurringExpenseResponse200: t.Object({ data: t.Optional(RecurringExpenseSchema) }),
  getRecurringExpensesCreateQuery: t.Object({
    include: t.Optional(t.String({ example: 'first_load' })),
  }),
  getRecurringExpensesCreateHeaders: t.Object({
    'x-api-token': t.String({ example: 'TOKEN' }),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  getRecurringExpensesCreateResponse200: t.Object({ data: t.Optional(RecurringExpenseSchema) }),
  bulkRecurringExpensesQuery: t.Object({ index: t.Optional(t.String({ example: 'user' })) }),
  bulkRecurringExpensesHeaders: t.Object({
    'x-api-token': t.String({ example: 'TOKEN' }),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  bulkRecurringExpensesResponse200: t.Object({ data: t.Optional(t.Array(RecurringExpenseSchema)) }),
  uploadRecurringExpenseParams: t.Object({ id: t.String() }),
  uploadRecurringExpenseQuery: t.Object({
    include: t.Optional(t.String({ example: 'first_load' })),
  }),
  uploadRecurringExpenseHeaders: t.Object({
    'x-api-token': t.String({ example: 'TOKEN' }),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  uploadRecurringExpenseBody: t.Form({
    _method: t.Optional(t.String({ example: 'PUT' })),
    documents: t.Optional(t.Files()),
  }),
  uploadRecurringExpenseResponse200: t.Object({ data: t.Optional(RecurringExpenseSchema) }),
  getRecurringQuotesQuery: t.Object({
    include: t.Optional(t.String({ example: 'first_load' })),
    per_page: t.Optional(t.Integer({ maximum: 9007199254740991, example: 20 })),
    page: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1 })),
    sort: t.Optional(t.Array(t.String(), { example: ['number|asc'] })),
  }),
  getRecurringQuotesHeaders: t.Object({
    'x-api-token': t.String({ example: 'TOKEN' }),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  getRecurringQuotesResponse200: t.Object({
    data: t.Optional(t.Array(RecurringQuoteSchema)),
    meta: t.Optional(MetaSchema),
  }),
  storeRecurringQuoteQuery: t.Object({ include: t.Optional(t.String({ example: 'first_load' })) }),
  storeRecurringQuoteHeaders: t.Object({
    'x-api-token': t.String({ example: 'TOKEN' }),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  storeRecurringQuoteResponse200: t.Object({ data: t.Optional(RecurringQuoteSchema) }),
  getRecurringQuotesCreateQuery: t.Object({
    include: t.Optional(t.String({ example: 'first_load' })),
  }),
  getRecurringQuotesCreateHeaders: t.Object({
    'x-api-token': t.String({ example: 'TOKEN' }),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  getRecurringQuotesCreateResponse200: t.Object({ data: t.Optional(RecurringQuoteSchema) }),
  showRecurringQuoteParams: t.Object({ id: t.String() }),
  showRecurringQuoteQuery: t.Object({ include: t.Optional(t.String({ example: 'first_load' })) }),
  showRecurringQuoteHeaders: t.Object({
    'x-api-token': t.String({ example: 'TOKEN' }),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  showRecurringQuoteResponse200: t.Object({ data: t.Optional(RecurringQuoteSchema) }),
  updateRecurringQuoteParams: t.Object({ id: t.String() }),
  updateRecurringQuoteQuery: t.Object({ include: t.Optional(t.String({ example: 'first_load' })) }),
  updateRecurringQuoteHeaders: t.Object({
    'x-api-token': t.String({ example: 'TOKEN' }),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  updateRecurringQuoteResponse200: t.Object({ data: t.Optional(RecurringQuoteSchema) }),
  deleteRecurringQuoteParams: t.Object({ id: t.String() }),
  deleteRecurringQuoteQuery: t.Object({ include: t.Optional(t.String({ example: 'first_load' })) }),
  deleteRecurringQuoteHeaders: t.Object({
    'x-api-token': t.String({ example: 'TOKEN' }),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  deleteRecurringQuoteResponse200: t.Object({ data: t.Optional(RecurringQuoteSchema) }),
  editRecurringQuoteParams: t.Object({ id: t.String() }),
  editRecurringQuoteQuery: t.Object({ include: t.Optional(t.String({ example: 'first_load' })) }),
  editRecurringQuoteHeaders: t.Object({
    'x-api-token': t.String({ example: 'TOKEN' }),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  editRecurringQuoteResponse200: t.Object({ data: t.Optional(RecurringQuoteSchema) }),
  uploadRecurringQuoteParams: t.Object({ id: t.String() }),
  uploadRecurringQuoteQuery: t.Object({ include: t.Optional(t.String({ example: 'first_load' })) }),
  uploadRecurringQuoteHeaders: t.Object({
    'x-api-token': t.String({ example: 'TOKEN' }),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  uploadRecurringQuoteBody: t.Form({
    _method: t.Optional(t.String({ example: 'PUT' })),
    documents: t.Optional(t.Files()),
  }),
  uploadRecurringQuoteResponse200: t.Object({ data: t.Optional(RecurringQuoteSchema) }),
  bulkRecurringQuotesQuery: t.Object({ index: t.Optional(t.String({ example: 'user' })) }),
  bulkRecurringQuotesHeaders: t.Object({
    'x-api-token': t.String({ example: 'TOKEN' }),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  bulkRecurringQuotesResponse200: t.Object({ data: t.Optional(t.Array(RecurringQuoteSchema)) }),
  getContactReportQuery: t.Object({
    per_page: t.Optional(t.Integer({ maximum: 9007199254740991, example: 20 })),
    page: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1 })),
  }),
  getContactReportHeaders: t.Object({
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  getContactReportResponse200: t.Object({ message: t.Optional(t.String()) }),
  getClientReportQuery: t.Object({
    per_page: t.Optional(t.Integer({ maximum: 9007199254740991, example: 20 })),
    page: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1 })),
  }),
  getClientReportHeaders: t.Object({ 'x-requested-with': t.String({ example: 'XMLHttpRequest' }) }),
  getClientReportResponse200: t.Object({ message: t.Optional(t.String()) }),
  getCreditReportHeaders: t.Object({ 'x-requested-with': t.String({ example: 'XMLHttpRequest' }) }),
  getCreditReportResponse200: t.Object({ message: t.Optional(t.String()) }),
  getDocumentReportQuery: t.Object({
    per_page: t.Optional(t.Integer({ maximum: 9007199254740991, example: 20 })),
    page: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1 })),
  }),
  getDocumentReportHeaders: t.Object({
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  getDocumentReportResponse200: t.Object({ message: t.Optional(t.String()) }),
  getExpenseReportHeaders: t.Object({
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  getExpenseReportResponse200: t.Object({ message: t.Optional(t.String()) }),
  getInvoiceItemReportQuery: t.Object({
    per_page: t.Optional(t.Integer({ maximum: 9007199254740991, example: 20 })),
    page: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1 })),
  }),
  getInvoiceItemReportHeaders: t.Object({
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  getInvoiceItemReportResponse200: t.Object({ message: t.Optional(t.String()) }),
  getInvoiceReportQuery: t.Object({
    per_page: t.Optional(t.Integer({ maximum: 9007199254740991, example: 20 })),
    page: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1 })),
  }),
  getInvoiceReportHeaders: t.Object({
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  getInvoiceReportResponse200: t.Object({ message: t.Optional(t.String()) }),
  getPaymentReportQuery: t.Object({
    per_page: t.Optional(t.Integer({ maximum: 9007199254740991, example: 20 })),
    page: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1 })),
  }),
  getPaymentReportHeaders: t.Object({
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  getPaymentReportResponse200: t.Object({ message: t.Optional(t.String()) }),
  getProductReportQuery: t.Object({
    per_page: t.Optional(t.Integer({ maximum: 9007199254740991, example: 20 })),
    page: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1 })),
  }),
  getProductReportHeaders: t.Object({
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  getProductReportResponse200: t.Object({ message: t.Optional(t.String()) }),
  getProductSalesReportQuery: t.Object({
    per_page: t.Optional(t.Integer({ maximum: 9007199254740991, example: 20 })),
    page: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1 })),
  }),
  getProductSalesReportHeaders: t.Object({
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  getProductSalesReportResponse200: t.Object({ message: t.Optional(t.String()) }),
  getProfitLossReportQuery: t.Object({
    per_page: t.Optional(t.Integer({ maximum: 9007199254740991, example: 20 })),
    page: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1 })),
  }),
  getProfitLossReportHeaders: t.Object({
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  getProfitLossReportResponse200: t.Object({ message: t.Optional(t.String()) }),
  getQuoteItemReportQuery: t.Object({
    per_page: t.Optional(t.Integer({ maximum: 9007199254740991, example: 20 })),
    page: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1 })),
  }),
  getQuoteItemReportHeaders: t.Object({
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  getQuoteItemReportResponse200: t.Object({ message: t.Optional(t.String()) }),
  getQuoteReportQuery: t.Object({
    per_page: t.Optional(t.Integer({ maximum: 9007199254740991, example: 20 })),
    page: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1 })),
  }),
  getQuoteReportHeaders: t.Object({ 'x-requested-with': t.String({ example: 'XMLHttpRequest' }) }),
  getQuoteReportResponse200: t.Object({ message: t.Optional(t.String()) }),
  getRecurringInvoiceReportQuery: t.Object({
    per_page: t.Optional(t.Integer({ maximum: 9007199254740991, example: 20 })),
    page: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1 })),
  }),
  getRecurringInvoiceReportHeaders: t.Object({
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  getRecurringInvoiceReportResponse200: t.Object({ message: t.Optional(t.String()) }),
  getTaskReportQuery: t.Object({
    per_page: t.Optional(t.Integer({ maximum: 9007199254740991, example: 20 })),
    page: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1 })),
  }),
  getTaskReportHeaders: t.Object({ 'x-requested-with': t.String({ example: 'XMLHttpRequest' }) }),
  getTaskReportResponse200: t.Object({ message: t.Optional(t.String()) }),
  getActivityReportHeaders: t.Object({
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  getActivityReportResponse200: t.Object({ message: t.Optional(t.String()) }),
  getClientContactReportHeaders: t.Object({
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  getClientContactReportResponse200: t.Object({ message: t.Optional(t.String()) }),
  getARDetailReportHeaders: t.Object({
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  getARDetailReportResponse200: t.Object({ message: t.Optional(t.String()) }),
  getARSummaryReportHeaders: t.Object({
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  getARSummaryReportResponse200: t.Object({ message: t.Optional(t.String()) }),
  getClientBalanceReportHeaders: t.Object({
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  getClientBalanceReportResponse200: t.Object({ message: t.Optional(t.String()) }),
  getClientSalesReportHeaders: t.Object({
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  getClientSalesReportResponse200: t.Object({ message: t.Optional(t.String()) }),
  getTaxSummaryReportHeaders: t.Object({
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  getTaxSummaryReportResponse200: t.Object({ message: t.Optional(t.String()) }),
  getTaxPeriodReportHeaders: t.Object({
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  getTaxPeriodReportResponse200: t.Object({ message: t.Optional(t.String()) }),
  getUserSalesReportHeaders: t.Object({
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  getUserSalesReportResponse200: t.Object({ message: t.Optional(t.String()) }),
  getProjectReportHeaders: t.Object({
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  getProjectReportResponse200: t.Object({ message: t.Optional(t.String()) }),
  getReportPreviewParams: t.Object({ hash: t.String() }),
  getReportPreviewHeaders: t.Object({
    'x-api-token': t.String({ example: 'TOKEN' }),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  getReportPreviewBody: t.Object({}),
  getExportPreviewParams: t.Object({ hash: t.String() }),
  getExportPreviewHeaders: t.Object({
    'x-api-token': t.String({ example: 'TOKEN' }),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  getExportPreviewBody: t.Object({}),
  selfUpdateQuery: t.Object({ include: t.Optional(t.String({ example: 'first_load' })) }),
  selfUpdateHeaders: t.Object({
    'x-api-token': t.String({ example: 'TOKEN' }),
    'x-api-password': t.String({ example: 'supersecretpassword' }),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  selfUpdateCheckVersionHeaders: t.Object({
    'x-api-token': t.String({ example: 'TOKEN' }),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  getStaticsQuery: t.Object({ include: t.Optional(t.String({ example: 'first_load' })) }),
  getStaticsHeaders: t.Object({
    'x-api-token': t.String({ example: 'TOKEN' }),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  getStaticsResponse200: t.Object({
    industries: t.Optional(t.Array(TagAssignmentSchema)),
    countries: t.Optional(
      t.Array(
        t.Object({
          id: t.Optional(t.String()),
          capital: t.Optional(t.Union([t.String(), t.Null()])),
          citizenship: t.Optional(t.String()),
          country_code: t.Optional(t.String()),
          currency: t.Optional(t.Union([t.String(), t.Null()])),
          currency_code: t.Optional(t.Union([t.String(), t.Null()])),
          currency_sub_unit: t.Optional(t.Union([t.String(), t.Null()])),
          full_name: t.Optional(t.Union([t.String(), t.Null()])),
          iso_3166_2: t.Optional(t.String()),
          iso_3166_3: t.Optional(t.String()),
          name: t.Optional(t.String()),
          region_code: t.Optional(t.String()),
          sub_region_code: t.Optional(t.String()),
          eea: t.Optional(t.Boolean()),
          swap_postal_code: t.Optional(t.Boolean()),
          swap_currency_symbol: t.Optional(t.Boolean()),
          thousand_separator: t.Optional(t.String()),
          decimal_separator: t.Optional(t.String()),
        }),
      ),
    ),
    payment_types: t.Optional(
      t.Array(
        t.Object({
          id: t.Optional(t.String()),
          name: t.Optional(t.String()),
          gateway_type_id: t.Optional(
            t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()]),
          ),
        }),
      ),
    ),
    languages: t.Optional(
      t.Array(
        t.Object({
          id: t.Optional(t.String()),
          name: t.Optional(t.String()),
          locale: t.Optional(t.String()),
        }),
      ),
    ),
    currencies: t.Optional(
      t.Array(
        t.Object({
          id: t.Optional(t.String()),
          name: t.Optional(t.String()),
          symbol: t.Optional(t.String()),
          precision: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          thousand_separator: t.Optional(t.String()),
          decimal_separator: t.Optional(t.String()),
          code: t.Optional(t.String()),
          swap_currency_symbol: t.Optional(t.Boolean()),
          exchange_rate: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        }),
      ),
    ),
    sizes: t.Optional(t.Array(TagAssignmentSchema)),
    datetime_formats: t.Optional(
      t.Array(
        t.Object({
          id: t.Optional(t.String()),
          format: t.Optional(t.String()),
          format_moment: t.Optional(t.String()),
          format_dart: t.Optional(t.String()),
        }),
      ),
    ),
    gateways: t.Optional(
      t.Array(
        t.Object({
          id: t.Optional(t.String()),
          name: t.Optional(t.String()),
          key: t.Optional(t.String()),
          provider: t.Optional(t.String()),
          visible: t.Optional(t.Boolean()),
          sort_order: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          site_url: t.Optional(t.Union([t.String(), t.Null()])),
          is_offsite: t.Optional(t.Boolean()),
          is_secure: t.Optional(t.Boolean()),
          fields: t.Optional(t.String()),
          default_gateway_type_id: t.Optional(t.String()),
          created_at: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          updated_at: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          options: t.Optional(t.Object({})),
        }),
      ),
    ),
    timezones: t.Optional(
      t.Array(
        t.Object({
          id: t.Optional(t.String()),
          name: t.Optional(t.String()),
          location: t.Optional(t.String()),
          utc_offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        }),
      ),
    ),
    date_formats: t.Optional(
      t.Array(
        t.Object({
          id: t.Optional(t.String()),
          format: t.Optional(t.String()),
          format_moment: t.Optional(t.String()),
          format_dart: t.Optional(t.String()),
        }),
      ),
    ),
    templates: t.Optional(
      t.Object({
        invoice: t.Optional(
          t.Object({ subject: t.Optional(t.String()), body: t.Optional(t.String()) }),
        ),
        quote: t.Optional(
          t.Object({ subject: t.Optional(t.String()), body: t.Optional(t.String()) }),
        ),
        payment: t.Optional(
          t.Object({ subject: t.Optional(t.String()), body: t.Optional(t.String()) }),
        ),
        payment_failed: t.Optional(
          t.Object({ subject: t.Optional(t.String()), body: t.Optional(t.String()) }),
        ),
        quote_reminder1: t.Optional(
          t.Object({ subject: t.Optional(t.String()), body: t.Optional(t.String()) }),
        ),
        reminder1: t.Optional(
          t.Object({ subject: t.Optional(t.String()), body: t.Optional(t.String()) }),
        ),
        reminder2: t.Optional(
          t.Object({ subject: t.Optional(t.String()), body: t.Optional(t.String()) }),
        ),
        reminder3: t.Optional(
          t.Object({ subject: t.Optional(t.String()), body: t.Optional(t.String()) }),
        ),
        reminder_endless: t.Optional(
          t.Object({ subject: t.Optional(t.String()), body: t.Optional(t.String()) }),
        ),
        statement: t.Optional(
          t.Object({ subject: t.Optional(t.String()), body: t.Optional(t.String()) }),
        ),
        purchase_order: t.Optional(
          t.Object({ subject: t.Optional(t.String()), body: t.Optional(t.String()) }),
        ),
        partial_payment: t.Optional(
          t.Object({ subject: t.Optional(t.String()), body: t.Optional(t.String()) }),
        ),
      }),
    ),
    bulk_updates: t.Optional(
      t.Object({
        client: t.Optional(t.Array(t.String())),
        expense: t.Optional(t.Array(t.String())),
        recurring_invoice: t.Optional(t.Array(t.String())),
        task: t.Optional(t.Array(t.String())),
      }),
    ),
    license_key: t.Optional(
      t.Union([t.String(), t.Literal(false)], {
        description: 'Self-hosted only: the configured license key, or false when none is set',
      }),
    ),
  }),
  getSubscriptionsQuery: t.Object({
    include: t.Optional(t.String({ example: 'first_load' })),
    per_page: t.Optional(t.Integer({ maximum: 9007199254740991, example: 20 })),
    page: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1 })),
    sort: t.Optional(t.Array(t.String(), { example: ['created_at|desc'] })),
  }),
  getSubscriptionsHeaders: t.Object({
    'x-api-token': t.String({ example: 'TOKEN' }),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  getSubscriptionsResponse200: t.Object({
    data: t.Optional(t.Array(SubscriptionSchema)),
    meta: t.Optional(MetaSchema),
  }),
  storeSubscriptionQuery: t.Object({ include: t.Optional(t.String({ example: 'first_load' })) }),
  storeSubscriptionHeaders: t.Object({
    'x-api-token': t.String({ example: 'TOKEN' }),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  storeSubscriptionResponse200: t.Object({ data: t.Optional(SubscriptionSchema) }),
  getSubscriptionsCreateQuery: t.Object({
    include: t.Optional(t.String({ example: 'first_load' })),
  }),
  getSubscriptionsCreateHeaders: t.Object({
    'x-api-token': t.String({ example: 'TOKEN' }),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  getSubscriptionsCreateResponse200: t.Object({ data: t.Optional(SubscriptionSchema) }),
  showSubscriptionParams: t.Object({ id: t.String() }),
  showSubscriptionQuery: t.Object({ include: t.Optional(t.String({ example: 'first_load' })) }),
  showSubscriptionHeaders: t.Object({
    'x-api-token': t.String({ example: 'TOKEN' }),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  showSubscriptionResponse200: t.Object({ data: t.Optional(SubscriptionSchema) }),
  updateSubscriptionParams: t.Object({ id: t.String() }),
  updateSubscriptionQuery: t.Object({ include: t.Optional(t.String({ example: 'first_load' })) }),
  updateSubscriptionHeaders: t.Object({
    'x-api-token': t.String({ example: 'TOKEN' }),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  updateSubscriptionResponse200: t.Object({ data: t.Optional(SubscriptionSchema) }),
  deleteSubscriptionParams: t.Object({ id: t.String() }),
  deleteSubscriptionQuery: t.Object({ include: t.Optional(t.String({ example: 'first_load' })) }),
  deleteSubscriptionHeaders: t.Object({
    'x-api-token': t.String({ example: 'TOKEN' }),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  deleteSubscriptionResponse200: t.Object({ data: t.Optional(SubscriptionSchema) }),
  editSubscriptionParams: t.Object({ id: t.String() }),
  editSubscriptionQuery: t.Object({ include: t.Optional(t.String({ example: 'first_load' })) }),
  editSubscriptionHeaders: t.Object({
    'x-api-token': t.String({ example: 'TOKEN' }),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  editSubscriptionResponse200: t.Object({ data: t.Optional(SubscriptionSchema) }),
  bulkSubscriptionsQuery: t.Object({ index: t.Optional(t.String({ example: 'user' })) }),
  bulkSubscriptionsHeaders: t.Object({
    'x-api-token': t.String({ example: 'TOKEN' }),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  bulkSubscriptionsResponse200: t.Object({ data: t.Optional(t.Array(SubscriptionSchema)) }),
  getSchedulerHeaders: t.Object({
    'x-api-token': t.String({ example: 'TOKEN' }),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  supportMessageHeaders: t.Object({
    'x-api-token': t.String({ example: 'TOKEN' }),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  supportMessageBody: t.String(),
  supportMessageResponse200: t.Array(
    t.String({ example: 'success', description: 'Server response' }),
  ),
  getSystemLogsQuery: t.Object({
    include: t.Optional(t.String({ example: 'first_load' })),
    per_page: t.Optional(t.Integer({ maximum: 9007199254740991, example: 20 })),
    page: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1 })),
    sort: t.Optional(t.Array(t.String(), { example: ['created_at|desc'] })),
  }),
  getSystemLogsHeaders: t.Object({
    'x-api-token': t.String({ example: 'TOKEN' }),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  getSystemLogsResponse200: t.Object({
    data: t.Optional(t.Array(SystemLogSchema)),
    meta: t.Optional(MetaSchema),
  }),
  showSystemLogsParams: t.Object({ id: t.String() }),
  showSystemLogsQuery: t.Object({ include: t.Optional(t.String({ example: 'first_load' })) }),
  showSystemLogsHeaders: t.Object({
    'x-api-token': t.String({ example: 'TOKEN' }),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  getTaskSchedulersHeaders: t.Object({
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  getTaskSchedulersResponse200: t.Object({ data: t.Optional(t.Array(TaskSchedulerSchema)) }),
  createTaskSchedulerHeaders: t.Object({
    'x-api-secret': t.Optional(t.String({ example: 'password' })),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  createTaskSchedulerResponse200: t.Object({ data: t.Optional(TaskSchedulerSchema) }),
  getTaskSchedulerQuery: t.Object({
    include: t.Optional(t.String({ example: 'first_load' })),
    per_page: t.Optional(t.Integer({ maximum: 9007199254740991, example: 20 })),
    page: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1 })),
  }),
  getTaskSchedulerHeaders: t.Object({
    'x-api-token': t.String({ example: 'TOKEN' }),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  getTaskSchedulerResponse200: t.Object({ data: t.Optional(TaskSchedulerSchema) }),
  showTaskSchedulerParams: t.Object({ id: t.String() }),
  showTaskSchedulerHeaders: t.Object({
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  showTaskSchedulerResponse200: t.Object({ data: t.Optional(TaskSchedulerSchema) }),
  updateTaskSchedulerParams: t.Object({ id: t.String() }),
  updateTaskSchedulerHeaders: t.Object({
    'x-api-secret': t.Optional(t.String({ example: 'password' })),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  updateTaskSchedulerResponse200: t.Object({ data: t.Optional(TaskSchedulerSchema) }),
  destroyTaskSchedulerParams: t.Object({ id: t.String() }),
  destroyTaskSchedulerHeaders: t.Object({
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  destroyTaskSchedulerResponse200: t.Object({ data: t.Optional(TaskSchedulerSchema) }),
  editTaskSchedulerParams: t.Object({ id: t.String() }),
  editTaskSchedulerHeaders: t.Object({
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  editTaskSchedulerResponse200: t.Object({ data: t.Optional(TaskSchedulerSchema) }),
  bulkTaskSchedulerActionsQuery: t.Object({ index: t.Optional(t.String({ example: 'user' })) }),
  bulkTaskSchedulerActionsHeaders: t.Object({
    'x-api-token': t.String({ example: 'TOKEN' }),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  bulkTaskSchedulerActionsResponse200: t.Object({ data: t.Optional(t.Array(TaskSchedulerSchema)) }),
  getTaskStatusesQuery: t.Object({
    include: t.Optional(t.String({ example: 'first_load' })),
    index: t.Optional(t.String({ example: 'user' })),
    per_page: t.Optional(t.Integer({ maximum: 9007199254740991, example: 20 })),
    page: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1 })),
    sort: t.Optional(t.Array(t.String(), { example: ['sort_order|asc'] })),
  }),
  getTaskStatusesHeaders: t.Object({
    'x-api-token': t.String({ example: 'TOKEN' }),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  getTaskStatusesResponse200: t.Object({
    data: t.Optional(t.Array(TaskStatusSchema)),
    meta: t.Optional(MetaSchema),
  }),
  storeTaskStatusQuery: t.Object({ include: t.Optional(t.String({ example: 'first_load' })) }),
  storeTaskStatusHeaders: t.Object({
    'x-api-token': t.String({ example: 'TOKEN' }),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  storeTaskStatusResponse200: t.Object({ data: t.Optional(TaskStatusSchema) }),
  getTaskStatussCreateQuery: t.Object({ include: t.Optional(t.String({ example: 'first_load' })) }),
  getTaskStatussCreateHeaders: t.Object({
    'x-api-token': t.String({ example: 'TOKEN' }),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  getTaskStatussCreateResponse200: t.Object({ data: t.Optional(TaskStatusSchema) }),
  showTaskStatusParams: t.Object({ id: t.String() }),
  showTaskStatusQuery: t.Object({ include: t.Optional(t.String({ example: 'first_load' })) }),
  showTaskStatusHeaders: t.Object({
    'x-api-token': t.String({ example: 'TOKEN' }),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  showTaskStatusResponse200: t.Object({ data: t.Optional(TaskStatusSchema) }),
  updateTaskStatusParams: t.Object({ id: t.String() }),
  updateTaskStatusQuery: t.Object({ include: t.Optional(t.String({ example: 'first_load' })) }),
  updateTaskStatusHeaders: t.Object({
    'x-api-token': t.String({ example: 'TOKEN' }),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  updateTaskStatusResponse200: t.Object({ data: t.Optional(TaskStatusSchema) }),
  deleteTaskStatusParams: t.Object({ id: t.String() }),
  deleteTaskStatusQuery: t.Object({ include: t.Optional(t.String({ example: 'first_load' })) }),
  deleteTaskStatusHeaders: t.Object({
    'x-api-token': t.String({ example: 'TOKEN' }),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  deleteTaskStatusResponse200: t.Object({ data: t.Optional(TaskStatusSchema) }),
  editTaskStatussParams: t.Object({ id: t.String() }),
  editTaskStatussQuery: t.Object({ include: t.Optional(t.String({ example: 'first_load' })) }),
  editTaskStatussHeaders: t.Object({
    'x-api-token': t.String({ example: 'TOKEN' }),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  editTaskStatussResponse200: t.Object({ data: t.Optional(TaskStatusSchema) }),
  bulkTaskStatussQuery: t.Object({ index: t.Optional(t.String({ example: 'user' })) }),
  bulkTaskStatussHeaders: t.Object({
    'x-api-token': t.String({ example: 'TOKEN' }),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  bulkTaskStatussResponse200: t.Object({ data: t.Optional(t.Array(TaskStatusSchema)) }),
  getTaxRatesQuery: t.Object({
    index: t.Optional(t.String({ example: 'user' })),
    per_page: t.Optional(t.Integer({ maximum: 9007199254740991, example: 20 })),
    page: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1 })),
    sort: t.Optional(t.Array(t.String(), { example: ['name|asc'] })),
  }),
  getTaxRatesResponse200: t.Object({
    data: t.Optional(t.Array(TaxRateSchema)),
    meta: t.Optional(MetaSchema),
  }),
  storeTaxRateHeaders: t.Object({
    'x-api-token': t.String({ example: 'TOKEN' }),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  storeTaxRateResponse200: t.Object({ data: t.Optional(TaxRateSchema) }),
  getTaxRateCreateHeaders: t.Object({
    'x-api-token': t.String({ example: 'TOKEN' }),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  getTaxRateCreateResponse200: t.Object({ data: t.Optional(TaxRateSchema) }),
  showTaxRateParams: t.Object({ id: t.String() }),
  showTaxRateHeaders: t.Object({
    'x-api-token': t.String({ example: 'TOKEN' }),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  showTaxRateResponse200: t.Object({ data: t.Optional(TaxRateSchema) }),
  updateTaxRateParams: t.Object({ id: t.String() }),
  updateTaxRateHeaders: t.Object({
    'x-api-token': t.String({ example: 'TOKEN' }),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  updateTaxRateResponse200: t.Object({ data: t.Optional(TaxRateSchema) }),
  deleteTaxRateParams: t.Object({ id: t.String() }),
  deleteTaxRateHeaders: t.Object({
    'x-api-token': t.String({ example: 'TOKEN' }),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  deleteTaxRateResponse200: t.Object({ data: t.Optional(TaxRateSchema) }),
  editTaxRateParams: t.Object({ id: t.String() }),
  editTaxRateHeaders: t.Object({
    'x-api-token': t.String({ example: 'TOKEN' }),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  editTaxRateResponse200: t.Object({ data: t.Optional(TaxRateSchema) }),
  bulkTaxRatesQuery: t.Object({ index: t.Optional(t.String({ example: 'user' })) }),
  bulkTaxRatesHeaders: t.Object({
    'x-api-token': t.String({ example: 'TOKEN' }),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  bulkTaxRatesResponse200: t.Object({ data: t.Optional(t.Array(TaxRateSchema)) }),
  getShowTemplateQuery: t.Object({
    per_page: t.Optional(t.Integer({ maximum: 9007199254740991, example: 20 })),
    page: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1 })),
  }),
  getShowTemplateHeaders: t.Object({ 'x-requested-with': t.String({ example: 'XMLHttpRequest' }) }),
  getShowTemplateBody: t.Object({
    subject: t.Optional(t.String({ description: 'The email template subject' })),
    body: t.Optional(t.String({ description: 'The email template body' })),
  }),
  getShowTemplateResponse200: t.Object({
    subject: t.Optional(t.String()),
    body: t.Optional(t.String()),
    wrapper: t.Optional(t.String()),
    raw_body: t.Optional(t.String()),
    raw_subject: t.Optional(t.String()),
  }),
  getTemplatePreviewParams: t.Object({ hash: t.String() }),
  getTemplatePreviewHeaders: t.Object({
    'x-api-token': t.String({ example: 'TOKEN' }),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  getTemplatePreviewBody: t.Object({}),
  postSearchHeaders: t.Object({
    'x-api-token': t.String({ example: 'TOKEN' }),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  postSearchBody: t.Object({}),
  postSearchResponse200: t.Object({
    clients: t.Optional(
      t.Array(
        t.Object({
          name: t.Optional(t.String()),
          type: t.Optional(t.String()),
          id: t.Optional(t.String()),
          path: t.Optional(t.String()),
        }),
      ),
    ),
    client_contacts: t.Optional(
      t.Array(
        t.Object({
          name: t.Optional(t.String()),
          type: t.Optional(t.String()),
          id: t.Optional(t.String()),
          path: t.Optional(t.String()),
        }),
      ),
    ),
    invoices: t.Optional(
      t.Array(
        t.Object({
          name: t.Optional(t.String()),
          type: t.Optional(t.String()),
          id: t.Optional(t.String()),
          path: t.Optional(t.String()),
        }),
      ),
    ),
    projects: t.Optional(
      t.Array(
        t.Object({
          name: t.Optional(t.String()),
          type: t.Optional(t.String()),
          id: t.Optional(t.String()),
          path: t.Optional(t.String()),
        }),
      ),
    ),
    settings: t.Optional(
      t.Array(
        t.Object({
          name: t.Optional(t.String()),
          heading: t.Optional(t.String()),
          type: t.Optional(t.String()),
          id: t.Optional(t.String()),
          path: t.Optional(t.String()),
          keywords: t.Optional(t.String()),
        }),
      ),
    ),
  }),
  getTokensQuery: t.Object({
    include: t.Optional(t.String({ example: 'first_load' })),
    index: t.Optional(t.String({ example: 'user' })),
    per_page: t.Optional(t.Integer({ maximum: 9007199254740991, example: 20 })),
    page: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1 })),
    sort: t.Optional(t.Array(t.String(), { example: ['name|asc'] })),
  }),
  getTokensHeaders: t.Object({
    'x-api-token': t.String({ example: 'TOKEN' }),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  getTokensResponse200: t.Object({
    data: t.Optional(t.Array(CompanyTokenSchema)),
    meta: t.Optional(MetaSchema),
  }),
  storeTokenQuery: t.Object({ include: t.Optional(t.String({ example: 'first_load' })) }),
  storeTokenHeaders: t.Object({
    'x-api-token': t.String({ example: 'TOKEN' }),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  storeTokenResponse200: t.Object({ data: t.Optional(CompanyTokenSchema) }),
  showTokenParams: t.Object({ id: t.String() }),
  showTokenQuery: t.Object({ include: t.Optional(t.String({ example: 'first_load' })) }),
  showTokenHeaders: t.Object({
    'x-api-token': t.String({ example: 'TOKEN' }),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  showTokenResponse200: t.Object({ data: t.Optional(CompanyTokenSchema) }),
  updateTokenParams: t.Object({ id: t.String() }),
  updateTokenQuery: t.Object({ include: t.Optional(t.String({ example: 'first_load' })) }),
  updateTokenHeaders: t.Object({
    'x-api-token': t.String({ example: 'TOKEN' }),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  updateTokenResponse200: t.Object({ data: t.Optional(CompanyTokenSchema) }),
  deleteTokenParams: t.Object({ id: t.String() }),
  deleteTokenQuery: t.Object({ include: t.Optional(t.String({ example: 'first_load' })) }),
  deleteTokenHeaders: t.Object({
    'x-api-token': t.String({ example: 'TOKEN' }),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  deleteTokenResponse200: t.Object({ data: t.Optional(CompanyTokenSchema) }),
  editTokenParams: t.Object({ id: t.String() }),
  editTokenQuery: t.Object({ include: t.Optional(t.String({ example: 'first_load' })) }),
  editTokenHeaders: t.Object({
    'x-api-token': t.String({ example: 'TOKEN' }),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  editTokenResponse200: t.Object({ data: t.Optional(CompanyTokenSchema) }),
  getTokensCreateQuery: t.Object({ include: t.Optional(t.String({ example: 'first_load' })) }),
  getTokensCreateHeaders: t.Object({
    'x-api-token': t.String({ example: 'TOKEN' }),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  getTokensCreateResponse200: t.Object({ data: t.Optional(CompanyTokenSchema) }),
  bulkTokensQuery: t.Object({ index: t.Optional(t.String({ example: 'user' })) }),
  bulkTokensHeaders: t.Object({
    'x-api-token': t.String({ example: 'TOKEN' }),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  bulkTokensResponse200: t.Object({ data: t.Optional(t.Array(CompanyTokenSchema)) }),
  getUsersQuery: t.Object({
    include: t.Optional(t.String({ example: 'first_load' })),
    per_page: t.Optional(t.Integer({ maximum: 9007199254740991, example: 20 })),
    page: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1 })),
    sort: t.Optional(t.Array(t.String(), { example: ['first_name|asc', 'email|asc'] })),
  }),
  getUsersHeaders: t.Object({
    'x-api-token': t.String({ example: 'TOKEN' }),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  getUsersResponse200: t.Object({
    data: t.Optional(t.Array(UserSchema)),
    meta: t.Optional(MetaSchema),
  }),
  storeUserQuery: t.Object({ include: t.Optional(t.String({ example: 'first_load' })) }),
  storeUserHeaders: t.Object({
    'x-api-token': t.String({ example: 'TOKEN' }),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  storeUserResponse200: t.Object({ data: t.Optional(UserSchema) }),
  getUsersCreateQuery: t.Object({ include: t.Optional(t.String({ example: 'first_load' })) }),
  getUsersCreateHeaders: t.Object({
    'x-api-token': t.String({ example: 'TOKEN' }),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  getUsersCreateResponse200: t.Object({ data: t.Optional(UserSchema) }),
  showUserParams: t.Object({ user: t.String() }),
  showUserQuery: t.Object({ include: t.Optional(t.String({ example: 'first_load' })) }),
  showUserHeaders: t.Object({
    'x-api-token': t.String({ example: 'TOKEN' }),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  showUserResponse200: t.Object({ data: t.Optional(UserSchema) }),
  updateUserParams: t.Object({ user: t.String() }),
  updateUserQuery: t.Object({ include: t.Optional(t.String({ example: 'first_load' })) }),
  updateUserHeaders: t.Object({
    'x-api-token': t.String({ example: 'TOKEN' }),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  updateUserResponse200: t.Object({ data: t.Optional(UserSchema) }),
  bulkUsersQuery: t.Object({ index: t.Optional(t.String({ example: 'user' })) }),
  bulkUsersHeaders: t.Object({
    'x-api-token': t.String({ example: 'TOKEN' }),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  bulkUsersResponse200: t.Object({ data: t.Optional(t.Array(UserSchema)) }),
  detachUserParams: t.Object({ user: t.String() }),
  detachUserQuery: t.Object({ include: t.Optional(t.String({ example: 'first_load' })) }),
  detachUserHeaders: t.Object({
    'x-api-token': t.String({ example: 'TOKEN' }),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  detachUserResponse200: t.Object({ message: t.Optional(t.String()) }),
  inviteUserParams: t.Object({ user: t.String() }),
  inviteUserQuery: t.Object({ include: t.Optional(t.String({ example: 'first_load' })) }),
  inviteUserHeaders: t.Object({
    'x-api-token': t.String({ example: 'TOKEN' }),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  inviteUserResponse200: t.Object({ message: t.Optional(t.String()) }),
  inviteUserReconfirmParams: t.Object({ user: t.String() }),
  inviteUserReconfirmQuery: t.Object({ include: t.Optional(t.String({ example: 'first_load' })) }),
  inviteUserReconfirmHeaders: t.Object({
    'x-api-token': t.String({ example: 'TOKEN' }),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  inviteUserReconfirmResponse200: t.Object({ message: t.Optional(t.String()) }),
  getWebhooksQuery: t.Object({
    include: t.Optional(t.String({ example: 'first_load' })),
    index: t.Optional(t.String({ example: 'user' })),
    per_page: t.Optional(t.Integer({ maximum: 9007199254740991, example: 20 })),
    page: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1 })),
    sort: t.Optional(t.Array(t.String(), { example: ['created_at|desc'] })),
  }),
  getWebhooksHeaders: t.Object({
    'x-api-token': t.String({ example: 'TOKEN' }),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  getWebhooksResponse200: t.Object({
    data: t.Optional(t.Array(WebhookSchema)),
    meta: t.Optional(MetaSchema),
  }),
  storeWebhookQuery: t.Object({ include: t.Optional(t.String({ example: 'first_load' })) }),
  storeWebhookHeaders: t.Object({
    'x-api-token': t.String({ example: 'TOKEN' }),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  storeWebhookResponse200: t.Object({ data: t.Optional(WebhookSchema) }),
  showWebhookParams: t.Object({ webhook: t.String() }),
  showWebhookQuery: t.Object({ include: t.Optional(t.String({ example: 'first_load' })) }),
  showWebhookHeaders: t.Object({
    'x-api-token': t.String({ example: 'TOKEN' }),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  showWebhookResponse200: t.Object({ data: t.Optional(WebhookSchema) }),
  updateWebhookParams: t.Object({ webhook: t.String() }),
  updateWebhookQuery: t.Object({ include: t.Optional(t.String({ example: 'first_load' })) }),
  updateWebhookHeaders: t.Object({
    'x-api-token': t.String({ example: 'TOKEN' }),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  updateWebhookResponse200: t.Object({ data: t.Optional(WebhookSchema) }),
  deleteWebhookParams: t.Object({ webhook: t.String() }),
  deleteWebhookQuery: t.Object({ include: t.Optional(t.String({ example: 'first_load' })) }),
  deleteWebhookHeaders: t.Object({
    'x-api-token': t.String({ example: 'TOKEN' }),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  deleteWebhookResponse200: t.Object({ data: t.Optional(WebhookSchema) }),
  editWebhookParams: t.Object({ webhook: t.String() }),
  editWebhookQuery: t.Object({ include: t.Optional(t.String({ example: 'first_load' })) }),
  editWebhookHeaders: t.Object({
    'x-api-token': t.String({ example: 'TOKEN' }),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  editWebhookResponse200: t.Object({ data: t.Optional(WebhookSchema) }),
  getWebhooksCreateQuery: t.Object({ include: t.Optional(t.String({ example: 'first_load' })) }),
  getWebhooksCreateHeaders: t.Object({
    'x-api-token': t.String({ example: 'TOKEN' }),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  getWebhooksCreateResponse200: t.Object({ data: t.Optional(WebhookSchema) }),
  bulkWebhooksQuery: t.Object({ index: t.Optional(t.String({ example: 'user' })) }),
  bulkWebhooksHeaders: t.Object({
    'x-api-token': t.String({ example: 'TOKEN' }),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  bulkWebhooksResponse200: t.Object({ data: t.Optional(t.Array(WebhookSchema)) }),
  postReportsVendorsHeaders: t.Object({
    'x-api-token': t.String({ example: 'TOKEN' }),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  postReportsVendorsBody: t.Object({
    date_range: t.Optional(t.String()),
    report_keys: t.Optional(t.Array(t.Object({}))),
    send_email: t.Optional(t.Boolean()),
  }),
  postReportsVendorsResponse200: t.Object({ message: t.Optional(t.String()) }),
  postReportsPurchaseOrdersHeaders: t.Object({
    'x-api-token': t.String({ example: 'TOKEN' }),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  postReportsPurchaseOrdersBody: t.Object({
    date_range: t.Optional(t.String()),
    report_keys: t.Optional(t.Array(t.Object({}))),
    send_email: t.Optional(t.Boolean()),
  }),
  postReportsPurchaseOrdersResponse200: t.Object({ message: t.Optional(t.String()) }),
  postReportsPurchaseOrderItemsHeaders: t.Object({
    'x-api-token': t.String({ example: 'TOKEN' }),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  postReportsPurchaseOrderItemsBody: t.Object({
    date_range: t.Optional(t.String()),
    report_keys: t.Optional(t.Array(t.Object({}))),
    send_email: t.Optional(t.Boolean()),
  }),
  postReportsPurchaseOrderItemsResponse200: t.Object({ message: t.Optional(t.String()) }),
  postReportsRecurringInvoiceItemsHeaders: t.Object({
    'x-api-token': t.String({ example: 'TOKEN' }),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  postReportsRecurringInvoiceItemsBody: t.Object({
    date_range: t.Optional(t.String()),
    report_keys: t.Optional(t.Array(t.Object({}))),
    send_email: t.Optional(t.Boolean()),
  }),
  postReportsRecurringInvoiceItemsResponse200: t.Object({ message: t.Optional(t.String()) }),
  postReportsLocationsHeaders: t.Object({
    'x-api-token': t.String({ example: 'TOKEN' }),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  postReportsLocationsBody: t.Object({
    date_range: t.Optional(t.String()),
    report_keys: t.Optional(t.Array(t.Object({}))),
    send_email: t.Optional(t.Boolean()),
  }),
  postReportsLocationsResponse200: t.Object({ message: t.Optional(t.String()) }),
  postReportsClientLocationsHeaders: t.Object({
    'x-api-token': t.String({ example: 'TOKEN' }),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  postReportsClientLocationsBody: t.Object({
    date_range: t.Optional(t.String()),
    report_keys: t.Optional(t.Array(t.Object({}))),
    send_email: t.Optional(t.Boolean()),
  }),
  postReportsClientLocationsResponse200: t.Object({ message: t.Optional(t.String()) }),
  getSubscriptionsStepsHeaders: t.Object({
    'x-api-token': t.String({ example: 'TOKEN' }),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  getSubscriptionsStepsResponse200: t.Object({
    'App\\Livewire\\BillingPortal\\Authentication\\Login': t.Optional(
      t.Object({ id: t.Optional(t.String()), dependencies: t.Optional(t.Array(t.Object({}))) }),
    ),
    'App\\Livewire\\BillingPortal\\Authentication\\RegisterOrLogin': t.Optional(
      t.Object({ id: t.Optional(t.String()), dependencies: t.Optional(t.Array(t.Object({}))) }),
    ),
    'App\\Livewire\\BillingPortal\\Authentication\\Register': t.Optional(
      t.Object({ id: t.Optional(t.String()), dependencies: t.Optional(t.Array(t.Object({}))) }),
    ),
    'App\\Livewire\\BillingPortal\\Cart\\Cart': t.Optional(
      t.Object({ id: t.Optional(t.String()), dependencies: t.Optional(t.Array(t.Object({}))) }),
    ),
  }),
  postRefreshReactHeaders: t.Object({
    'x-api-token': t.String({ example: 'TOKEN' }),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  postRefreshReactBody: t.Object({
    created_at: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    updated_at: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  postRefreshReactResponse200: t.Object({
    data: t.Optional(t.Array(CompanyUserSchema)),
    meta: t.Optional(MetaSchema),
  }),
  postLoginPrecheckHeaders: t.Object({
    'x-api-token': t.String({ example: 'TOKEN' }),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  postLoginPrecheckBody: t.Object({ email: t.Optional(t.String()) }),
  postLoginPrecheckResponse200: t.Object({
    methods: t.Optional(t.Array(t.String())),
    secret_required: t.Optional(t.Boolean()),
  }),
  postCompanyGatewaysCompanyGatewayCloneParams: t.Object({ company_gateway: t.String() }),
  postCompanyGatewaysCompanyGatewayCloneHeaders: t.Object({
    'x-api-token': t.String({ example: 'TOKEN' }),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  postCompanyGatewaysCompanyGatewayCloneResponse200: t.Object({
    data: t.Optional(CompanyGatewaySchema),
  }),
  postWebhooksWebhookRetryParams: t.Object({ webhook: t.String() }),
  postWebhooksWebhookRetryHeaders: t.Object({
    'x-api-token': t.String({ example: 'TOKEN' }),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  postWebhooksWebhookRetryBody: t.Object({
    entity: t.Optional(t.String()),
    entity_id: t.Optional(t.String()),
  }),
  postWebhooksWebhookRetryResponse200: t.Object({ data: t.Optional(WebhookSchema) }),
  postFiltersEntityParams: t.Object({ entity: t.String() }),
  postFiltersEntityHeaders: t.Object({
    'x-api-token': t.String({ example: 'TOKEN' }),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  postFiltersEntityResponse200: t.Array(t.String()),
  postLivePreviewHeaders: t.Object({
    'x-api-token': t.String({ example: 'TOKEN' }),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  postLivePreviewBody: t.Object({
    entity: t.Optional(t.String()),
    entity_id: t.Optional(t.String()),
    client_id: t.Optional(t.String()),
    line_items: t.Optional(
      t.Array(
        t.Object({
          product_key: t.Optional(t.String()),
          notes: t.Optional(t.String()),
          cost: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          quantity: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        }),
      ),
    ),
  }),
  getCompaniesCompanyLogoParams: t.Object({ company: t.String() }),
  getCompaniesCompanyLogoHeaders: t.Object({
    'x-api-token': t.String({ example: 'TOKEN' }),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  getDocumentsDocumentDownloadParams: t.Object({ document: t.String() }),
  getDocumentsDocumentDownloadHeaders: t.Object({
    'x-api-token': t.String({ example: 'TOKEN' }),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  putCompanyUsersUserParams: t.Object({ user: t.String() }),
  putCompanyUsersUserHeaders: t.Object({
    'x-api-token': t.String({ example: 'TOKEN' }),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  putCompanyUsersUserBody: t.Object({
    company_user: t.Optional(
      t.Object({ notifications: t.Optional(t.Object({ email: t.Optional(t.Array(t.String())) })) }),
    ),
  }),
  putCompanyUsersUserResponse200: t.Object({ data: t.Optional(CompanyUserRefSchema) }),
  putCompanyUsersUserFlutterSettingsParams: t.Object({ user: t.String() }),
  putCompanyUsersUserFlutterSettingsQuery: t.Object({
    include: t.Optional(t.String({ example: 'first_load' })),
  }),
  putCompanyUsersUserFlutterSettingsHeaders: t.Object({
    'x-api-token': t.String({ example: 'TOKEN' }),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  putCompanyUsersUserFlutterSettingsBody: t.Object({
    flutter_settings: t.Object(
      {},
      {
        example: {
          'dashboard.panels': ['overview|1', 'activity|0'],
          'saved_views.4f1c2e9a-5b7d-4c3e-9a1f-2d8e6b0c7a51': {
            name: 'Overdue',
            entity_type: 'invoice',
          },
          welcome: null,
        },
      },
    ),
  }),
  putCompanyUsersUserFlutterSettingsResponse200: t.Object({ data: t.Optional(UserSchema) }),
  getCreditsQuery: t.Object({
    include: t.Optional(t.String({ example: 'first_load' })),
    index: t.Optional(t.String({ example: 'user' })),
    per_page: t.Optional(t.Integer({ maximum: 9007199254740991, example: 20 })),
    page: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1 })),
    sort: t.Optional(t.Array(t.String(), { example: ['number|asc', 'balance|desc'] })),
  }),
  getCreditsHeaders: t.Object({
    'x-api-token': t.String({ example: 'TOKEN' }),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  getCreditsResponse200: t.Object({
    data: t.Optional(t.Array(CreditSchema)),
    meta: t.Optional(MetaSchema),
  }),
  storeCreditQuery: t.Object({ include: t.Optional(t.String({ example: 'first_load' })) }),
  storeCreditHeaders: t.Object({
    'x-api-token': t.String({ example: 'TOKEN' }),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  storeCreditResponse200: t.Object({ data: t.Optional(CreditSchema) }),
  showCreditParams: t.Object({ credit: t.String() }),
  showCreditQuery: t.Object({ include: t.Optional(t.String({ example: 'first_load' })) }),
  showCreditHeaders: t.Object({
    'x-api-token': t.String({ example: 'TOKEN' }),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  showCreditResponse200: t.Object({ data: t.Optional(CreditSchema) }),
  updateCreditParams: t.Object({ credit: t.String() }),
  updateCreditQuery: t.Object({ include: t.Optional(t.String({ example: 'first_load' })) }),
  updateCreditHeaders: t.Object({
    'x-api-token': t.String({ example: 'TOKEN' }),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  updateCreditResponse200: t.Object({ data: t.Optional(CreditSchema) }),
  deleteCreditParams: t.Object({ credit: t.String() }),
  deleteCreditQuery: t.Object({ include: t.Optional(t.String({ example: 'first_load' })) }),
  deleteCreditHeaders: t.Object({
    'x-api-token': t.String({ example: 'TOKEN' }),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  deleteCreditResponse200: t.Object({ data: t.Optional(CreditSchema) }),
  editCreditParams: t.Object({ credit: t.String() }),
  editCreditQuery: t.Object({ include: t.Optional(t.String({ example: 'first_load' })) }),
  editCreditHeaders: t.Object({
    'x-api-token': t.String({ example: 'TOKEN' }),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  editCreditResponse200: t.Object({ data: t.Optional(CreditSchema) }),
  getCreditsCreateQuery: t.Object({ include: t.Optional(t.String({ example: 'first_load' })) }),
  getCreditsCreateHeaders: t.Object({
    'x-api-token': t.String({ example: 'TOKEN' }),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  getCreditsCreateResponse200: t.Object({ data: t.Optional(CreditSchema) }),
  bulkCreditsQuery: t.Object({ index: t.Optional(t.String({ example: 'user' })) }),
  bulkCreditsHeaders: t.Object({
    'x-api-token': t.String({ example: 'TOKEN' }),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  bulkCreditsResponse200: t.Object({ data: t.Optional(t.Array(CreditSchema)) }),
  downloadCreditParams: t.Object({ invitation_key: t.String() }),
  downloadCreditQuery: t.Object({ include: t.Optional(t.String({ example: 'first_load' })) }),
  downloadCreditHeaders: t.Object({
    'x-api-token': t.String({ example: 'TOKEN' }),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  uploadCreditsParams: t.Object({ credit: t.String() }),
  uploadCreditsQuery: t.Object({ include: t.Optional(t.String({ example: 'first_load' })) }),
  uploadCreditsHeaders: t.Object({
    'x-api-token': t.String({ example: 'TOKEN' }),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  uploadCreditsBody: t.Form({
    _method: t.Optional(t.String({ example: 'PUT' })),
    documents: t.Optional(t.Files()),
  }),
  uploadCreditsResponse200: t.Object({ data: t.Optional(CreditSchema) }),
  actionCreditParams: t.Object({
    credit: t.String(),
    action: t.UnionEnum(
      [
        'mark_paid',
        'clone_to_credit',
        'mark_sent',
        'archive',
        'restore',
        'delete',
        'email',
        'send_email',
        'download',
      ],
      { default: undefined },
    ),
  }),
  actionCreditHeaders: t.Object({
    'x-api-token': t.String({ example: 'TOKEN' }),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  actionCreditResponse200: t.Object({ data: t.Optional(CreditSchema) }),
  showDocumentParams: t.Object({ document: t.String() }),
  showDocumentHeaders: t.Object({
    'x-api-token': t.String({ example: 'TOKEN' }),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  showDocumentResponse200: t.Object({ data: t.Optional(DocumentSchema) }),
  updateDocumentParams: t.Object({ document: t.String() }),
  updateDocumentHeaders: t.Object({
    'x-api-token': t.String({ example: 'TOKEN' }),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  updateDocumentResponse200: t.Object({ data: t.Optional(DocumentSchema) }),
  deleteDocumentsDocumentParams: t.Object({ document: t.String() }),
  deleteDocumentsDocumentHeaders: t.Object({
    'x-api-token': t.String({ example: 'TOKEN' }),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  deleteDocumentsDocumentResponse200: t.Object({ message: t.Optional(t.String()) }),
  editDocumentParams: t.Object({ document: t.String() }),
  editDocumentHeaders: t.Object({
    'x-api-token': t.String({ example: 'TOKEN' }),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  editDocumentResponse200: t.Object({ data: t.Optional(DocumentSchema) }),
  bulkDocumentHeaders: t.Object({
    'x-api-token': t.String({ example: 'TOKEN' }),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  bulkDocumentResponse200: t.Union([
    t.Object({ data: t.Array(DocumentSchema), meta: t.Optional(MetaSchema) }),
    t.Object({ message: t.String() }),
  ]),
  getTagsQuery: t.Object({
    index: t.Optional(t.String({ example: 'user' })),
    per_page: t.Optional(t.Integer({ maximum: 9007199254740991, example: 20 })),
    page: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1 })),
    entity_type: t.UnionEnum(['task', 'project'], { default: undefined }),
    filter: t.Optional(t.String()),
    sort: t.Optional(t.String()),
  }),
  getTagsHeaders: t.Object({
    'x-api-token': t.String({ example: 'TOKEN' }),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  getTagsResponse200: t.Object({
    data: t.Optional(t.Array(TagSchema)),
    meta: t.Optional(MetaSchema),
  }),
  storeTagHeaders: t.Object({
    'x-api-token': t.String({ example: 'TOKEN' }),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  storeTagResponse200: t.Object({ data: t.Optional(TagSchema) }),
  getTagsCreateHeaders: t.Object({
    'x-api-token': t.String({ example: 'TOKEN' }),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  getTagsCreateResponse200: t.Object({ data: t.Optional(TagSchema) }),
  showTagParams: t.Object({ id: t.String() }),
  showTagHeaders: t.Object({
    'x-api-token': t.String({ example: 'TOKEN' }),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  showTagResponse200: t.Object({ data: t.Optional(TagSchema) }),
  updateTagParams: t.Object({ id: t.String() }),
  updateTagHeaders: t.Object({
    'x-api-token': t.String({ example: 'TOKEN' }),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  updateTagBody: t.Object({
    name: t.Optional(t.String({ maxLength: 191, example: 'High priority' })),
    color: t.Optional(
      t.Union([t.String({ pattern: '^#(?:[0-9a-fA-F]{3}){1,2}$', example: '#FF5500' }), t.Null()]),
    ),
  }),
  updateTagResponse200: t.Object({ data: t.Optional(TagSchema) }),
  deleteTagParams: t.Object({ id: t.String() }),
  deleteTagHeaders: t.Object({
    'x-api-token': t.String({ example: 'TOKEN' }),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  deleteTagResponse200: t.Object({ data: t.Optional(TagSchema) }),
  editTagParams: t.Object({ id: t.String() }),
  editTagHeaders: t.Object({
    'x-api-token': t.String({ example: 'TOKEN' }),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  editTagResponse200: t.Object({ data: t.Optional(TagSchema) }),
  bulkTagsQuery: t.Object({
    action: t.UnionEnum(['archive', 'restore', 'delete'], { default: undefined }),
  }),
  bulkTagsHeaders: t.Object({
    'x-api-token': t.String({ example: 'TOKEN' }),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  bulkTagsResponse200: t.Object({ data: t.Optional(t.Array(TagSchema)) }),
  getLocationsQuery: t.Object({
    index: t.Optional(t.String({ example: 'user' })),
    per_page: t.Optional(t.Integer({ maximum: 9007199254740991, example: 20 })),
    page: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1 })),
    sort: t.Optional(t.Array(t.String(), { example: ['name|desc'] })),
    name: t.Optional(t.String()),
  }),
  getLocationsHeaders: t.Object({
    'x-api-token': t.String({ example: 'TOKEN' }),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  getLocationsResponse200: t.Object({ data: t.Optional(t.Array(LocationSchema)) }),
  storeLocationQuery: t.Object({ index: t.Optional(t.String({ example: 'user' })) }),
  storeLocationHeaders: t.Object({
    'x-api-token': t.String({ example: 'TOKEN' }),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  storeLocationResponse200: t.Object({ data: t.Optional(LocationSchema) }),
  showLocationParams: t.Object({ id: t.String() }),
  showLocationQuery: t.Object({ index: t.Optional(t.String({ example: 'user' })) }),
  showLocationHeaders: t.Object({
    'x-api-token': t.String({ example: 'TOKEN' }),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  showLocationResponse200: t.Object({ data: t.Optional(LocationSchema) }),
  updateLocationParams: t.Object({ id: t.String() }),
  updateLocationQuery: t.Object({ index: t.Optional(t.String({ example: 'user' })) }),
  updateLocationHeaders: t.Object({
    'x-api-token': t.String({ example: 'TOKEN' }),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  updateLocationResponse200: t.Object({ data: t.Optional(LocationSchema) }),
  deleteLocationParams: t.Object({ id: t.String() }),
  deleteLocationHeaders: t.Object({
    'x-api-token': t.String({ example: 'TOKEN' }),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  deleteLocationResponse200: t.Object({ data: t.Optional(LocationSchema) }),
  editLocationParams: t.Object({ id: t.String() }),
  editLocationQuery: t.Object({ index: t.Optional(t.String({ example: 'user' })) }),
  editLocationHeaders: t.Object({
    'x-api-token': t.String({ example: 'TOKEN' }),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  editLocationResponse200: t.Object({ data: t.Optional(LocationSchema) }),
  getLocationsCreateQuery: t.Object({ index: t.Optional(t.String({ example: 'user' })) }),
  getLocationsCreateHeaders: t.Object({
    'x-api-token': t.String({ example: 'TOKEN' }),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  getLocationsCreateResponse200: t.Object({ data: t.Optional(LocationSchema) }),
  bulkLocationsQuery: t.Object({ index: t.Optional(t.String({ example: 'user' })) }),
  bulkLocationsHeaders: t.Object({
    'x-api-token': t.String({ example: 'TOKEN' }),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  bulkLocationsResponse200: t.Object({ data: t.Optional(t.Array(LocationSchema)) }),
  getRecurringInvoicesQuery: t.Object({
    include: t.Optional(t.String({ example: 'first_load' })),
    index: t.Optional(t.String({ example: 'user' })),
    per_page: t.Optional(t.Integer({ maximum: 9007199254740991, example: 20 })),
    page: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1 })),
    sort: t.Optional(t.Array(t.String(), { example: ['number|asc', 'next_send_date|desc'] })),
    client_id: t.Optional(t.String()),
    created_at: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    updated_at: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    is_deleted: t.Optional(t.Boolean()),
    filter_deleted_clients: t.Optional(t.String()),
    vendor_id: t.Optional(t.String()),
    filter: t.Optional(t.String()),
    client_status: t.Optional(t.String()),
    number: t.Optional(t.String()),
    product_key: t.Optional(t.String()),
    next_send_between: t.Optional(t.String()),
    frequency_id: t.Optional(t.String()),
  }),
  getRecurringInvoicesHeaders: t.Object({
    'x-api-token': t.String({ example: 'TOKEN' }),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  getRecurringInvoicesResponse200: t.Object({
    data: t.Optional(t.Array(RecurringInvoiceSchema)),
    meta: t.Optional(MetaSchema),
  }),
  storeRecurringInvoiceQuery: t.Object({
    include: t.Optional(t.String({ example: 'first_load' })),
  }),
  storeRecurringInvoiceHeaders: t.Object({
    'x-api-token': t.String({ example: 'TOKEN' }),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  storeRecurringInvoiceResponse200: t.Object({ data: t.Optional(RecurringInvoiceSchema) }),
  showRecurringInvoiceParams: t.Object({ id: t.String() }),
  showRecurringInvoiceQuery: t.Object({ include: t.Optional(t.String({ example: 'first_load' })) }),
  showRecurringInvoiceHeaders: t.Object({
    'x-api-token': t.String({ example: 'TOKEN' }),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  showRecurringInvoiceResponse200: t.Object({ data: t.Optional(RecurringInvoiceSchema) }),
  updateRecurringInvoiceParams: t.Object({ id: t.String() }),
  updateRecurringInvoiceQuery: t.Object({
    include: t.Optional(t.String({ example: 'first_load' })),
  }),
  updateRecurringInvoiceHeaders: t.Object({
    'x-api-token': t.String({ example: 'TOKEN' }),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  updateRecurringInvoiceResponse200: t.Object({ data: t.Optional(RecurringInvoiceSchema) }),
  deleteRecurringInvoiceParams: t.Object({ id: t.String() }),
  deleteRecurringInvoiceQuery: t.Object({
    include: t.Optional(t.String({ example: 'first_load' })),
  }),
  deleteRecurringInvoiceHeaders: t.Object({
    'x-api-token': t.String({ example: 'TOKEN' }),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  deleteRecurringInvoiceResponse200: t.Object({ data: t.Optional(RecurringInvoiceSchema) }),
  editRecurringInvoiceParams: t.Object({ id: t.String() }),
  editRecurringInvoiceQuery: t.Object({ include: t.Optional(t.String({ example: 'first_load' })) }),
  editRecurringInvoiceHeaders: t.Object({
    'x-api-token': t.String({ example: 'TOKEN' }),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  editRecurringInvoiceResponse200: t.Object({ data: t.Optional(RecurringInvoiceSchema) }),
  getRecurringInvoicesCreateQuery: t.Object({
    include: t.Optional(t.String({ example: 'first_load' })),
  }),
  getRecurringInvoicesCreateHeaders: t.Object({
    'x-api-token': t.String({ example: 'TOKEN' }),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  getRecurringInvoicesCreateResponse200: t.Object({ data: t.Optional(RecurringInvoiceSchema) }),
  bulkRecurringInvoicesQuery: t.Object({ index: t.Optional(t.String({ example: 'user' })) }),
  bulkRecurringInvoicesHeaders: t.Object({
    'x-api-token': t.String({ example: 'TOKEN' }),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  bulkRecurringInvoicesBody: t.Object(
    {
      action: t.Optional(
        t.String({
          description:
            'The action to be performed, options include:  \n- `start`  \n  Starts (or restarts) the recurring invoice. **note** if the recurring invoice has been stopped for a long time, it will attempt to catch back up firing a new Invoice every hour per interval that has been missed.  \n  If you do not wish to have the recurring invoice catch up, you should set the next_send_date to the correct date you wish the recurring invoice to commence from.\n- `stop`  \n  Stops the recurring invoice. \n- `send_now`  \n  Force sends the recurring invoice - this option is only available when the recurring invoice is in a draft state.  \n- `restore`  \n  Restores the recurring invoice from an archived or deleted state.\n- `archive`  \n  Archives the recurring invoice. The recurring invoice will not fire in this state.\n- `delete`  \n  Deletes a recurring invoice.  \n',
        }),
      ),
      ids: t.Optional(
        t.Array(
          t.String({
            description:
              "Array of hashed IDs to be bulk 'actioned - ['D2J234DFA','D2J234DFA','D2J234DFA']",
          }),
        ),
      ),
    },
    { example: { action: 'start', ids: ['D2J234DFA', 'D2J234DFA', 'D2J234DFA'] } },
  ),
  bulkRecurringInvoicesResponse200: t.Object({ data: t.Optional(t.Array(RecurringInvoiceSchema)) }),
  uploadRecurringInvoiceParams: t.Object({ id: t.String() }),
  uploadRecurringInvoiceQuery: t.Object({
    include: t.Optional(t.String({ example: 'first_load' })),
  }),
  uploadRecurringInvoiceHeaders: t.Object({
    'x-api-token': t.String({ example: 'TOKEN' }),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  uploadRecurringInvoiceBody: t.Form({
    _method: t.Optional(t.String({ example: 'PUT' })),
    documents: t.Optional(t.Files()),
  }),
  uploadRecurringInvoiceResponse200: t.Object({ data: t.Optional(RecurringInvoiceSchema) }),
  getTasksQuery: t.Object({
    include: t.Optional(t.String({ example: 'first_load' })),
    index: t.Optional(t.String({ example: 'user' })),
    per_page: t.Optional(t.Integer({ maximum: 9007199254740991, example: 20 })),
    page: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1 })),
    sort: t.Optional(t.Array(t.String(), { example: ['due_date|asc', 'id|desc'] })),
  }),
  getTasksHeaders: t.Object({
    'x-api-token': t.String({ example: 'TOKEN' }),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  getTasksResponse200: t.Object({
    data: t.Optional(t.Array(TaskSchema)),
    meta: t.Optional(MetaSchema),
  }),
  storeTaskQuery: t.Object({ include: t.Optional(t.String({ example: 'first_load' })) }),
  storeTaskHeaders: t.Object({
    'x-api-token': t.String({ example: 'TOKEN' }),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  storeTaskResponse200: t.Object({ data: t.Optional(TaskSchema) }),
  showTaskParams: t.Object({ id: t.String() }),
  showTaskQuery: t.Object({ include: t.Optional(t.String({ example: 'first_load' })) }),
  showTaskHeaders: t.Object({
    'x-api-token': t.String({ example: 'TOKEN' }),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  showTaskResponse200: t.Object({ data: t.Optional(TaskSchema) }),
  updateTaskParams: t.Object({ id: t.String() }),
  updateTaskQuery: t.Object({ include: t.Optional(t.String({ example: 'first_load' })) }),
  updateTaskHeaders: t.Object({
    'x-api-token': t.String({ example: 'TOKEN' }),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  updateTaskResponse200: t.Object({ data: t.Optional(TaskSchema) }),
  deleteTaskParams: t.Object({ id: t.String() }),
  deleteTaskQuery: t.Object({ include: t.Optional(t.String({ example: 'first_load' })) }),
  deleteTaskHeaders: t.Object({
    'x-api-token': t.String({ example: 'TOKEN' }),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  deleteTaskResponse200: t.Object({ data: t.Optional(TaskSchema) }),
  editTaskParams: t.Object({ id: t.String() }),
  editTaskQuery: t.Object({ include: t.Optional(t.String({ example: 'first_load' })) }),
  editTaskHeaders: t.Object({
    'x-api-token': t.String({ example: 'TOKEN' }),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  editTaskResponse200: t.Object({ data: t.Optional(TaskSchema) }),
  getTasksCreateQuery: t.Object({ include: t.Optional(t.String({ example: 'first_load' })) }),
  getTasksCreateHeaders: t.Object({
    'x-api-token': t.String({ example: 'TOKEN' }),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  getTasksCreateResponse200: t.Object({ data: t.Optional(TaskSchema) }),
  bulkTasksQuery: t.Object({ index: t.Optional(t.String({ example: 'user' })) }),
  bulkTasksHeaders: t.Object({
    'x-api-token': t.String({ example: 'TOKEN' }),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  bulkTasksResponse200: t.Object({ data: t.Optional(t.Array(TaskSchema)) }),
  uploadTaskParams: t.Object({ id: t.String() }),
  uploadTaskQuery: t.Object({ include: t.Optional(t.String({ example: 'first_load' })) }),
  uploadTaskHeaders: t.Object({
    'x-api-token': t.String({ example: 'TOKEN' }),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  uploadTaskBody: t.Form({
    _method: t.Optional(t.String({ example: 'PUT' })),
    documents: t.Optional(t.Files()),
  }),
  uploadTaskResponse200: t.Object({ data: t.Optional(TaskSchema) }),
  sortTasksQuery: t.Object({ include: t.Optional(t.String({ example: 'first_load' })) }),
  sortTasksHeaders: t.Object({
    'x-api-token': t.String({ example: 'TOKEN' }),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  sortTasksResponse200: t.Object({ message: t.Optional(t.String()) }),
  setDefaultDesignHeaders: t.Object({
    'x-api-token': t.String({ example: 'TOKEN' }),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  setDefaultDesignResponse200: t.Object({ message: t.Optional(t.String()) }),
  getQuotesQuery: t.Object({
    include: t.Optional(t.String({ example: 'first_load' })),
    index: t.Optional(t.String({ example: 'user' })),
    per_page: t.Optional(t.Integer({ maximum: 9007199254740991, example: 20 })),
    page: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1 })),
    sort: t.Optional(t.Array(t.String(), { example: ['number|asc', 'id|desc'] })),
    status: t.Optional(t.String()),
    client_id: t.Optional(t.String()),
    created_at: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    updated_at: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    is_deleted: t.Optional(t.Boolean()),
    filter_deleted_clients: t.Optional(t.String()),
    vendor_id: t.Optional(t.String()),
    filter: t.Optional(t.String()),
    client_status: t.Optional(t.String()),
    number: t.Optional(t.String()),
  }),
  getQuotesHeaders: t.Object({
    'x-api-token': t.String({ example: 'TOKEN' }),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  getQuotesResponse200: t.Object({
    data: t.Optional(t.Array(QuoteSchema)),
    meta: t.Optional(MetaSchema),
  }),
  storeQuoteQuery: t.Object({ include: t.Optional(t.String({ example: 'first_load' })) }),
  storeQuoteHeaders: t.Object({
    'x-api-token': t.String({ example: 'TOKEN' }),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  storeQuoteResponse200: t.Object({ data: t.Optional(QuoteSchema) }),
  showQuoteParams: t.Object({ id: t.String() }),
  showQuoteQuery: t.Object({ include: t.Optional(t.String({ example: 'first_load' })) }),
  showQuoteHeaders: t.Object({
    'x-api-token': t.String({ example: 'TOKEN' }),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  showQuoteResponse200: t.Object({ data: t.Optional(QuoteSchema) }),
  updateQuoteParams: t.Object({ id: t.String() }),
  updateQuoteQuery: t.Object({ include: t.Optional(t.String({ example: 'first_load' })) }),
  updateQuoteHeaders: t.Object({
    'x-api-token': t.String({ example: 'TOKEN' }),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  updateQuoteResponse200: t.Object({ data: t.Optional(QuoteSchema) }),
  deleteQuoteParams: t.Object({ id: t.String() }),
  deleteQuoteQuery: t.Object({ include: t.Optional(t.String({ example: 'first_load' })) }),
  deleteQuoteHeaders: t.Object({
    'x-api-token': t.String({ example: 'TOKEN' }),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  deleteQuoteResponse200: t.Object({ data: t.Optional(QuoteSchema) }),
  editQuoteParams: t.Object({ id: t.String() }),
  editQuoteQuery: t.Object({ include: t.Optional(t.String({ example: 'first_load' })) }),
  editQuoteHeaders: t.Object({
    'x-api-token': t.String({ example: 'TOKEN' }),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  editQuoteResponse200: t.Object({ data: t.Optional(QuoteSchema) }),
  getQuotesCreateQuery: t.Object({ include: t.Optional(t.String({ example: 'first_load' })) }),
  getQuotesCreateHeaders: t.Object({
    'x-api-token': t.String({ example: 'TOKEN' }),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  getQuotesCreateResponse200: t.Object({ data: t.Optional(QuoteSchema) }),
  bulkQuotesQuery: t.Object({ index: t.Optional(t.String({ example: 'user' })) }),
  bulkQuotesHeaders: t.Object({
    'x-api-token': t.String({ example: 'TOKEN' }),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  bulkQuotesBody: t.Object(
    {
      action: t.Optional(
        t.String({
          description:
            'The action to be performed, options include:  \n- `approve`  \n  Bulk approve an array of quotes  \n- `convert`  \n  Bulk convert an array of quotes to invoices  \n- `send_email`  \n  Bulk send an array of quotes as emails  \n- `mark_sent`  \n  Bulk mark an array of quotes as sent  \n- `restore`  \n  Restores an array of quotes  \n- `delete`  \n  Deletes an array of invoices  \n- `archive`  \n  Archives an array of invoices  \n',
        }),
      ),
      ids: t.Optional(
        t.Array(
          t.String({
            description:
              "Array of hashed IDs to be bulk 'actioned - ['D2J234DFA','D2J234DFA','D2J234DFA']",
          }),
        ),
      ),
    },
    { example: { action: 'convert', ids: ['D2J234DFA', 'D2J234DFA', 'D2J234DFA'] } },
  ),
  bulkQuotesResponse200: t.Object({ data: t.Optional(t.Array(QuoteSchema)) }),
  actionQuoteParams: t.Object({ id: t.String(), action: t.String() }),
  actionQuoteQuery: t.Object({ include: t.Optional(t.String({ example: 'first_load' })) }),
  actionQuoteHeaders: t.Object({
    'x-api-token': t.String({ example: 'TOKEN' }),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  actionQuoteResponse200: t.Object({ data: t.Optional(QuoteSchema) }),
  downloadQuoteParams: t.Object({ invitation_key: t.String() }),
  downloadQuoteQuery: t.Object({ include: t.Optional(t.String({ example: 'first_load' })) }),
  downloadQuoteHeaders: t.Object({
    'x-api-token': t.String({ example: 'TOKEN' }),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  uploadQuoteParams: t.Object({ id: t.String() }),
  uploadQuoteQuery: t.Object({ include: t.Optional(t.String({ example: 'first_load' })) }),
  uploadQuoteHeaders: t.Object({
    'x-api-token': t.String({ example: 'TOKEN' }),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  uploadQuoteBody: t.Form({
    _method: t.Optional(t.String({ example: 'PUT' })),
    documents: t.Optional(t.Files()),
  }),
  uploadQuoteResponse200: t.Object({ data: t.Optional(QuoteSchema) }),
  getInvoicesQuery: t.Object({
    include: t.Optional(t.String({ example: 'first_load' })),
    index: t.Optional(t.String({ example: 'user' })),
    per_page: t.Optional(t.Integer({ maximum: 9007199254740991, example: 20 })),
    page: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1 })),
    sort: t.Optional(t.Array(t.String(), { example: ['number|asc', 'balance|desc'] })),
    status: t.Optional(t.String()),
    client_id: t.Optional(t.String()),
    created_at: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    updated_at: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    is_deleted: t.Optional(t.Boolean()),
    filter_deleted_clients: t.Optional(t.String()),
    vendor_id: t.Optional(t.String()),
    client_status: t.Optional(t.String()),
    number: t.Optional(t.String()),
    filter: t.Optional(t.String()),
    without_deleted_clients: t.Optional(t.String()),
    overdue: t.Optional(t.String()),
    payable: t.Optional(t.String()),
    private_notes: t.Optional(t.String()),
    date: t.Optional(t.String()),
    date_range: t.Optional(t.String()),
    status_id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  getInvoicesHeaders: t.Object({
    'x-api-token': t.String({ example: 'TOKEN' }),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  getInvoicesResponse200: t.Object({
    data: t.Optional(t.Array(InvoiceSchema)),
    meta: t.Optional(MetaSchema),
  }),
  storeInvoiceQuery: t.Object({ include: t.Optional(t.String({ example: 'first_load' })) }),
  storeInvoiceHeaders: t.Object({
    'x-api-token': t.String({ example: 'TOKEN' }),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  storeInvoiceResponse200: t.Object({ data: t.Optional(InvoiceSchema) }),
  showInvoiceParams: t.Object({ invoice: t.String() }),
  showInvoiceQuery: t.Object({ include: t.Optional(t.String({ example: 'first_load' })) }),
  showInvoiceHeaders: t.Object({
    'x-api-token': t.String({ example: 'TOKEN' }),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  showInvoiceResponse200: t.Object({ data: t.Optional(InvoiceSchema) }),
  updateInvoiceParams: t.Object({ invoice: t.String() }),
  updateInvoiceQuery: t.Object({ include: t.Optional(t.String({ example: 'first_load' })) }),
  updateInvoiceHeaders: t.Object({
    'x-api-token': t.String({ example: 'TOKEN' }),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  updateInvoiceResponse200: t.Object({ data: t.Optional(InvoiceSchema) }),
  deleteInvoiceParams: t.Object({ invoice: t.String() }),
  deleteInvoiceQuery: t.Object({ include: t.Optional(t.String({ example: 'first_load' })) }),
  deleteInvoiceHeaders: t.Object({
    'x-api-token': t.String({ example: 'TOKEN' }),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  deleteInvoiceResponse200: t.Object({ data: t.Optional(InvoiceSchema) }),
  editInvoiceParams: t.Object({ invoice: t.String() }),
  editInvoiceQuery: t.Object({ include: t.Optional(t.String({ example: 'first_load' })) }),
  editInvoiceHeaders: t.Object({
    'x-api-token': t.String({ example: 'TOKEN' }),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  editInvoiceResponse200: t.Object({ data: t.Optional(InvoiceSchema) }),
  getInvoiceCreateResponse200: t.Object({ data: t.Optional(InvoiceSchema) }),
  bulkInvoicesQuery: t.Object({ index: t.Optional(t.String({ example: 'user' })) }),
  bulkInvoicesHeaders: t.Object({
    'x-api-token': t.String({ example: 'TOKEN' }),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  bulkInvoicesBody: t.Object(
    {
      email_type: t.Optional(
        t.String({
          description:
            'The email type to be sent, when bulk emailing invoices options include:\n- `invoice` (default)\n- `quote`\n- `credit`\n- `payment`\n- `payment_partial`\n- `statement`\n- `reminder1`\n- `reminder2`\n- `reminder3`\n- `reminder_endless`\n- `custom1`\n- `custom2`\n- `custom3`\n- `purchase_order`\n- `email_quote_template_reminder1`\n',
        }),
      ),
      action: t.Optional(
        t.String({
          description:
            'The action to be performed, options include:  \n- `bulk_download`  \n  Bulk download an array of invoice PDFs (These are sent to the admin via email.)  \n- `download`  \n  Download a single PDF. (Returns a single PDF object)  \n- `bulk_print`  \n  Merges an array of Invoice PDFs for easy one click printing.  \n- `auto_bill`  \n  Attempts to automatically bill the invoices with the payment method on file.  \n- `clone_to_invoice`  \n  Returns a clone of the invoice.  \n- `clone_to_quote`  \n  Returns a quote cloned using the properties of the given invoice.  \n- `mark_paid`  \n  Marks an array of invoices as paid.  \n- `mark_sent`  \n  Marks an array of invoices as sent.  \n- `restore`  \n  Restores an array of invoices  \n- `delete`  \n  Deletes an array of invoices  \n- `archive`  \n  Archives an array of invoices  \n- `cancel`  \n  Cancels an array of invoices  \n- `email`  \n  Emails an array of invoices  \n- `send_email`  \n  Emails an array of invoices. Requires additional properties to be sent. `email_type`  \n',
        }),
      ),
      ids: t.Optional(
        t.Array(
          t.String({
            description:
              "Array of hashed IDs to be bulk 'actioned - ['D2J234DFA','D2J234DFA','D2J234DFA']",
          }),
        ),
      ),
    },
    { example: { action: 'bulk_download', ids: ['D2J234DFA', 'D2J234DFA', 'D2J234DFA'] } },
  ),
  bulkInvoicesResponse200: t.Object({ data: t.Optional(t.Array(InvoiceSchema)) }),
  actionInvoiceParams: t.Object({ invoice: t.String(), action: t.String() }),
  actionInvoiceQuery: t.Object({ include: t.Optional(t.String({ example: 'first_load' })) }),
  actionInvoiceHeaders: t.Object({
    'x-api-token': t.String({ example: 'TOKEN' }),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  actionInvoiceResponse200: t.Object({ data: t.Optional(InvoiceSchema) }),
  downloadInvoiceByInvitationParams: t.Object({ invitation_key: t.String() }),
  downloadInvoiceByInvitationQuery: t.Object({
    include: t.Optional(t.String({ example: 'first_load' })),
  }),
  downloadInvoiceByInvitationHeaders: t.Object({
    'x-api-token': t.String({ example: 'TOKEN' }),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  downloadInvoiceParams: t.Object({ invoice: t.String() }),
  downloadInvoiceHeaders: t.Object({
    'x-api-token': t.String({ example: 'TOKEN' }),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  getInvoiceDeliveryNoteParams: t.Object({ invoice: t.String() }),
  getInvoiceDeliveryNoteQuery: t.Object({
    include: t.Optional(t.String({ example: 'first_load' })),
  }),
  getInvoiceDeliveryNoteHeaders: t.Object({
    'x-api-token': t.String({ example: 'TOKEN' }),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  uploadInvoiceDocumentParams: t.Object({ invoice: t.String() }),
  uploadInvoiceDocumentQuery: t.Object({
    include: t.Optional(t.String({ example: 'first_load' })),
  }),
  uploadInvoiceDocumentHeaders: t.Object({
    'x-api-token': t.String({ example: 'TOKEN' }),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  uploadInvoiceDocumentBody: t.Form({
    _method: t.Optional(t.String({ example: 'PUT' })),
    documents: t.Optional(t.Files()),
  }),
  uploadInvoiceDocumentResponse200: t.Object({ data: t.Optional(InvoiceSchema) }),
  setInvoicePaymentScheduleParams: t.Object({ invoice: t.String() }),
  setInvoicePaymentScheduleHeaders: t.Object({
    'x-api-token': t.String({ example: 'TOKEN' }),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  setInvoicePaymentScheduleResponse200: t.Object({ data: t.Optional(InvoiceSchema) }),
  deleteInvoicePaymentScheduleParams: t.Object({ invoice: t.String() }),
  deleteInvoicePaymentScheduleHeaders: t.Object({
    'x-api-token': t.String({ example: 'TOKEN' }),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  deleteInvoicePaymentScheduleResponse200: t.Object({ data: t.Optional(InvoiceSchema) }),
  updateInvoiceRemindersHeaders: t.Object({
    'x-api-token': t.String({ example: 'TOKEN' }),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  updateInvoiceRemindersResponse200: t.Object({ message: t.Optional(t.String()) }),
  getProjectsQuery: t.Object({
    include: t.Optional(t.String({ example: 'first_load' })),
    index: t.Optional(t.String({ example: 'user' })),
    per_page: t.Optional(t.Integer({ maximum: 9007199254740991, example: 20 })),
    page: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1 })),
    sort: t.Optional(t.Array(t.String(), { example: ['name|asc', 'due_date|desc'] })),
  }),
  getProjectsHeaders: t.Object({
    'x-api-token': t.String({ example: 'TOKEN' }),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  getProjectsResponse200: t.Object({
    data: t.Optional(t.Array(ProjectSchema)),
    meta: t.Optional(MetaSchema),
  }),
  storeProjectQuery: t.Object({ include: t.Optional(t.String({ example: 'first_load' })) }),
  storeProjectHeaders: t.Object({
    'x-api-token': t.String({ example: 'TOKEN' }),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  storeProjectResponse200: t.Object({ data: t.Optional(ProjectSchema) }),
  showProjectParams: t.Object({ id: t.String() }),
  showProjectQuery: t.Object({ include: t.Optional(t.String({ example: 'first_load' })) }),
  showProjectHeaders: t.Object({
    'x-api-token': t.String({ example: 'TOKEN' }),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  showProjectResponse200: t.Object({ data: t.Optional(ProjectSchema) }),
  updateProjectParams: t.Object({ id: t.String() }),
  updateProjectQuery: t.Object({ include: t.Optional(t.String({ example: 'first_load' })) }),
  updateProjectHeaders: t.Object({
    'x-api-token': t.String({ example: 'TOKEN' }),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  updateProjectResponse200: t.Object({ data: t.Optional(ProjectSchema) }),
  deleteProjectParams: t.Object({ id: t.String() }),
  deleteProjectQuery: t.Object({ include: t.Optional(t.String({ example: 'first_load' })) }),
  deleteProjectHeaders: t.Object({
    'x-api-token': t.String({ example: 'TOKEN' }),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  deleteProjectResponse200: t.Object({ data: t.Optional(ProjectSchema) }),
  editProjectParams: t.Object({ id: t.String() }),
  editProjectQuery: t.Object({ include: t.Optional(t.String({ example: 'first_load' })) }),
  editProjectHeaders: t.Object({
    'x-api-token': t.String({ example: 'TOKEN' }),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  editProjectResponse200: t.Object({ data: t.Optional(ProjectSchema) }),
  getProjectsCreateQuery: t.Object({ include: t.Optional(t.String({ example: 'first_load' })) }),
  getProjectsCreateHeaders: t.Object({
    'x-api-token': t.String({ example: 'TOKEN' }),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  getProjectsCreateResponse200: t.Object({ data: t.Optional(ProjectSchema) }),
  bulkProjectsQuery: t.Object({ index: t.Optional(t.String({ example: 'user' })) }),
  bulkProjectsHeaders: t.Object({
    'x-api-token': t.String({ example: 'TOKEN' }),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  bulkProjectsResponse200: t.Object({ data: t.Optional(t.Array(ProjectSchema)) }),
  uploadProjectParams: t.Object({ id: t.String() }),
  uploadProjectQuery: t.Object({ include: t.Optional(t.String({ example: 'first_load' })) }),
  uploadProjectHeaders: t.Object({
    'x-api-token': t.String({ example: 'TOKEN' }),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  uploadProjectBody: t.Form({
    _method: t.Optional(t.String({ example: 'PUT' })),
    documents: t.Optional(t.Files()),
  }),
  uploadProjectResponse200: t.Object({ data: t.Optional(ProjectSchema) }),
  getVendorsQuery: t.Object({
    include: t.Optional(t.String({ example: 'first_load' })),
    index: t.Optional(t.String({ example: 'user' })),
    per_page: t.Optional(t.Integer({ maximum: 9007199254740991, example: 20 })),
    page: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1 })),
    sort: t.Optional(t.Array(t.String(), { example: ['name|asc', 'id|desc'] })),
  }),
  getVendorsHeaders: t.Object({
    'x-api-token': t.String({ example: 'TOKEN' }),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  getVendorsResponse200: t.Object({
    data: t.Optional(t.Array(VendorSchema)),
    meta: t.Optional(MetaSchema),
  }),
  storeVendorQuery: t.Object({ include: t.Optional(t.String({ example: 'first_load' })) }),
  storeVendorHeaders: t.Object({
    'x-api-token': t.String({ example: 'TOKEN' }),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  storeVendorResponse200: t.Object({ data: t.Optional(VendorSchema) }),
  showVendorParams: t.Object({ id: t.String() }),
  showVendorQuery: t.Object({ include: t.Optional(t.String({ example: 'first_load' })) }),
  showVendorHeaders: t.Object({
    'x-api-token': t.String({ example: 'TOKEN' }),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  showVendorResponse200: t.Object({ data: t.Optional(VendorSchema) }),
  updateVendorParams: t.Object({ id: t.String() }),
  updateVendorQuery: t.Object({ include: t.Optional(t.String({ example: 'first_load' })) }),
  updateVendorHeaders: t.Object({
    'x-api-token': t.String({ example: 'TOKEN' }),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  updateVendorResponse200: t.Object({ data: t.Optional(VendorSchema) }),
  deleteVendorParams: t.Object({ id: t.String() }),
  deleteVendorQuery: t.Object({ include: t.Optional(t.String({ example: 'first_load' })) }),
  deleteVendorHeaders: t.Object({
    'x-api-token': t.String({ example: 'TOKEN' }),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  deleteVendorResponse200: t.Object({ data: t.Optional(VendorSchema) }),
  editVendorParams: t.Object({ id: t.String() }),
  editVendorQuery: t.Object({ include: t.Optional(t.String({ example: 'first_load' })) }),
  editVendorHeaders: t.Object({
    'x-api-token': t.String({ example: 'TOKEN' }),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  editVendorResponse200: t.Object({ data: t.Optional(VendorSchema) }),
  getVendorsCreateQuery: t.Object({ include: t.Optional(t.String({ example: 'first_load' })) }),
  getVendorsCreateHeaders: t.Object({
    'x-api-token': t.String({ example: 'TOKEN' }),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  getVendorsCreateResponse200: t.Object({ data: t.Optional(VendorSchema) }),
  bulkVendorsQuery: t.Object({ index: t.Optional(t.String({ example: 'user' })) }),
  bulkVendorsHeaders: t.Object({
    'x-api-token': t.String({ example: 'TOKEN' }),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  bulkVendorsResponse200: t.Object({ data: t.Optional(t.Array(VendorSchema)) }),
  uploadVendorParams: t.Object({ id: t.String() }),
  uploadVendorQuery: t.Object({ include: t.Optional(t.String({ example: 'first_load' })) }),
  uploadVendorHeaders: t.Object({
    'x-api-token': t.String({ example: 'TOKEN' }),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  uploadVendorBody: t.Form({
    _method: t.Optional(t.String({ example: 'PUT' })),
    documents: t.Optional(t.Files()),
  }),
  uploadVendorResponse200: t.Object({ data: t.Optional(VendorSchema) }),
  getPaymentsQuery: t.Object({
    include: t.Optional(t.String({ example: 'first_load' })),
    index: t.Optional(t.String({ example: 'user' })),
    per_page: t.Optional(t.Integer({ maximum: 9007199254740991, example: 20 })),
    page: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1 })),
    sort: t.Optional(t.Array(t.String(), { example: ['date|desc', 'amount|asc'] })),
    status: t.Optional(t.String()),
    client_id: t.Optional(t.String()),
    created_at: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    updated_at: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    is_deleted: t.Optional(t.Boolean()),
    filter_deleted_clients: t.Optional(t.String()),
    vendor_id: t.Optional(t.String()),
    filter: t.Optional(t.String()),
    number: t.Optional(t.String()),
  }),
  getPaymentsHeaders: t.Object({
    'x-api-token': t.String({ example: 'TOKEN' }),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  getPaymentsResponse200: t.Object({
    data: t.Optional(t.Array(PaymentSchema)),
    meta: t.Optional(MetaSchema),
  }),
  storePaymentQuery: t.Object({
    include: t.Optional(t.String({ example: 'first_load' })),
    email_receipt: t.Optional(t.Boolean()),
  }),
  storePaymentHeaders: t.Object({
    'x-api-token': t.String({ example: 'TOKEN' }),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  storePaymentResponse200: t.Object({ data: t.Optional(PaymentSchema) }),
  showPaymentParams: t.Object({ id: t.String() }),
  showPaymentQuery: t.Object({ include: t.Optional(t.String({ example: 'first_load' })) }),
  showPaymentHeaders: t.Object({
    'x-api-token': t.String({ example: 'TOKEN' }),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  showPaymentResponse200: t.Object({ data: t.Optional(PaymentSchema) }),
  updatePaymentParams: t.Object({ id: t.String() }),
  updatePaymentQuery: t.Object({ include: t.Optional(t.String({ example: 'first_load' })) }),
  updatePaymentHeaders: t.Object({
    'x-api-token': t.String({ example: 'TOKEN' }),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  updatePaymentResponse200: t.Object({ data: t.Optional(PaymentSchema) }),
  deletePaymentParams: t.Object({ id: t.String() }),
  deletePaymentQuery: t.Object({ include: t.Optional(t.String({ example: 'first_load' })) }),
  deletePaymentHeaders: t.Object({
    'x-api-token': t.String({ example: 'TOKEN' }),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  deletePaymentResponse200: t.Object({ data: t.Optional(PaymentSchema) }),
  editPaymentParams: t.Object({ id: t.String() }),
  editPaymentQuery: t.Object({ include: t.Optional(t.String({ example: 'first_load' })) }),
  editPaymentHeaders: t.Object({
    'x-api-token': t.String({ example: 'TOKEN' }),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  editPaymentResponse200: t.Object({ data: t.Optional(PaymentSchema) }),
  getPaymentsCreateQuery: t.Object({ include: t.Optional(t.String({ example: 'first_load' })) }),
  getPaymentsCreateHeaders: t.Object({
    'x-api-token': t.String({ example: 'TOKEN' }),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  getPaymentsCreateResponse200: t.Object({ data: t.Optional(PaymentSchema) }),
  storeRefundQuery: t.Object({ include: t.Optional(t.String({ example: 'first_load' })) }),
  storeRefundHeaders: t.Object({
    'x-api-token': t.String({ example: 'TOKEN' }),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  storeRefundResponse200: t.Object({ data: t.Optional(PaymentSchema) }),
  bulkPaymentsQuery: t.Object({ index: t.Optional(t.String({ example: 'user' })) }),
  bulkPaymentsHeaders: t.Object({
    'x-api-token': t.String({ example: 'TOKEN' }),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  bulkPaymentsResponse200: t.Object({ data: t.Optional(t.Array(PaymentSchema)) }),
  uploadPaymentParams: t.Object({ id: t.String() }),
  uploadPaymentQuery: t.Object({ include: t.Optional(t.String({ example: 'first_load' })) }),
  uploadPaymentHeaders: t.Object({
    'x-api-token': t.String({ example: 'TOKEN' }),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  uploadPaymentBody: t.Form({
    _method: t.Optional(t.String({ example: 'PUT' })),
    documents: t.Optional(t.Files()),
  }),
  uploadPaymentResponse200: t.Object({ data: t.Optional(PaymentSchema) }),
  getClientEmailHistoryParams: t.Object({ client: t.String() }),
  getClientEmailHistoryHeaders: t.Object({
    'x-api-token': t.String({ example: 'TOKEN' }),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  getClientEmailHistoryResponse200: t.Array(t.Object({})),
  getEntityEmailHistoryHeaders: t.Object({
    'x-api-token': t.String({ example: 'TOKEN' }),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  getEntityEmailHistoryResponse200: t.Array(t.Object({})),
  getClientsQuery: t.Object({
    include: t.Optional(t.String()),
    index: t.Optional(t.String({ example: 'user' })),
    per_page: t.Optional(t.Integer({ maximum: 9007199254740991, example: 20 })),
    page: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1 })),
    sort: t.Optional(t.Array(t.String(), { example: ['name|desc', 'balance|asc'] })),
    status: t.Optional(t.String()),
    created_at: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    updated_at: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    is_deleted: t.Optional(t.Boolean()),
    filter_deleted_clients: t.Optional(t.String()),
    name: t.Optional(t.String()),
    balance: t.Optional(t.String()),
    between_balance: t.Optional(t.String()),
    email: t.Optional(t.String()),
    id_number: t.Optional(t.String()),
    number: t.Optional(t.String()),
    filter: t.Optional(t.String()),
    group: t.Optional(t.String()),
    client_id: t.Optional(t.String()),
  }),
  getClientsHeaders: t.Object({
    'x-api-token': t.String({ example: 'TOKEN' }),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  getClientsResponse200: t.Object({
    data: t.Optional(t.Array(ClientSchema)),
    meta: t.Optional(MetaSchema),
  }),
  storeClientQuery: t.Object({
    index: t.Optional(t.String({ example: 'user' })),
    include: t.Optional(t.String()),
  }),
  storeClientHeaders: t.Object({
    'x-api-token': t.String({ example: 'TOKEN' }),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  storeClientResponse200: t.Object({ data: t.Optional(ClientSchema) }),
  showClientParams: t.Object({ client: t.String() }),
  showClientQuery: t.Object({
    index: t.Optional(t.String({ example: 'user' })),
    include: t.Optional(t.String()),
  }),
  showClientHeaders: t.Object({
    'x-api-token': t.String({ example: 'TOKEN' }),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  showClientResponse200: t.Object({ data: t.Optional(ClientSchema) }),
  updateClientParams: t.Object({ client: t.String() }),
  updateClientQuery: t.Object({
    index: t.Optional(t.String({ example: 'user' })),
    include: t.Optional(t.String()),
  }),
  updateClientHeaders: t.Object({
    'x-api-token': t.String({ example: 'TOKEN' }),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  updateClientResponse200: t.Object({ data: t.Optional(ClientSchema) }),
  deleteClientParams: t.Object({ client: t.String() }),
  deleteClientQuery: t.Object({
    index: t.Optional(t.String({ example: 'user' })),
    include: t.Optional(t.String()),
  }),
  deleteClientHeaders: t.Object({
    'x-api-token': t.String({ example: 'TOKEN' }),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  deleteClientResponse200: t.Object({ data: t.Optional(ClientSchema) }),
  editClientParams: t.Object({ client: t.String() }),
  editClientQuery: t.Object({
    index: t.Optional(t.String({ example: 'user' })),
    include: t.Optional(t.String()),
  }),
  editClientHeaders: t.Object({
    'x-api-token': t.String({ example: 'TOKEN' }),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  editClientResponse200: t.Object({ data: t.Optional(ClientSchema) }),
  getClientsCreateQuery: t.Object({
    index: t.Optional(t.String({ example: 'user' })),
    include: t.Optional(t.String()),
  }),
  getClientsCreateHeaders: t.Object({
    'x-api-token': t.String({ example: 'TOKEN' }),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  getClientsCreateResponse200: t.Object({ data: t.Optional(ClientSchema) }),
  bulkClientsQuery: t.Object({
    index: t.Optional(t.String({ example: 'user' })),
    include: t.Optional(t.String()),
  }),
  bulkClientsHeaders: t.Object({
    'x-api-token': t.String({ example: 'TOKEN' }),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  bulkClientsResponse200: t.Object({ data: t.Optional(t.Array(ClientSchema)) }),
  uploadClientParams: t.Object({ client: t.String() }),
  uploadClientQuery: t.Object({
    index: t.Optional(t.String({ example: 'user' })),
    include: t.Optional(t.String()),
  }),
  uploadClientHeaders: t.Object({
    'x-api-token': t.String({ example: 'TOKEN' }),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  uploadClientBody: t.Form({
    _method: t.Optional(t.String({ example: 'POST' })),
    'documents[]': t.Optional(
      t.Files({
        example: ['@/path/to/document.pdf'],
        description:
          "Array of files to upload. The files should be sent with the key name 'documents[]'.\n\nSupported file types:\n- PDF (.pdf)\n- Word (.doc, .docx)\n- Excel (.xls, .xlsx)\n- Images (.jpg, .jpeg, .png)\n- Text (.txt)\n\nMaximum file size: 20MB per file\n",
      }),
    ),
  }),
  uploadClientResponse200: t.Object({ data: t.Optional(ClientSchema) }),
  purgeClientParams: t.Object({ client: t.String() }),
  purgeClientHeaders: t.Object({
    'x-api-token': t.String({ example: 'TOKEN' }),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
    'x-api-password': t.String({ example: 'supersecretpassword' }),
  }),
  purgeClientResponse200: t.Object({ message: t.Optional(t.String()) }),
  mergeClientParams: t.Object({ client: t.String(), mergeable_client_hashed_id: t.String() }),
  mergeClientQuery: t.Object({
    index: t.Optional(t.String({ example: 'user' })),
    include: t.Optional(t.String()),
  }),
  mergeClientHeaders: t.Object({
    'x-api-token': t.String({ example: 'TOKEN' }),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
    'x-api-password': t.String({ example: 'supersecretpassword' }),
  }),
  clientStatementQuery: t.Object({
    index: t.Optional(t.String({ example: 'user' })),
    include: t.Optional(t.String()),
    send_email: t.Optional(t.Boolean({ default: false })),
  }),
  clientStatementHeaders: t.Object({
    'x-api-token': t.String({ example: 'TOKEN' }),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  clientStatementBody: t.Object({
    start_date: t.Optional(
      t.String({ description: 'The start date of the statement period - format Y-m-d' }),
    ),
    end_date: t.Optional(
      t.String({ description: 'The start date of the statement period - format Y-m-d' }),
    ),
    client_id: t.Optional(t.String({ description: 'The hashed ID of the client' })),
    show_payments_table: t.Optional(
      t.Boolean({ description: 'Flag which determines if the payments table is shown' }),
    ),
    show_credits_table: t.Optional(
      t.Boolean({ description: 'Flag which determines if the credits table is shown' }),
    ),
    show_aging_table: t.Optional(
      t.Boolean({ description: 'Flag which determines if the aging table is shown' }),
    ),
  }),
  reactivateEmailParams: t.Object({ bounce_id: t.String() }),
  reactivateEmailQuery: t.Object({
    index: t.Optional(t.String({ example: 'user' })),
    include: t.Optional(t.String()),
  }),
  reactivateEmailHeaders: t.Object({
    'x-api-token': t.String({ example: 'TOKEN' }),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  updateClientTaxDataParams: t.Object({ client: t.String() }),
  updateClientTaxDataQuery: t.Object({
    index: t.Optional(t.String({ example: 'user' })),
    include: t.Optional(t.String()),
  }),
  updateClientTaxDataHeaders: t.Object({
    'x-api-token': t.String({ example: 'TOKEN' }),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  getClientDocumentsParams: t.Object({ client: t.String() }),
  getClientDocumentsQuery: t.Object({
    per_page: t.Optional(t.Integer({ maximum: 9007199254740991, example: 20 })),
    page: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1 })),
    filter: t.Optional(t.String()),
    sort: t.Optional(t.String()),
  }),
  getClientDocumentsHeaders: t.Object({
    'x-api-token': t.String({ example: 'TOKEN' }),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  getClientDocumentsResponse200: t.Object({
    data: t.Optional(t.Array(DocumentSchema)),
    meta: t.Optional(MetaSchema),
  }),
  getClientSettingsMapParams: t.Object({ client: t.String() }),
  getClientSettingsMapHeaders: t.Object({
    'x-api-token': t.String({ example: 'TOKEN' }),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  getClientSettingsMapResponse200: t.Object({
    group_settings: t.Optional(t.Array(t.Object({}))),
    client_settings: t.Optional(t.Array(t.Object({}))),
  }),
  getClientVatStatusParams: t.Object({ client: t.String() }),
  getClientVatStatusHeaders: t.Object({
    'x-api-token': t.String({ example: 'TOKEN' }),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  getClientVatStatusResponse200: t.Object({ message: t.Optional(t.Union([t.String(), t.Null()])) }),
  getPurchaseOrdersQuery: t.Object({
    include: t.Optional(t.String({ example: 'first_load' })),
    index: t.Optional(t.String({ example: 'user' })),
    per_page: t.Optional(t.Integer({ maximum: 9007199254740991, example: 20 })),
    page: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1 })),
    sort: t.Optional(t.Array(t.String(), { example: ['number|asc', 'date|desc'] })),
  }),
  getPurchaseOrdersHeaders: t.Object({
    'x-api-token': t.String({ example: 'TOKEN' }),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  getPurchaseOrdersResponse200: t.Object({
    data: t.Optional(t.Array(PurchaseOrderSchema)),
    meta: t.Optional(MetaSchema),
  }),
  storePurchaseOrderQuery: t.Object({ include: t.Optional(t.String({ example: 'first_load' })) }),
  storePurchaseOrderHeaders: t.Object({
    'x-api-token': t.String({ example: 'TOKEN' }),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  storePurchaseOrderResponse200: t.Object({ data: t.Optional(PurchaseOrderSchema) }),
  showPurchaseOrderParams: t.Object({ id: t.String() }),
  showPurchaseOrderQuery: t.Object({ include: t.Optional(t.String({ example: 'first_load' })) }),
  showPurchaseOrderHeaders: t.Object({
    'x-api-token': t.String({ example: 'TOKEN' }),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  showPurchaseOrderResponse200: t.Object({ data: t.Optional(PurchaseOrderSchema) }),
  updatePurchaseOrderParams: t.Object({ id: t.String() }),
  updatePurchaseOrderQuery: t.Object({ include: t.Optional(t.String({ example: 'first_load' })) }),
  updatePurchaseOrderHeaders: t.Object({
    'x-api-token': t.String({ example: 'TOKEN' }),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  updatePurchaseOrderResponse200: t.Object({ data: t.Optional(PurchaseOrderSchema) }),
  deletePurchaseOrderParams: t.Object({ id: t.String() }),
  deletePurchaseOrderQuery: t.Object({ include: t.Optional(t.String({ example: 'first_load' })) }),
  deletePurchaseOrderHeaders: t.Object({
    'x-api-token': t.String({ example: 'TOKEN' }),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  deletePurchaseOrderResponse200: t.Object({ data: t.Optional(PurchaseOrderSchema) }),
  editPurchaseOrderParams: t.Object({ id: t.String() }),
  editPurchaseOrderQuery: t.Object({ include: t.Optional(t.String({ example: 'first_load' })) }),
  editPurchaseOrderHeaders: t.Object({
    'x-api-token': t.String({ example: 'TOKEN' }),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  editPurchaseOrderResponse200: t.Object({ data: t.Optional(PurchaseOrderSchema) }),
  getPurchaseOrderCreateQuery: t.Object({
    include: t.Optional(t.String({ example: 'first_load' })),
  }),
  getPurchaseOrderCreateHeaders: t.Object({
    'x-api-token': t.String({ example: 'TOKEN' }),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  getPurchaseOrderCreateResponse200: t.Object({ data: t.Optional(PurchaseOrderSchema) }),
  bulkPurchaseOrderssQuery: t.Object({ index: t.Optional(t.String({ example: 'user' })) }),
  bulkPurchaseOrderssHeaders: t.Object({
    'x-api-token': t.String({ example: 'TOKEN' }),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  bulkPurchaseOrderssResponse200: t.Object({ data: t.Optional(t.Array(PurchaseOrderSchema)) }),
  actionPurchaseOrderParams: t.Object({ id: t.String(), action: t.String() }),
  actionPurchaseOrderQuery: t.Object({ include: t.Optional(t.String({ example: 'first_load' })) }),
  actionPurchaseOrderHeaders: t.Object({
    'x-api-token': t.String({ example: 'TOKEN' }),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  actionPurchaseOrderResponse200: t.Object({ data: t.Optional(PurchaseOrderSchema) }),
  uploadPurchaseOrderParams: t.Object({ id: t.String() }),
  uploadPurchaseOrderQuery: t.Object({ include: t.Optional(t.String({ example: 'first_load' })) }),
  uploadPurchaseOrderHeaders: t.Object({
    'x-api-token': t.String({ example: 'TOKEN' }),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  uploadPurchaseOrderBody: t.Form({
    _method: t.Optional(t.String({ example: 'PUT' })),
    documents: t.Optional(t.Files()),
  }),
  uploadPurchaseOrderResponse200: t.Object({ data: t.Optional(PurchaseOrderSchema) }),
  downloadPurchaseOrderParams: t.Object({ invitation_key: t.String() }),
  downloadPurchaseOrderQuery: t.Object({
    include: t.Optional(t.String({ example: 'first_load' })),
  }),
  downloadPurchaseOrderHeaders: t.Object({
    'x-api-token': t.String({ example: 'TOKEN' }),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  getChartSummaryHeaders: t.Object({
    'x-api-token': t.String({ example: 'TOKEN' }),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  getChartSummaryResponse200: t.Object(
    { start_date: t.Optional(t.String()), end_date: t.Optional(t.String()) },
    { additionalProperties: t.Object({}) },
  ),
  getChartEntityTotalsHeaders: t.Object({
    'x-api-token': t.String({ example: 'TOKEN' }),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  getChartEntityTotalsBody: t.Object({
    entity: t.UnionEnum(
      [
        'clients',
        'invoices',
        'quotes',
        'credits',
        'payments',
        'recurring_invoices',
        'purchase_orders',
        'expenses',
        'recurring_expenses',
      ],
      {
        description:
          'clients: balance. invoices: balance of sent and partial invoices. quotes: amount of sent and approved quotes that are not converted or expired. credits: balance of sent and partial credits. payments: unapplied amount, less refunds of it, of completed and partially refunded payments. recurring_invoices: amount of active recurring invoices. purchase_orders: balance of sent and accepted purchase orders. expenses: amount with exclusive taxes of expenses to be invoiced that are not invoiced. recurring_expenses: amount with exclusive taxes of active recurring expenses with cycles remaining.',
        default: undefined,
      },
    ),
  }),
  getChartEntityTotalsResponse200: t.Object({
    data: t.Optional(
      t.Record(
        t.String(),
        t.Object({
          amount: t.Optional(t.String({ example: '123.45' })),
          count: t.Optional(t.Integer({ maximum: 9007199254740991, example: 3 })),
        }),
      ),
    ),
  }),
  getAnalyticsSummaryHeaders: t.Object({
    'x-api-token': t.String({ example: 'TOKEN' }),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  getAnalyticsSummaryResponse200: t.Object(
    { start_date: t.Optional(t.String()), end_date: t.Optional(t.String()) },
    { additionalProperties: t.Object({}) },
  ),
  getAnalyticsTotalsHeaders: t.Object({
    'x-api-token': t.String({ example: 'TOKEN' }),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  getAnalyticsTotalsResponse200: t.Object(
    {
      currencies: t.Optional(t.Record(t.String(), t.String())),
      start_date: t.Optional(t.String()),
      end_date: t.Optional(t.String()),
    },
    { additionalProperties: t.Object({}) },
  ),
  getCashflowForecastHeaders: t.Object({
    'x-api-token': t.String({ example: 'TOKEN' }),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  getCashflowForecastResponse200: t.Object({
    start_date: t.Optional(t.String()),
    end_date: t.Optional(t.String()),
    bucket_type: t.Optional(t.String()),
    buckets: t.Optional(
      t.Array(
        t.Object({
          period: t.Optional(t.String()),
          period_start: t.Optional(t.String()),
          period_end: t.Optional(t.String()),
          inflows: t.Optional(t.Object({})),
          outflows: t.Optional(t.Object({})),
          net: t.Optional(t.Number()),
          weighted_net: t.Optional(t.Number()),
          confidence: t.Optional(t.Number()),
        }),
      ),
    ),
    totals: t.Optional(
      t.Object({
        total_inflows: t.Optional(t.Number()),
        weighted_inflows: t.Optional(t.Number()),
        total_outflows: t.Optional(t.Number()),
        net: t.Optional(t.Number()),
        weighted_net: t.Optional(t.Number()),
      }),
    ),
  }),
  getClientPaymentAnalyticsHeaders: t.Object({
    'x-api-token': t.String({ example: 'TOKEN' }),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  getClientPaymentAnalyticsResponse200: t.Object({
    company_summary: t.Optional(
      t.Object({
        avg_payment_days: t.Optional(t.Number()),
        stddev_payment_days: t.Optional(t.Number()),
        total_invoices: t.Optional(t.Number()),
        late_payment_ratio: t.Optional(t.Number()),
      }),
    ),
    thresholds: t.Optional(
      t.Object({
        avg_days: t.Optional(
          t.Object({ green: t.Optional(t.Number()), yellow: t.Optional(t.Number()) }),
        ),
        stddev: t.Optional(
          t.Object({ green: t.Optional(t.Number()), yellow: t.Optional(t.Number()) }),
        ),
        late_rate: t.Optional(
          t.Object({ green: t.Optional(t.Number()), yellow: t.Optional(t.Number()) }),
        ),
        data_points: t.Optional(
          t.Object({ green: t.Optional(t.Number()), yellow: t.Optional(t.Number()) }),
        ),
      }),
    ),
    clients: t.Optional(t.Array(t.Object({}))),
  }),
  getProjectAnalyticsParams: t.Object({ project: t.String() }),
  getProjectAnalyticsHeaders: t.Object({
    'x-api-token': t.String({ example: 'TOKEN' }),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  getProjectAnalyticsResponse200: t.Object({
    budget_summary: t.Optional(
      t.Array(
        t.Object({
          project_id: t.Optional(t.String()),
          project_name: t.Optional(t.String()),
          client_id: t.Optional(t.String()),
          budgeted_hours: t.Optional(t.Number()),
          current_hours: t.Optional(t.Number()),
          task_rate: t.Optional(t.Number()),
          due_date: t.Optional(t.Unknown()),
          total_tasks: t.Optional(t.Number()),
          invoiced_tasks: t.Optional(t.Number()),
          uninvoiced_tasks: t.Optional(t.Number()),
          running_tasks: t.Optional(t.Number()),
          utilization: t.Optional(t.Number()),
          hours_remaining: t.Optional(t.Number()),
          budgeted_amount: t.Optional(t.Number()),
          actual_amount: t.Optional(t.Number()),
          remaining_budget: t.Optional(t.Number()),
          budget_utilization: t.Optional(t.Number()),
          currency_id: t.Optional(t.String()),
        }),
      ),
    ),
    budget_vs_actual: t.Optional(
      t.Array(
        t.Object({
          project_id: t.Optional(t.String()),
          project_name: t.Optional(t.String()),
          budgeted_amount: t.Optional(t.Number()),
          actual_amount: t.Optional(t.Number()),
          labor_value: t.Optional(t.Number()),
          expense_amount: t.Optional(t.Number()),
          remaining_budget: t.Optional(t.Number()),
          budget_utilization: t.Optional(t.Number()),
          currency_id: t.Optional(t.String()),
        }),
      ),
    ),
    estimated_vs_logged_hours: t.Optional(
      t.Array(
        t.Object({
          project_id: t.Optional(t.String()),
          project_name: t.Optional(t.String()),
          estimated_hours: t.Optional(t.Number()),
          logged_hours: t.Optional(t.Number()),
          billable_hours: t.Optional(t.Number()),
          remaining_hours: t.Optional(t.Number()),
          task_estimated_hours: t.Optional(t.Number()),
          remaining_estimated_hours: t.Optional(t.Number()),
          unestimated_active_task_count: t.Optional(t.Number()),
          active_tasks_over_estimate_count: t.Optional(t.Number()),
          utilization: t.Optional(t.Number()),
        }),
      ),
    ),
    invoice_progress: t.Optional(
      t.Array(
        t.Object({
          project_id: t.Optional(t.String()),
          project_name: t.Optional(t.String()),
          completion_percentage: t.Optional(t.Number()),
          work_value: t.Optional(t.Number()),
          invoiced_amount: t.Optional(t.Number()),
          paid_amount: t.Optional(t.Number()),
          outstanding_amount: t.Optional(t.Number()),
          unbilled_amount: t.Optional(t.Number()),
          invoice_progress: t.Optional(t.Number()),
          paid_progress: t.Optional(t.Number()),
          currency_id: t.Optional(t.String()),
        }),
      ),
    ),
    forecast_completion: t.Optional(
      t.Array(
        t.Object({
          project_id: t.Optional(t.String()),
          project_name: t.Optional(t.String()),
          average_daily_velocity: t.Optional(t.Number()),
          remaining_hours: t.Optional(t.Number()),
          forecast_finish_date: t.Optional(t.String()),
          due_date: t.Optional(t.Unknown()),
          schedule_variance_days: t.Optional(t.Unknown()),
        }),
      ),
    ),
    project_health: t.Optional(
      t.Array(
        t.Object({
          project_id: t.Optional(t.String()),
          project_name: t.Optional(t.String()),
          health_score: t.Optional(t.Number()),
          health_status: t.Optional(t.String()),
          indicators: t.Optional(t.Object({})),
        }),
      ),
    ),
    team_contribution: t.Optional(
      t.Array(
        t.Object({
          project_id: t.Optional(t.String()),
          project_name: t.Optional(t.String()),
          team_contribution: t.Optional(t.Array(t.Object({}))),
        }),
      ),
    ),
    time_distribution: t.Optional(
      t.Array(
        t.Object({
          project_id: t.Optional(t.String()),
          project_name: t.Optional(t.String()),
          time_distribution: t.Optional(t.Array(t.Object({}))),
        }),
      ),
    ),
    unbilled_hours: t.Optional(
      t.Array(
        t.Object({
          project_id: t.Optional(t.String()),
          project_name: t.Optional(t.String()),
          unbilled_hours: t.Optional(t.Number()),
          unbilled_amount: t.Optional(t.Number()),
          uninvoiced_tasks: t.Optional(t.Number()),
          currency_id: t.Optional(t.String()),
        }),
      ),
    ),
    velocity_trend: t.Optional(
      t.Array(
        t.Object({
          project_id: t.Optional(t.String()),
          project_name: t.Optional(t.String()),
          velocity_trend: t.Optional(t.Array(t.Object({}))),
        }),
      ),
    ),
    timeline_variance: t.Optional(
      t.Array(
        t.Object({
          project_id: t.Optional(t.String()),
          project_name: t.Optional(t.String()),
          due_date: t.Optional(t.Unknown()),
          forecast_finish_date: t.Optional(t.String()),
          completion_percentage: t.Optional(t.Number()),
          ideal_progress_percentage: t.Optional(t.Unknown()),
          schedule_variance_days: t.Optional(t.Unknown()),
        }),
      ),
    ),
    expense_breakdown: t.Optional(
      t.Array(
        t.Object({
          project_id: t.Optional(t.String()),
          project_name: t.Optional(t.String()),
          expense_breakdown: t.Optional(t.Array(t.Object({}))),
        }),
      ),
    ),
    cumulative_spend: t.Optional(
      t.Array(
        t.Object({
          project_id: t.Optional(t.String()),
          project_name: t.Optional(t.String()),
          cumulative_spend: t.Optional(t.Array(t.Object({}))),
        }),
      ),
    ),
    profitability: t.Optional(
      t.Array(
        t.Object({
          project_id: t.Optional(t.String()),
          project_name: t.Optional(t.String()),
          client_id: t.Optional(t.String()),
          invoiced_amount: t.Optional(t.Number()),
          expense_amount: t.Optional(t.Number()),
          net_margin: t.Optional(t.Number()),
          margin_ratio: t.Optional(t.Number()),
          currency_id: t.Optional(t.String()),
        }),
      ),
    ),
    metadata: t.Optional(
      t.Object({
        project_count: t.Optional(t.Number()),
        include_drafts: t.Optional(t.Boolean()),
        generated_at: t.Optional(t.String()),
        can_view_financials: t.Optional(t.Boolean()),
      }),
    ),
  }),
  getProjectBurnupParams: t.Object({ project: t.String() }),
  getProjectBurnupHeaders: t.Object({
    'x-api-token': t.String({ example: 'TOKEN' }),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  getProjectBurnupResponse200: t.Object({
    start_date: t.Optional(t.String()),
    end_date: t.Optional(t.String()),
    bucket_type: t.Optional(t.String()),
    project: t.Optional(
      t.Object({
        id: t.Optional(t.String()),
        name: t.Optional(t.String()),
        client_id: t.Optional(t.String()),
        start_date: t.Optional(t.String()),
        due_date: t.Optional(t.Unknown()),
        budgeted_hours: t.Optional(t.Number()),
        task_estimated_hours: t.Optional(t.Number()),
        task_rate: t.Optional(t.Number()),
        budgeted_amount: t.Optional(t.Number()),
        currency_id: t.Optional(t.String()),
      }),
    ),
    markers: t.Optional(
      t.Object({
        due_date: t.Optional(t.Unknown()),
        budgeted_hours: t.Optional(t.Number()),
        task_estimated_hours: t.Optional(t.Number()),
        budgeted_amount: t.Optional(t.Number()),
      }),
    ),
    series: t.Optional(
      t.Array(
        t.Object({
          period: t.Optional(t.String()),
          date: t.Optional(t.String()),
          period_start: t.Optional(t.String()),
          period_end: t.Optional(t.String()),
          logged_hours: t.Optional(t.Number()),
          billable_hours: t.Optional(t.Number()),
          task_value: t.Optional(t.Number()),
          invoiced_amount: t.Optional(t.Number()),
          paid_to_date: t.Optional(t.Number()),
          outstanding_amount: t.Optional(t.Number()),
          expense_amount: t.Optional(t.Number()),
          net_invoiced_amount: t.Optional(t.Number()),
          net_paid_amount: t.Optional(t.Number()),
          task_log_count: t.Optional(t.Number()),
          invoice_count: t.Optional(t.Number()),
          expense_count: t.Optional(t.Number()),
          cumulative_logged_hours: t.Optional(t.Number()),
          cumulative_billable_hours: t.Optional(t.Number()),
          cumulative_task_value: t.Optional(t.Number()),
          cumulative_invoiced_amount: t.Optional(t.Number()),
          cumulative_paid_to_date: t.Optional(t.Number()),
          cumulative_outstanding_amount: t.Optional(t.Number()),
          cumulative_expense_amount: t.Optional(t.Number()),
          cumulative_net_invoiced_amount: t.Optional(t.Number()),
          cumulative_net_paid_amount: t.Optional(t.Number()),
          budgeted_hours: t.Optional(t.Number()),
          task_estimated_hours: t.Optional(t.Number()),
          budgeted_amount: t.Optional(t.Number()),
          ideal_hours: t.Optional(t.Number()),
          ideal_amount: t.Optional(t.Number()),
        }),
      ),
    ),
    totals: t.Optional(
      t.Object({
        logged_hours: t.Optional(t.Number()),
        billable_hours: t.Optional(t.Number()),
        task_value: t.Optional(t.Number()),
        invoiced_amount: t.Optional(t.Number()),
        paid_to_date: t.Optional(t.Number()),
        outstanding_amount: t.Optional(t.Number()),
        expense_amount: t.Optional(t.Number()),
        net_invoiced_amount: t.Optional(t.Number()),
        net_paid_amount: t.Optional(t.Number()),
      }),
    ),
    metadata: t.Optional(
      t.Object({
        can_view_financials: t.Optional(t.Boolean()),
        unestimated_task_count: t.Optional(t.Number()),
      }),
    ),
  }),
  getProductsQuery: t.Object({
    include: t.Optional(t.String({ example: 'first_load' })),
    index: t.Optional(t.String({ example: 'user' })),
    per_page: t.Optional(t.Integer({ maximum: 9007199254740991, example: 20 })),
    page: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1 })),
    sort: t.Optional(t.Array(t.String(), { example: ['product_key|asc', 'id|desc'] })),
    status: t.Optional(t.String()),
    client_id: t.Optional(t.String()),
    created_at: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    updated_at: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    is_deleted: t.Optional(t.Boolean()),
    filter_deleted_clients: t.Optional(t.String()),
    vendor_id: t.Optional(t.String()),
    filter: t.Optional(t.String()),
    product_key: t.Optional(t.String()),
  }),
  getProductsHeaders: t.Object({
    'x-api-token': t.String({ example: 'TOKEN' }),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  getProductsResponse200: t.Object({
    data: t.Optional(t.Array(ProductSchema)),
    meta: t.Optional(MetaSchema),
  }),
  storeProductQuery: t.Object({ include: t.Optional(t.String({ example: 'first_load' })) }),
  storeProductHeaders: t.Object({
    'x-api-token': t.String({ example: 'TOKEN' }),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  storeProductResponse200: t.Object({ data: t.Optional(ProductSchema) }),
  showProductParams: t.Object({ id: t.String() }),
  showProductQuery: t.Object({ include: t.Optional(t.String({ example: 'first_load' })) }),
  showProductHeaders: t.Object({
    'x-api-token': t.String({ example: 'TOKEN' }),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  showProductResponse200: t.Object({ data: t.Optional(ProductSchema) }),
  updateProductParams: t.Object({ id: t.String() }),
  updateProductQuery: t.Object({ include: t.Optional(t.String({ example: 'first_load' })) }),
  updateProductHeaders: t.Object({
    'x-api-token': t.String({ example: 'TOKEN' }),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  updateProductResponse200: t.Object({ data: t.Optional(ProductSchema) }),
  deleteProductParams: t.Object({ id: t.String() }),
  deleteProductQuery: t.Object({ include: t.Optional(t.String({ example: 'first_load' })) }),
  deleteProductHeaders: t.Object({
    'x-api-token': t.String({ example: 'TOKEN' }),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  deleteProductResponse200: t.Object({ data: t.Optional(ProductSchema) }),
  editProductParams: t.Object({ id: t.String() }),
  editProductQuery: t.Object({ include: t.Optional(t.String({ example: 'first_load' })) }),
  editProductHeaders: t.Object({
    'x-api-token': t.String({ example: 'TOKEN' }),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  editProductResponse200: t.Object({ data: t.Optional(ProductSchema) }),
  getProductsCreateQuery: t.Object({ include: t.Optional(t.String({ example: 'first_load' })) }),
  getProductsCreateHeaders: t.Object({
    'x-api-token': t.String({ example: 'TOKEN' }),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  getProductsCreateResponse200: t.Object({ data: t.Optional(ProductSchema) }),
  bulkProductsQuery: t.Object({ index: t.Optional(t.String({ example: 'user' })) }),
  bulkProductsHeaders: t.Object({
    'x-api-token': t.String({ example: 'TOKEN' }),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  bulkProductsResponse200: t.Object({ data: t.Optional(t.Array(ProductSchema)) }),
  uploadProductParams: t.Object({ id: t.String() }),
  uploadProductQuery: t.Object({ include: t.Optional(t.String()) }),
  uploadProductHeaders: t.Object({
    'x-api-token': t.String({ example: 'TOKEN' }),
    'x-requested-with': t.String({ example: 'XMLHttpRequest' }),
  }),
  uploadProductBody: t.Form({
    _method: t.Optional(t.String({ example: 'POST' })),
    documents: t.Optional(t.Files()),
  }),
  uploadProductResponse200: t.Object({ data: t.Optional(ProductSchema) }),
} as const

export type ApiModel = { [k in keyof typeof ApiModel]: UnwrapSchema<(typeof ApiModel)[k]> }
