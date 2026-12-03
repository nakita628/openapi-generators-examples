import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ActivitySchema,
  BTRulesSchema,
  BankIntegrationSchema,
  BankTransactionRuleSchema,
  BankTransactionSchema,
  ChartDateRequestSchema,
  ChartForecastRequestSchema,
  ClientContactRequestSchema,
  ClientGatewayTokenRequestSchema,
  ClientGatewayTokenSchema,
  ClientSchema,
  ClientSettingsSchema,
  CompanyGatewaySchema,
  CompanyLedgerSchema,
  CompanyRequestSchema,
  CompanySchema,
  CompanyTokenSchema,
  CompanyUserRefSchema,
  CompanyUserSchema,
  CountryTypeSchema,
  CreditInvitationRequestSchema,
  CreditPaymentableSchema,
  CreditSchema,
  DesignDefaultRequestSchema,
  DesignSchema,
  DocumentBulkRequestSchema,
  DocumentSchema,
  EntityEmailHistoryRequestSchema,
  ExpenseCategorySchema,
  ExpenseRequestSchema,
  ExpenseSchema,
  FeesAndLimitsSchema,
  GatewaySchema,
  GenericReportSchemaSchema,
  GroupSettingSchema,
  InvoiceInvitationRequestSchema,
  InvoiceItemSchema,
  InvoicePaymentableSchema,
  InvoiceSchema,
  LocationSchema,
  MetaSchema,
  PaymentSchema,
  PaymentTermSchema,
  PaymentTypeSchema,
  PaymentableSchema,
  ProductSchema,
  ProjectSchema,
  PurchaseOrderSchema,
  QuoteSchema,
  RecurringExpenseRequestSchema,
  RecurringExpenseSchema,
  RecurringInvoiceSchema,
  RecurringQuoteSchema,
  SubscriptionSchema,
  SystemLogSchema,
  TagAssignmentSchema,
  TagRequestSchema,
  TagSchema,
  TaskSchedulerSchema,
  TaskSchedulerSchemaSchema,
  TaskSchema,
  TaskStatusSchema,
  TaxRateRequestSchema,
  TaxRateSchema,
  UserRequestSchema,
  UserSchema,
  VendorSchema,
  WebhookSchema,
} from '../components'

const t = initTRPC.create()

export const apiRouter = t.router({
  postApiV1Login: t.procedure
    .input(
      type({
        'include?': 'string',
        'include_static?': 'string',
        'clear_cache?': 'string',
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
    )
    .output(type({ 'data?': type(CompanyUserSchema).array(), 'meta?': MetaSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Activities: t.procedure
    .input(
      type({
        'include?': 'string',
        'index?': 'string',
        'per_page?': 'number.integer',
        'page?': 'number.integer',
      }),
    )
    .output(type({ 'data?': type(ActivitySchema).array(), 'meta?': MetaSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ActivitiesDownloadEntityActivityId: t.procedure
    .input(type({ 'include?': 'string', activity_id: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ActivitiesEntity: t.procedure
    .input(type({}))
    .output(
      type({
        'data?': type(
          type({
            'user?': 'unknown',
            'invoice?': 'unknown',
            'client?': 'unknown',
            'activity_type_id?': 'number.integer',
            'id?': 'string',
            'hashed_id?': 'string',
            'notes?': 'string',
            'created_at?': 'number.integer',
            'ip?': 'string',
          }),
        ).array(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ActivitiesNotes: t.procedure
    .input(type({}))
    .output(type({ 'data?': ActivitySchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1PasskeysLoginOptions: t.procedure.input(type({ email: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1SettingsPasskeys: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV1SettingsPasskeys: t.procedure
    .input(type({ challenge_token: 'string', credential: 'unknown', 'name?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SettingsPasskeysOptions: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteApiV1SettingsPasskeysPasskey: t.procedure
    .input(type({ passkey: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Refresh: t.procedure
    .input(
      type({
        'updated_at?': 'number',
        'include?': 'string',
        'include_static?': 'string',
        'clear_cache?': 'string',
      }),
    )
    .output(type({ 'data?': type(CompanyUserSchema).array(), 'meta?': MetaSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1YodleeRefresh: t.procedure.output(CreditSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1BankIntegrations: t.procedure
    .input(
      type({
        'include?': 'string',
        'index?': 'string',
        'rows?': 'number',
        'per_page?': 'number.integer',
        'page?': 'number.integer',
        'sort?': 'string[]',
      }),
    )
    .output(type({ 'data?': type(BankIntegrationSchema).array(), 'meta?': MetaSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1BankIntegrations: t.procedure
    .input(
      type({
        'include?': 'string',
        'id?': type('string').describe('The bank integration hashed id'),
        'bank_account_id?': type('number.integer').describe('The bank account id'),
        'bank_account_name?': type('string').describe('The name of the account'),
        'bank_account_number?': type('string').describe('The account number'),
        'bank_account_status?': type('string').describe('The status of the bank account'),
        'bank_account_type?': type('string').describe('The type of account'),
        'balance?': type('number').describe('The current bank balance if available'),
        'currency?': type('string').describe('iso_3166_3 code'),
        'archived_at?': type('number.integer').describe(
          'When the bank integration was archived, as a Unix timestamp in seconds; 0 when it is not archived',
        ),
        'auto_sync?': type('boolean').describe(
          'Stored only: the daily sync imports transactions for every bank integration regardless of this flag',
        ),
        'created_at?': type('number.integer').describe(
          'When the bank integration was created, as a Unix timestamp in seconds',
        ),
        'disabled_upstream?': type('boolean').describe(
          'Whether the bank connection was disabled by the provider and needs to be reconnected',
        ),
        'from_date?': type('string').describe(
          'The date transactions are imported from (YYYY-MM-DD), an empty string when not set',
        ),
        'integration_type?': type('string').describe(
          'The integration provider, YODLEE or NORDIGEN',
        ),
        'is_deleted?': type('boolean').describe('Whether the bank integration has been deleted'),
        'nickname?': type('string').describe(
          'The account owner name reported by the bank for Nordigen integrations, an empty string when not set',
        ),
        'nordigen_institution_id?': type('string').describe(
          'The Nordigen (GoCardless) id of the bank, an empty string for other integration types',
        ),
        'provider_id?': type('number.integer').describe(
          'The Yodlee provider account id the integration was created from, 0 when not set',
        ),
        'provider_name?': type('string').describe(
          'The name of the bank as reported by the bank data provider, an empty string when not set',
        ),
        'updated_at?': type('number.integer').describe(
          'When the bank integration was last changed, as a Unix timestamp in seconds',
        ),
      }),
    )
    .output(type({ 'data?': BankIntegrationSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1BankIntegrationsId: t.procedure
    .input(type({ 'include?': 'string', id: 'string' }))
    .output(type({ 'data?': BankIntegrationSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1BankIntegrationsId: t.procedure
    .input(
      type({
        'include?': 'string',
        id: 'string',
        'bank_account_id?': type('number.integer').describe('The bank account id'),
        'bank_account_name?': type('string').describe('The name of the account'),
        'bank_account_number?': type('string').describe('The account number'),
        'bank_account_status?': type('string').describe('The status of the bank account'),
        'bank_account_type?': type('string').describe('The type of account'),
        'balance?': type('number').describe('The current bank balance if available'),
        'currency?': type('string').describe('iso_3166_3 code'),
        'archived_at?': type('number.integer').describe(
          'When the bank integration was archived, as a Unix timestamp in seconds; 0 when it is not archived',
        ),
        'auto_sync?': type('boolean').describe(
          'Stored only: the daily sync imports transactions for every bank integration regardless of this flag',
        ),
        'created_at?': type('number.integer').describe(
          'When the bank integration was created, as a Unix timestamp in seconds',
        ),
        'disabled_upstream?': type('boolean').describe(
          'Whether the bank connection was disabled by the provider and needs to be reconnected',
        ),
        'from_date?': type('string').describe(
          'The date transactions are imported from (YYYY-MM-DD), an empty string when not set',
        ),
        'integration_type?': type('string').describe(
          'The integration provider, YODLEE or NORDIGEN',
        ),
        'is_deleted?': type('boolean').describe('Whether the bank integration has been deleted'),
        'nickname?': type('string').describe(
          'The account owner name reported by the bank for Nordigen integrations, an empty string when not set',
        ),
        'nordigen_institution_id?': type('string').describe(
          'The Nordigen (GoCardless) id of the bank, an empty string for other integration types',
        ),
        'provider_id?': type('number.integer').describe(
          'The Yodlee provider account id the integration was created from, 0 when not set',
        ),
        'provider_name?': type('string').describe(
          'The name of the bank as reported by the bank data provider, an empty string when not set',
        ),
        'updated_at?': type('number.integer').describe(
          'When the bank integration was last changed, as a Unix timestamp in seconds',
        ),
      }),
    )
    .output(type({ 'data?': BankIntegrationSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1BankIntegrationsId: t.procedure
    .input(type({ 'include?': 'string', id: 'string' }))
    .output(type({ 'data?': BankIntegrationSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1BankIntegrationsIdEdit: t.procedure
    .input(type({ 'include?': 'string', id: 'string' }))
    .output(type({ 'data?': BankIntegrationSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1BankIntegrationsCreate: t.procedure
    .input(type({ 'include?': 'string' }))
    .output(type({ 'data?': BankIntegrationSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1BankIntegrationsBulk: t.procedure
    .input(
      type({
        'index?': 'string',
        'action?': type('string').describe('The action to perform ie. archive / restore / delete'),
        'ids?': type(type('string').describe('string array of client hashed ids')).array(),
      }),
    )
    .output(type({ 'data?': type(BankIntegrationSchema).array() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1BankIntegrationsRefreshAccounts: t.procedure
    .input(type({ 'include?': 'string' }))
    .output(BankIntegrationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1BankIntegrationsRemoveAccountAccId: t.procedure
    .input(type({ 'include?': 'string', acc_id: 'string' }))
    .output(BankIntegrationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1BankIntegrationsGetTransactionsAccId: t.procedure
    .input(type({ 'include?': 'string', acc_id: 'string' }))
    .output(BankIntegrationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1BankTransactions: t.procedure
    .input(
      type({
        'include?': 'string',
        'index?': 'string',
        'rows?': 'number',
        'per_page?': 'number.integer',
        'page?': 'number.integer',
        'sort?': 'string[]',
      }),
    )
    .output(type({ 'data?': type(BankTransactionSchema).array(), 'meta?': MetaSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1BankTransactions: t.procedure
    .input(
      type({
        'include?': 'string',
        'id?': type('string').describe('The bank integration hashed id'),
        'user_id?': type('string').describe('The user hashed id'),
        'transaction_id?': type('number.integer').describe('The id of the transaction rule'),
        'amount?': type('number').describe('The transaction amount'),
        'currency_id?': type('string').describe('The currency ID of the currency'),
        'account_type?': type('string').describe('The account type'),
        'description?': type('string').describe('The description of the transaction'),
        'category_id?': type('number.integer').describe('The category id'),
        'category_type?': type('string').describe('The category description'),
        'base_type?': type('string').describe('Either CREDIT or DEBIT'),
        'date?': type('string').describe('The date of the transaction'),
        'bank_account_id?': type('number.integer').describe('The ID number of the bank account'),
        'tags?': type(TagAssignmentSchema).array().describe('Tags assigned to this entity'),
        'bank_integration_id?': type('string').describe(
          'The hashed id of the bank account (bank integration) the transaction was imported from',
        ),
        'ninja_category_id?': type('string').describe(
          'The hashed id of the mapped Invoice Ninja expense category',
        ),
        'status_id?': type('string').describe('The bank transaction status id'),
        'participant?': type('string').describe(
          'The counterparty account identifier from the bank feed',
        ),
        'participant_name?': type('string').describe('The counterparty name from the bank feed'),
        'invoice_ids?': type('string').describe(
          'Comma-separated hashed invoice ids matched to this transaction',
        ),
        'expense_id?': type('string').describe(
          'The hashed expense id created from this transaction',
        ),
        'payment_id?': type('string').describe('The hashed payment id matched to this transaction'),
        'vendor_id?': type('string').describe('The hashed vendor id matched to this transaction'),
        'bank_transaction_rule_id?': type('string').describe(
          'The hashed id of the rule that matched this transaction',
        ),
        'is_deleted?': type('boolean').describe('Whether the bank transaction is deleted'),
        'nordigen_transaction_id?': type('string').describe(
          'The upstream Nordigen/GoCardless transaction id',
        ),
        'created_at?': type('number.integer').describe(
          'When the bank transaction was created, as a Unix timestamp in seconds',
        ),
        'updated_at?': type('number.integer').describe(
          'When the bank transaction was last changed, as a Unix timestamp in seconds',
        ),
        'archived_at?': type('number.integer').describe(
          'When the bank transaction was archived, as a Unix timestamp in seconds; 0 when it is not archived',
        ),
      }),
    )
    .output(type({ 'data?': BankTransactionSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1BankTransactionsId: t.procedure
    .input(type({ 'include?': 'string', id: 'string' }))
    .output(type({ 'data?': BankTransactionSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1BankTransactionsId: t.procedure
    .input(
      type({
        'include?': 'string',
        id: 'string',
        'user_id?': type('string').describe('The user hashed id'),
        'transaction_id?': type('number.integer').describe('The id of the transaction rule'),
        'amount?': type('number').describe('The transaction amount'),
        'currency_id?': type('string').describe('The currency ID of the currency'),
        'account_type?': type('string').describe('The account type'),
        'description?': type('string').describe('The description of the transaction'),
        'category_id?': type('number.integer').describe('The category id'),
        'category_type?': type('string').describe('The category description'),
        'base_type?': type('string').describe('Either CREDIT or DEBIT'),
        'date?': type('string').describe('The date of the transaction'),
        'bank_account_id?': type('number.integer').describe('The ID number of the bank account'),
        'tags?': type(TagAssignmentSchema).array().describe('Tags assigned to this entity'),
        'bank_integration_id?': type('string').describe(
          'The hashed id of the bank account (bank integration) the transaction was imported from',
        ),
        'ninja_category_id?': type('string').describe(
          'The hashed id of the mapped Invoice Ninja expense category',
        ),
        'status_id?': type('string').describe('The bank transaction status id'),
        'participant?': type('string').describe(
          'The counterparty account identifier from the bank feed',
        ),
        'participant_name?': type('string').describe('The counterparty name from the bank feed'),
        'invoice_ids?': type('string').describe(
          'Comma-separated hashed invoice ids matched to this transaction',
        ),
        'expense_id?': type('string').describe(
          'The hashed expense id created from this transaction',
        ),
        'payment_id?': type('string').describe('The hashed payment id matched to this transaction'),
        'vendor_id?': type('string').describe('The hashed vendor id matched to this transaction'),
        'bank_transaction_rule_id?': type('string').describe(
          'The hashed id of the rule that matched this transaction',
        ),
        'is_deleted?': type('boolean').describe('Whether the bank transaction is deleted'),
        'nordigen_transaction_id?': type('string').describe(
          'The upstream Nordigen/GoCardless transaction id',
        ),
        'created_at?': type('number.integer').describe(
          'When the bank transaction was created, as a Unix timestamp in seconds',
        ),
        'updated_at?': type('number.integer').describe(
          'When the bank transaction was last changed, as a Unix timestamp in seconds',
        ),
        'archived_at?': type('number.integer').describe(
          'When the bank transaction was archived, as a Unix timestamp in seconds; 0 when it is not archived',
        ),
      }),
    )
    .output(type({ 'data?': BankTransactionSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1BankTransactionsId: t.procedure
    .input(type({ 'include?': 'string', id: 'string' }))
    .output(type({ 'data?': BankTransactionSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1BankTransactionsIdEdit: t.procedure
    .input(type({ 'include?': 'string', id: 'string' }))
    .output(type({ 'data?': BankTransactionSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1BankTransactionsCreate: t.procedure
    .input(type({ 'include?': 'string' }))
    .output(type({ 'data?': BankTransactionSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1BankTransactionsBulk: t.procedure
    .input(
      type({
        'index?': 'string',
        'action?': type('string').describe('The action to perform ie. archive / restore / delete'),
        'ids?': type(type('string').describe('string array of client hashed ids')).array(),
      }),
    )
    .output(type({ 'data?': type(BankTransactionSchema).array() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1BankTransactionsMatch: t.procedure
    .input(
      type({
        'index?': 'string',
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
    )
    .output(type({ 'data?': type(BankTransactionSchema).array(), 'meta?': MetaSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1BankTransactionRules: t.procedure
    .input(
      type({
        'include?': 'string',
        'index?': 'string',
        'rows?': 'number',
        'per_page?': 'number.integer',
        'page?': 'number.integer',
        'sort?': 'string[]',
      }),
    )
    .output(type({ 'data?': type(BankTransactionRuleSchema).array(), 'meta?': MetaSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1BankTransactionRules: t.procedure
    .input(
      type({
        'include?': 'string',
        'id?': type('string').describe('The bank transaction rules hashed id'),
        'name?': type('string').describe('The name of the transaction'),
        'rules?': type(BTRulesSchema)
          .array()
          .describe('A mapped collection of the sub rules for the BankTransactionRule'),
        'auto_convert?': type('boolean').describe(
          'Flags whether the rule converts the transaction automatically',
        ),
        'matches_on_all?': type('boolean').describe(
          'Flags whether all subrules are required for the match',
        ),
        'applies_to?': type('string').describe(
          'Flags whether the rule applies to a CREDIT or DEBIT',
        ),
        'client_id?': type('string').describe('The client hashed id'),
        'vendor_id?': type('string').describe('The vendor hashed id'),
        'category_id?': type('string').describe('The category hashed id'),
        'archived_at?': type('number.integer').describe(
          'When the bank transaction rule was archived, as a Unix timestamp in seconds; 0 when it is not archived',
        ),
        'created_at?': type('number.integer').describe(
          'When the bank transaction rule was created, as a Unix timestamp in seconds',
        ),
        'is_deleted?': type('boolean').describe(
          'Whether the bank transaction rule has been deleted',
        ),
        'updated_at?': type('number.integer').describe(
          'When the bank transaction rule was last changed, as a Unix timestamp in seconds',
        ),
      }),
    )
    .output(type({ 'data?': BankTransactionRuleSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1BankTransactionRulesId: t.procedure
    .input(type({ 'include?': 'string', id: 'string' }))
    .output(type({ 'data?': BankTransactionRuleSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1BankTransactionRulesId: t.procedure
    .input(
      type({
        'include?': 'string',
        id: 'string',
        'name?': type('string').describe('The name of the transaction'),
        'rules?': type(BTRulesSchema)
          .array()
          .describe('A mapped collection of the sub rules for the BankTransactionRule'),
        'auto_convert?': type('boolean').describe(
          'Flags whether the rule converts the transaction automatically',
        ),
        'matches_on_all?': type('boolean').describe(
          'Flags whether all subrules are required for the match',
        ),
        'applies_to?': type('string').describe(
          'Flags whether the rule applies to a CREDIT or DEBIT',
        ),
        'client_id?': type('string').describe('The client hashed id'),
        'vendor_id?': type('string').describe('The vendor hashed id'),
        'category_id?': type('string').describe('The category hashed id'),
        'archived_at?': type('number.integer').describe(
          'When the bank transaction rule was archived, as a Unix timestamp in seconds; 0 when it is not archived',
        ),
        'created_at?': type('number.integer').describe(
          'When the bank transaction rule was created, as a Unix timestamp in seconds',
        ),
        'is_deleted?': type('boolean').describe(
          'Whether the bank transaction rule has been deleted',
        ),
        'updated_at?': type('number.integer').describe(
          'When the bank transaction rule was last changed, as a Unix timestamp in seconds',
        ),
      }),
    )
    .output(type({ 'data?': BankTransactionRuleSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1BankTransactionRulesId: t.procedure
    .input(type({ 'include?': 'string', id: 'string' }))
    .output(type({ 'data?': BankTransactionRuleSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1BankTransactionRulesIdEdit: t.procedure
    .input(type({ 'include?': 'string', id: 'string' }))
    .output(type({ 'data?': BankTransactionRuleSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1BankTransactionRulesCreate: t.procedure
    .input(type({ 'include?': 'string' }))
    .output(type({ 'data?': BankTransactionRuleSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1BankTransactionRulesBulk: t.procedure
    .input(
      type({
        'index?': 'string',
        'action?': type('string').describe('The action to perform ie. archive / restore / delete'),
        'ids?': type(type('string').describe('string array of client hashed ids')).array(),
      }),
    )
    .output(type({ 'data?': type(BankTransactionRuleSchema).array() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ChartsTotals: t.procedure
    .input(
      type({
        'include?': 'string',
        'index?': 'string',
        'rows?': 'number',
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
    )
    .output(
      type({
        'currencies?': type({ '[string]': 'string' }),
        'start_date?': 'string',
        'end_date?': 'string',
      }).narrow((data) =>
        Object.entries(data).every(
          ([key, value]) =>
            ['currencies', 'start_date', 'end_date'].includes(key) || type({}).allows(value),
        ),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ChartsTotalsV2: t.procedure
    .input(type({}))
    .output(
      type({
        'currencies?': type({ '[string]': 'string' }),
        'start_date?': 'string',
        'end_date?': 'string',
      }).narrow((data) =>
        Object.entries(data).every(
          ([key, value]) =>
            ['currencies', 'start_date', 'end_date'].includes(key) || type({}).allows(value),
        ),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ChartsChartSummaryV2: t.procedure
    .input(type({}))
    .output(
      type({ 'start_date?': 'string', 'end_date?': 'string' }).narrow((data) =>
        Object.entries(data).every(
          ([key, value]) => ['start_date', 'end_date'].includes(key) || type({}).allows(value),
        ),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ChartsCalculatedFields: t.procedure
    .input(type({}))
    .output(type('number'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ClientGatewayTokens: t.procedure
    .input(
      type({
        'include?': 'string',
        'index?': 'string',
        'per_page?': 'number.integer',
        'page?': 'number.integer',
      }),
    )
    .output(type({ 'data?': type(ClientGatewayTokenSchema).array(), 'meta?': MetaSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ClientGatewayTokens: t.procedure
    .input(type({ 'include?': 'string', body: ClientGatewayTokenRequestSchema }))
    .output(type({ 'data?': ClientGatewayTokenSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ClientGatewayTokensId: t.procedure
    .input(type({ 'include?': 'string', id: 'string' }))
    .output(type({ 'data?': ClientGatewayTokenSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1ClientGatewayTokensId: t.procedure
    .input(type({ 'include?': 'string', id: 'string', body: ClientGatewayTokenRequestSchema }))
    .output(type({ 'data?': ClientGatewayTokenSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1ClientGatewayTokensId: t.procedure
    .input(type({ 'include?': 'string', id: 'string' }))
    .output(type({ 'data?': ClientGatewayTokenSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ClientGatewayTokensIdEdit: t.procedure
    .input(type({ 'include?': 'string', id: 'string' }))
    .output(type({ 'data?': ClientGatewayTokenSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ClientGatewayTokensCreate: t.procedure
    .input(type({ 'include?': 'string' }))
    .output(type({ 'data?': ClientGatewayTokenSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Companies: t.procedure
    .input(type({ 'include?': 'string', 'per_page?': 'number.integer', 'page?': 'number.integer' }))
    .output(type({ 'data?': type(CompanySchema).array(), 'meta?': MetaSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Companies: t.procedure
    .input(type({ 'include?': 'string' }))
    .output(type({ 'data?': type(CompanyUserSchema).array() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1CompaniesCreate: t.procedure
    .input(type({ 'include?': 'string' }))
    .output(type({ 'data?': CompanySchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1CompaniesId: t.procedure
    .input(type({ 'include?': 'string', id: 'string' }))
    .output(type({ 'data?': CompanySchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1CompaniesId: t.procedure
    .input(type({ 'include?': 'string', id: 'string', body: CompanyRequestSchema }))
    .output(type({ 'data?': CompanySchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1CompaniesId: t.procedure
    .input(type({ 'include?': 'string', id: 'string' }))
    .output(type({ 'data?': CompanySchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1CompaniesIdEdit: t.procedure
    .input(type({ 'include?': 'string', id: 'string' }))
    .output(type({ 'data?': CompanySchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1CompaniesIdUpload: t.procedure
    .input(type({ 'include?': 'string', id: 'string' }))
    .output(type({ 'data?': CompanySchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1CompaniesCompanyDefault: t.procedure
    .input(type({ 'include?': 'string', company: 'string' }))
    .output(type({ 'data?': CompanySchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1CompaniesCurrent: t.procedure
    .input(type({ 'include?': 'string' }))
    .output(type({ 'data?': CompanySchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1CompanyGateways: t.procedure
    .input(
      type({
        'include?': 'string',
        'per_page?': 'number.integer',
        'page?': 'number.integer',
        'sort?': 'string[]',
      }),
    )
    .output(type({ 'data?': type(CompanyGatewaySchema).array(), 'meta?': MetaSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1CompanyGateways: t.procedure
    .input(
      type({
        'include?': 'string',
        'id?': type('string').describe('The hashed id of the company gateway'),
        'gateway_key?': type('string').describe('The gateway key (hash)'),
        'gateway?': GatewaySchema.describe('The gateway provider details, when included'),
        'accepted_credit_cards?': type('number.integer').describe(
          'Bitmask representation of cards',
        ),
        'require_billing_address?': type('boolean').describe(
          'Determines if the the billing address is required prior to payment.',
        ),
        'require_shipping_address?': type('boolean').describe(
          'Determines if the the billing address is required prior to payment.',
        ),
        'config?': type('string').describe('The configuration map for the gateway'),
        'update_details?': type('boolean').describe(
          'Determines if the client details should be updated.',
        ),
        'fees_and_limits?': type({ '[string]': FeesAndLimitsSchema }).describe(
          'The fees and limits for the configured gateway, keyed by gateway type id',
        ),
        'always_show_required_fields?': type('boolean').describe(
          "Whether the client portal shows the required fields form before payment even when the client's details already fill them",
        ),
        'archived_at?': type('number.integer').describe(
          'When the gateway was archived, as a Unix timestamp in seconds; 0 when it is not archived',
        ),
        'created_at?': type('number.integer').describe(
          'When the gateway was created, as a Unix timestamp in seconds',
        ),
        'custom_value1?': type('string').describe(
          'Free-form custom value 1 stored on the gateway configuration. It is saved and returned as is; the payment drivers do not read it',
        ),
        'custom_value2?': type('string').describe(
          'Free-form custom value 2 stored on the gateway configuration. It is saved and returned as is; the payment drivers do not read it',
        ),
        'custom_value3?': type('string').describe(
          'Free-form custom value 3 stored on the gateway configuration. It is saved and returned as is; the payment drivers do not read it',
        ),
        'custom_value4?': type('string').describe(
          'Free-form custom value 4 stored on the gateway configuration. It is saved and returned as is; the payment drivers do not read it',
        ),
        'is_deleted?': type('boolean').describe('Whether the company gateway has been deleted'),
        'label?': type('string').describe(
          "The name of this gateway configuration, defaults to the gateway's name",
        ),
        'require_client_name?': type('boolean').describe(
          'Whether the client must enter the client name before paying with this gateway',
        ),
        'require_client_phone?': type('boolean').describe(
          'Whether the client must enter the client phone number before paying with this gateway',
        ),
        'require_contact_email?': type('boolean').describe(
          'Whether the client must enter the contact email before paying with this gateway',
        ),
        'require_contact_name?': type('boolean').describe(
          'Whether the client must enter the contact name before paying with this gateway',
        ),
        'require_custom_value1?': type('boolean').describe(
          'Whether the client must fill in client custom field 1 before paying with this gateway',
        ),
        'require_custom_value2?': type('boolean').describe(
          'Whether the client must fill in client custom field 2 before paying with this gateway',
        ),
        'require_custom_value3?': type('boolean').describe(
          'Whether the client must fill in client custom field 3 before paying with this gateway',
        ),
        'require_custom_value4?': type('boolean').describe(
          'Whether the client must fill in client custom field 4 before paying with this gateway',
        ),
        'require_cvv?': type('boolean').describe(
          "Whether the Authorize.net card form asks for the card's CVV",
        ),
        'require_postal_code?': type('boolean').describe(
          'Whether the client must enter a postal code before paying with this gateway',
        ),
        'require_zip?': type('boolean').describe(
          'Legacy flag, not used by the payment flow. require_postal_code is used instead',
        ),
        'settings?': type('unknown').describe(
          'Gateway settings that override the company settings',
        ),
        'show_billing_address?': type('boolean').describe(
          'Deprecated and not used. require_billing_address is used instead',
        ),
        'show_shipping_address?': type('boolean').describe(
          'Deprecated and not used. require_shipping_address is used instead',
        ),
        'test_mode?': type('boolean').describe('Whether the gateway runs in test mode'),
        'token_billing?': type('string').describe(
          'When card details are saved: always, optin, optout or off',
        ),
        'updated_at?': type('number.integer').describe(
          'When the gateway was last changed, as a Unix timestamp in seconds',
        ),
      }),
    )
    .output(type({ 'data?': CompanyGatewaySchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1CompanyGatewaysCreate: t.procedure
    .input(type({ 'include?': 'string' }))
    .output(type({ 'data?': CompanyGatewaySchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1CompanyGatewaysId: t.procedure
    .input(type({ 'include?': 'string', id: 'string' }))
    .output(type({ 'data?': CompanyGatewaySchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1CompanyGatewaysId: t.procedure
    .input(
      type({
        'include?': 'string',
        id: 'string',
        'gateway_key?': type('string').describe('The gateway key (hash)'),
        'gateway?': GatewaySchema.describe('The gateway provider details, when included'),
        'accepted_credit_cards?': type('number.integer').describe(
          'Bitmask representation of cards',
        ),
        'require_billing_address?': type('boolean').describe(
          'Determines if the the billing address is required prior to payment.',
        ),
        'require_shipping_address?': type('boolean').describe(
          'Determines if the the billing address is required prior to payment.',
        ),
        'config?': type('string').describe('The configuration map for the gateway'),
        'update_details?': type('boolean').describe(
          'Determines if the client details should be updated.',
        ),
        'fees_and_limits?': type({ '[string]': FeesAndLimitsSchema }).describe(
          'The fees and limits for the configured gateway, keyed by gateway type id',
        ),
        'always_show_required_fields?': type('boolean').describe(
          "Whether the client portal shows the required fields form before payment even when the client's details already fill them",
        ),
        'archived_at?': type('number.integer').describe(
          'When the gateway was archived, as a Unix timestamp in seconds; 0 when it is not archived',
        ),
        'created_at?': type('number.integer').describe(
          'When the gateway was created, as a Unix timestamp in seconds',
        ),
        'custom_value1?': type('string').describe(
          'Free-form custom value 1 stored on the gateway configuration. It is saved and returned as is; the payment drivers do not read it',
        ),
        'custom_value2?': type('string').describe(
          'Free-form custom value 2 stored on the gateway configuration. It is saved and returned as is; the payment drivers do not read it',
        ),
        'custom_value3?': type('string').describe(
          'Free-form custom value 3 stored on the gateway configuration. It is saved and returned as is; the payment drivers do not read it',
        ),
        'custom_value4?': type('string').describe(
          'Free-form custom value 4 stored on the gateway configuration. It is saved and returned as is; the payment drivers do not read it',
        ),
        'is_deleted?': type('boolean').describe('Whether the company gateway has been deleted'),
        'label?': type('string').describe(
          "The name of this gateway configuration, defaults to the gateway's name",
        ),
        'require_client_name?': type('boolean').describe(
          'Whether the client must enter the client name before paying with this gateway',
        ),
        'require_client_phone?': type('boolean').describe(
          'Whether the client must enter the client phone number before paying with this gateway',
        ),
        'require_contact_email?': type('boolean').describe(
          'Whether the client must enter the contact email before paying with this gateway',
        ),
        'require_contact_name?': type('boolean').describe(
          'Whether the client must enter the contact name before paying with this gateway',
        ),
        'require_custom_value1?': type('boolean').describe(
          'Whether the client must fill in client custom field 1 before paying with this gateway',
        ),
        'require_custom_value2?': type('boolean').describe(
          'Whether the client must fill in client custom field 2 before paying with this gateway',
        ),
        'require_custom_value3?': type('boolean').describe(
          'Whether the client must fill in client custom field 3 before paying with this gateway',
        ),
        'require_custom_value4?': type('boolean').describe(
          'Whether the client must fill in client custom field 4 before paying with this gateway',
        ),
        'require_cvv?': type('boolean').describe(
          "Whether the Authorize.net card form asks for the card's CVV",
        ),
        'require_postal_code?': type('boolean').describe(
          'Whether the client must enter a postal code before paying with this gateway',
        ),
        'require_zip?': type('boolean').describe(
          'Legacy flag, not used by the payment flow. require_postal_code is used instead',
        ),
        'settings?': type('unknown').describe(
          'Gateway settings that override the company settings',
        ),
        'show_billing_address?': type('boolean').describe(
          'Deprecated and not used. require_billing_address is used instead',
        ),
        'show_shipping_address?': type('boolean').describe(
          'Deprecated and not used. require_shipping_address is used instead',
        ),
        'test_mode?': type('boolean').describe('Whether the gateway runs in test mode'),
        'token_billing?': type('string').describe(
          'When card details are saved: always, optin, optout or off',
        ),
        'updated_at?': type('number.integer').describe(
          'When the gateway was last changed, as a Unix timestamp in seconds',
        ),
      }),
    )
    .output(type({ 'data?': CompanyGatewaySchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1CompanyGatewaysId: t.procedure
    .input(type({ 'include?': 'string', id: 'string' }))
    .output(type({ 'data?': CompanyGatewaySchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1CompanyGatewaysIdEdit: t.procedure
    .input(type({ 'include?': 'string', id: 'string' }))
    .output(type({ 'data?': CompanyGatewaySchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1CompanyGatewaysBulk: t.procedure
    .input(
      type({
        'index?': 'string',
        'action?': type('string').describe('The action to perform ie. archive / restore / delete'),
        'ids?': type(type('string').describe('string array of client hashed ids')).array(),
      }),
    )
    .output(type({ 'data?': type(CompanyGatewaySchema).array() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1CompanyLedger: t.procedure
    .input(type({ 'include?': 'string' }))
    .output(type({ 'data?': type(CompanyLedgerSchema).array(), 'meta?': MetaSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ConnectedAccount: t.procedure
    .input(type({ 'include?': 'string', 'include_static?': 'string', 'clear_cache?': 'string' }))
    .output(UserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Designs: t.procedure
    .input(
      type({
        'include?': 'string',
        'index?': 'string',
        'per_page?': 'number.integer',
        'page?': 'number.integer',
        'sort?': 'string[]',
      }),
    )
    .output(type({ 'data?': type(DesignSchema).array(), 'meta?': MetaSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Designs: t.procedure
    .input(
      type({
        'include?': 'string',
        'id?': type('string').describe('The design hashed id'),
        'name?': type('string').describe('The design name'),
        'design?': type({
          'includes?': type('string').describe(
            'The <style> and <link> includes of the design, as HTML. The PDF is built from includes, header, body and footer in that order',
          ),
          'header?': type('string').describe(
            'The header section of the design, as HTML. The PDF is built from includes, header, body and footer in that order',
          ),
          'body?': type('string').describe(
            'The body section of the design, as HTML. The PDF is built from includes, header, body and footer in that order',
          ),
          'product?': type('string').describe(
            'Legacy product table section, kept for older designs. It is not used when the PDF is built',
          ),
          'task?': type('string').describe(
            'Legacy task table section, kept for older designs. It is not used when the PDF is built',
          ),
          'footer?': type('string').describe(
            'The footer section of the design, as HTML. The PDF is built from includes, header, body and footer in that order',
          ),
        }).describe('The HTML sections of the design'),
        'is_custom?': type('boolean').describe(
          'Flag to determine if the design is a custom user design',
        ),
        'is_active?': type('boolean').describe(
          'Flag to determine if the design is available for use',
        ),
        'is_deleted?': type('boolean').describe('Flag to determine if the design is deleted'),
        'created_at?': type('number.integer').describe('Timestamp'),
        'updated_at?': type('number.integer').describe('Timestamp'),
        'archived_at?': type('number.integer').describe(
          'When the design was archived, as a Unix timestamp in seconds; 0 when it is not archived',
        ),
        'entities?': type('string').describe(
          'A comma separated list of the entities the design can be used for',
        ),
        'is_free?': type('boolean').describe(
          'Whether the design is one of the built-in free designs (ids 1 to 4)',
        ),
        'is_template?': type('boolean').describe(
          'Whether the design is a template (for statements, payment receipts and other template output) rather than an entity PDF design',
        ),
      }),
    )
    .output(type({ 'data?': DesignSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1DesignsId: t.procedure
    .input(type({ 'include?': 'string', id: 'string' }))
    .output(type({ 'data?': DesignSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1DesignsId: t.procedure
    .input(
      type({
        'include?': 'string',
        id: 'string',
        'name?': type('string').describe('The design name'),
        'design?': type({
          'includes?': type('string').describe(
            'The <style> and <link> includes of the design, as HTML. The PDF is built from includes, header, body and footer in that order',
          ),
          'header?': type('string').describe(
            'The header section of the design, as HTML. The PDF is built from includes, header, body and footer in that order',
          ),
          'body?': type('string').describe(
            'The body section of the design, as HTML. The PDF is built from includes, header, body and footer in that order',
          ),
          'product?': type('string').describe(
            'Legacy product table section, kept for older designs. It is not used when the PDF is built',
          ),
          'task?': type('string').describe(
            'Legacy task table section, kept for older designs. It is not used when the PDF is built',
          ),
          'footer?': type('string').describe(
            'The footer section of the design, as HTML. The PDF is built from includes, header, body and footer in that order',
          ),
        }).describe('The HTML sections of the design'),
        'is_custom?': type('boolean').describe(
          'Flag to determine if the design is a custom user design',
        ),
        'is_active?': type('boolean').describe(
          'Flag to determine if the design is available for use',
        ),
        'is_deleted?': type('boolean').describe('Flag to determine if the design is deleted'),
        'created_at?': type('number.integer').describe('Timestamp'),
        'updated_at?': type('number.integer').describe('Timestamp'),
        'archived_at?': type('number.integer').describe(
          'When the design was archived, as a Unix timestamp in seconds; 0 when it is not archived',
        ),
        'entities?': type('string').describe(
          'A comma separated list of the entities the design can be used for',
        ),
        'is_free?': type('boolean').describe(
          'Whether the design is one of the built-in free designs (ids 1 to 4)',
        ),
        'is_template?': type('boolean').describe(
          'Whether the design is a template (for statements, payment receipts and other template output) rather than an entity PDF design',
        ),
      }),
    )
    .output(type({ 'data?': DesignSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1DesignsId: t.procedure
    .input(type({ 'include?': 'string', id: 'string' }))
    .output(type({ 'data?': DesignSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1DesignsIdEdit: t.procedure
    .input(type({ 'include?': 'string', id: 'string' }))
    .output(type({ 'data?': DesignSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1DesignsCreate: t.procedure
    .input(type({ 'include?': 'string' }))
    .output(type({ 'data?': DesignSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1DesignsBulk: t.procedure
    .input(
      type({
        'index?': 'string',
        'action?': type('string').describe('The action to perform ie. archive / restore / delete'),
        'ids?': type(type('string').describe('string array of client hashed ids')).array(),
      }),
    )
    .output(type({ 'data?': type(DesignSchema).array() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Documents: t.procedure
    .input(
      type({
        'include?': 'string',
        'index?': 'string',
        'per_page?': 'number.integer',
        'page?': 'number.integer',
        'sort?': 'string[]',
      }),
    )
    .output(type({ 'data?': type(DocumentSchema).array(), 'meta?': MetaSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Emails: t.procedure
    .input(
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
    )
    .output(type({ 'data?': InvoiceSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ExpenseCategories: t.procedure
    .input(
      type({
        'index?': 'string',
        'per_page?': 'number.integer',
        'page?': 'number.integer',
        'sort?': 'string[]',
      }),
    )
    .output(type({ 'data?': type(ExpenseCategorySchema).array(), 'meta?': MetaSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ExpenseCategories: t.procedure
    .input(
      type({
        'include?': 'string',
        'id?': type('string').describe('The expense hashed id'),
        'name?': type('string').describe('The expense category name'),
        'user_id?': type('string').describe('The user hashed id'),
        'is_deleted?': type('boolean').describe(
          'Flag determining whether the expense category has been deleted',
        ),
        'updated_at?': type('number.integer').describe('The updated at timestamp'),
        'created_at?': type('number.integer').describe('The created at timestamp'),
        'archived_at?': type('number.integer').describe(
          'When the expense category was archived, as a Unix timestamp in seconds; 0 when it is not archived',
        ),
        'color?': type('string').describe('The colour of the category as a hex code'),
      }),
    )
    .output(type({ 'data?': ExpenseCategorySchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ExpenseCategoriesCreate: t.procedure
    .output(type({ 'data?': ExpenseCategorySchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ExpenseCategoriesId: t.procedure
    .input(type({ id: 'string' }))
    .output(type({ 'data?': ExpenseCategorySchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1ExpenseCategoriesId: t.procedure
    .input(
      type({
        id: 'string',
        'name?': type('string').describe('The expense category name'),
        'user_id?': type('string').describe('The user hashed id'),
        'is_deleted?': type('boolean').describe(
          'Flag determining whether the expense category has been deleted',
        ),
        'updated_at?': type('number.integer').describe('The updated at timestamp'),
        'created_at?': type('number.integer').describe('The created at timestamp'),
        'archived_at?': type('number.integer').describe(
          'When the expense category was archived, as a Unix timestamp in seconds; 0 when it is not archived',
        ),
        'color?': type('string').describe('The colour of the category as a hex code'),
      }),
    )
    .output(type({ 'data?': ExpenseCategorySchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1ExpenseCategoriesId: t.procedure
    .input(type({ id: 'string' }))
    .output(type({ 'data?': ExpenseCategorySchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ExpenseCategoriesIdEdit: t.procedure
    .input(type({ id: 'string' }))
    .output(type({ 'data?': ExpenseCategorySchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ExpenseCategoriesBulk: t.procedure
    .input(
      type({
        'index?': 'string',
        'action?': type('string').describe('The action to perform ie. archive / restore / delete'),
        'ids?': type(type('string').describe('string array of client hashed ids')).array(),
      }),
    )
    .output(type({ 'data?': type(ExpenseCategorySchema).array() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Expenses: t.procedure
    .input(
      type({
        'include?': 'string',
        'index?': 'string',
        'per_page?': 'number.integer',
        'page?': 'number.integer',
        'sort?': 'string[]',
      }),
    )
    .output(type({ 'data?': type(ExpenseSchema).array(), 'meta?': MetaSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Expenses: t.procedure
    .input(type({ 'include?': 'string', body: ExpenseRequestSchema }))
    .output(type({ 'data?': ExpenseSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ExpensesId: t.procedure
    .input(type({ 'include?': 'string', id: 'string' }))
    .output(type({ 'data?': ExpenseSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1ExpensesId: t.procedure
    .input(type({ 'include?': 'string', id: 'string', body: ExpenseRequestSchema }))
    .output(type({ 'data?': ExpenseSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1ExpensesId: t.procedure
    .input(type({ 'include?': 'string', id: 'string' }))
    .output(type({ 'data?': ExpenseSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ExpensesIdEdit: t.procedure
    .input(type({ 'include?': 'string', id: 'string' }))
    .output(type({ 'data?': ExpenseSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ExpensesCreate: t.procedure
    .input(type({ 'include?': 'string' }))
    .output(type({ 'data?': ExpenseSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ExpensesBulk: t.procedure
    .input(
      type({
        'index?': 'string',
        'action?': type('string').describe('The action to perform ie. archive / restore / delete'),
        'ids?': type(type('string').describe('string array of client hashed ids')).array(),
      }),
    )
    .output(type({ 'data?': type(ExpenseSchema).array() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ExpensesIdUpload: t.procedure
    .input(type({ 'include?': 'string', id: 'string' }))
    .output(type({ 'data?': ExpenseSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Export: t.procedure
    .output(type({ 'message?': 'string', 'url?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1GroupSettings: t.procedure
    .input(
      type({
        'include?': 'string',
        'per_page?': 'number.integer',
        'page?': 'number.integer',
        'sort?': 'string[]',
      }),
    )
    .output(type({ 'data?': type(GroupSettingSchema).array(), 'meta?': MetaSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1GroupSettings: t.procedure
    .input(
      type({
        'include?': 'string',
        'id?': type('string').describe('The group setting hashed id'),
        'name?': type('string').describe('The name of the group'),
        'settings?': type({}).describe('The settings object'),
        'archived_at?': type('number.integer').describe(
          'When the group setting was archived, as a Unix timestamp in seconds; 0 when it is not archived',
        ),
        'created_at?': type('number.integer').describe(
          'When the group setting was created, as a Unix timestamp in seconds',
        ),
        'documents?': type(DocumentSchema)
          .array()
          .describe('The documents attached to the group setting'),
        'is_deleted?': type('boolean').describe('Whether the group setting has been deleted'),
        'updated_at?': type('number.integer').describe(
          'When the group setting was last changed, as a Unix timestamp in seconds',
        ),
      }),
    )
    .output(type({ 'data?': GroupSettingSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1GroupSettingsCreate: t.procedure
    .input(type({ 'include?': 'string' }))
    .output(type({ 'data?': GroupSettingSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1GroupSettingsId: t.procedure
    .input(type({ 'include?': 'string', id: 'string' }))
    .output(type({ 'data?': GroupSettingSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1GroupSettingsId: t.procedure
    .input(
      type({
        'include?': 'string',
        id: 'string',
        'name?': type('string').describe('The name of the group'),
        'settings?': type({}).describe('The settings object'),
        'archived_at?': type('number.integer').describe(
          'When the group setting was archived, as a Unix timestamp in seconds; 0 when it is not archived',
        ),
        'created_at?': type('number.integer').describe(
          'When the group setting was created, as a Unix timestamp in seconds',
        ),
        'documents?': type(DocumentSchema)
          .array()
          .describe('The documents attached to the group setting'),
        'is_deleted?': type('boolean').describe('Whether the group setting has been deleted'),
        'updated_at?': type('number.integer').describe(
          'When the group setting was last changed, as a Unix timestamp in seconds',
        ),
      }),
    )
    .output(type({ 'data?': GroupSettingSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1GroupSettingsId: t.procedure
    .input(type({ 'include?': 'string', id: 'string' }))
    .output(type({ 'data?': GroupSettingSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1GroupSettingsIdEdit: t.procedure
    .input(type({ 'include?': 'string', id: 'string' }))
    .output(type({ 'data?': GroupSettingSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1GroupSettingsBulk: t.procedure
    .input(
      type({
        'index?': 'string',
        'action?': type('string').describe('The action to perform ie. archive / restore / delete'),
        'ids?': type(type('string').describe('string array of client hashed ids')).array(),
      }),
    )
    .output(type({ 'data?': type(GroupSettingSchema).array() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1GroupSettingsIdUpload: t.procedure
    .input(type({ 'include?': 'string', id: 'string' }))
    .output(type({ 'data?': GroupSettingSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Preimport: t.procedure
    .input(type({ 'include?': 'string' }))
    .output(
      type({
        'hash?': type('string').describe(
          'Unique reference to the uploaded file(s), required for the subsequent import call.',
        ),
        'mappings?': type({
          '[string]': type({
            'available?': type('string[]').describe('System fields available for mapping.'),
            'headers?': type('string[][]').describe(
              'A two-element array: the first element is the CSV column headers, the second is a sample data row.',
            ),
            'hints?': type('number.integer | null')
              .array()
              .describe(
                'Suggested mapping indices into the `available` array for each CSV column. A value of null indicates no suggested match.',
              ),
          }),
        }).describe(
          'An object keyed by entity type containing field mapping data for each uploaded CSV.',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Import: t.procedure
    .input(
      type({
        'include?': 'string',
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
    )
    .output(type({ 'message?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ImportJson: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV1ConfirmPurchase: t.procedure.input(type({ 'include?': 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV1ProcessWebhook: t.procedure.input(type({ 'include?': 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV1ClaimLicense: t.procedure
    .input(type({ license_key: 'string', product_id: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Logout: t.procedure
    .input(type({ 'include?': 'string', 'index?': 'string' }))
    .output(type({ 'message?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1CompaniesPurgeCompany: t.procedure.input(type({ company: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV1CompaniesPurgeSaveSettingsCompany: t.procedure
    .input(type({ company: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1OneTimeToken: t.procedure
    .input(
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
    )
    .output(type({ 'hash?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1PaymentTerms: t.procedure
    .input(
      type({
        'include?': 'string',
        'index?': 'string',
        'per_page?': 'number.integer',
        'page?': 'number.integer',
        'sort?': 'string[]',
      }),
    )
    .output(type({ 'data?': type(PaymentTermSchema).array(), 'meta?': MetaSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1PaymentTerms: t.procedure
    .input(
      type({
        'include?': 'string',
        'num_days?': type('number.integer').describe('The payment term length in days'),
        'name?': type('string').describe('The payment term length in string format'),
        'created_at?': type('number.integer').describe('Timestamp'),
        'updated_at?': type('number.integer').describe('Timestamp'),
        'archived_at?': type('number.integer').describe('Timestamp'),
        'id?': type('string').describe('The payment term hashed id'),
        'is_deleted?': type('boolean').describe('Whether the payment term has been deleted'),
      }),
    )
    .output(type({ 'data?': PaymentTermSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1PaymentTermsCreate: t.procedure
    .input(type({ 'include?': 'string' }))
    .output(type({ 'data?': PaymentTermSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1PaymentTermsId: t.procedure
    .input(type({ 'include?': 'string', id: 'string' }))
    .output(type({ 'data?': PaymentTermSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1PaymentTermsId: t.procedure
    .input(
      type({
        'include?': 'string',
        id: 'string',
        'num_days?': type('number.integer').describe('The payment term length in days'),
        'name?': type('string').describe('The payment term length in string format'),
        'created_at?': type('number.integer').describe('Timestamp'),
        'updated_at?': type('number.integer').describe('Timestamp'),
        'archived_at?': type('number.integer').describe('Timestamp'),
        'is_deleted?': type('boolean').describe('Whether the payment term has been deleted'),
      }),
    )
    .output(type({ 'data?': PaymentTermSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1PaymentTermsId: t.procedure
    .input(type({ 'include?': 'string', id: 'string' }))
    .output(type({ 'data?': PaymentTermSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1PaymentTermsIdEdit: t.procedure
    .input(type({ 'include?': 'string', id: 'string' }))
    .output(type({ 'data?': PaymentTermSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1PaymentTermsBulk: t.procedure
    .input(
      type({
        'index?': 'string',
        'action?': type('string').describe('The action to perform ie. archive / restore / delete'),
        'ids?': type(type('string').describe('string array of client hashed ids')).array(),
      }),
    )
    .output(type({ 'data?': type(PaymentTermSchema).array() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Ping: t.procedure
    .output(type({ 'company_name?': 'string', 'user_name?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1HealthCheck: t.procedure
    .output(
      type({
        'system_health?': 'boolean',
        'extensions?': 'unknown[]',
        'php_version?': type({
          'minimum_php_version?': 'string',
          'current_php_version?': 'string',
          'current_php_cli_version?': 'string',
          'is_okay?': 'boolean',
          'memory_limit?': 'string',
        }),
        'env_writable?': 'boolean',
        'simple_db_check?': 'boolean',
        'cache_enabled?': 'boolean',
        'phantom_enabled?': 'boolean',
        'exec?': 'boolean',
        'open_basedir?': 'boolean',
        'mail_mailer?': 'string',
        'flutter_renderer?': 'string',
        'pdf_engine?': 'string',
        'queue?': 'string',
        'queue_data?': type({
          'failed?': 'number.integer',
          'pending?': 'number.integer',
          'last_error?': 'string',
        }),
        'jobs_pending?': 'number.integer',
        'trailing_slash?': 'boolean',
        'file_permissions?': 'string',
        'exchange_rate_api_not_configured?': 'boolean',
        'api_version?': 'string',
        'is_docker?': 'boolean',
        'pending_migrations?': 'boolean',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1LastError: t.procedure.output(type({ 'last_error?': 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV1PostmarkWebhook: t.procedure
    .input(type({ 'include?': 'string' }))
    .output(CreditSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Preview: t.procedure
    .input(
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1PreviewPurchaseOrder: t.procedure
    .input(
      type({
        'entity?': type("'purchase_order'").describe('The entity type to render'),
        'entity_id?': type('string').describe(
          'The hashed id of the purchase order to render; -1 or absent renders a blank entity',
        ),
        'design?': type({}).describe(
          'The design to render with, as stored on a Design (its design property holds body, header, footer, includes, product and task)',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1RecurringExpenses: t.procedure
    .input(
      type({
        'include?': 'string',
        'index?': 'string',
        'per_page?': 'number.integer',
        'page?': 'number.integer',
        'sort?': 'string[]',
      }),
    )
    .output(type({ 'data?': type(RecurringExpenseSchema).array(), 'meta?': MetaSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1RecurringExpenses: t.procedure
    .input(type({ 'include?': 'string', body: RecurringExpenseRequestSchema }))
    .output(type({ 'data?': RecurringExpenseSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1RecurringExpensesId: t.procedure
    .input(type({ 'include?': 'string', id: 'string' }))
    .output(type({ 'data?': RecurringExpenseSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1RecurringExpensesId: t.procedure
    .input(type({ 'include?': 'string', id: 'string', body: RecurringExpenseRequestSchema }))
    .output(type({ 'data?': RecurringExpenseSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1RecurringExpensesId: t.procedure
    .input(type({ 'include?': 'string', id: 'string' }))
    .output(type({ 'data?': RecurringExpenseSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1RecurringExpensesIdEdit: t.procedure
    .input(type({ 'include?': 'string', id: 'string' }))
    .output(type({ 'data?': RecurringExpenseSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1RecurringExpensesCreate: t.procedure
    .input(type({ 'include?': 'string' }))
    .output(type({ 'data?': RecurringExpenseSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1RecurringExpensesBulk: t.procedure
    .input(
      type({
        'index?': 'string',
        'action?': type('string').describe('The action to perform ie. archive / restore / delete'),
        'ids?': type(type('string').describe('string array of client hashed ids')).array(),
      }),
    )
    .output(type({ 'data?': type(RecurringExpenseSchema).array() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1RecurringExpensesIdUpload: t.procedure
    .input(type({ 'include?': 'string', id: 'string' }))
    .output(type({ 'data?': RecurringExpenseSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1RecurringQuotes: t.procedure
    .input(
      type({
        'include?': 'string',
        'per_page?': 'number.integer',
        'page?': 'number.integer',
        'sort?': 'string[]',
      }),
    )
    .output(type({ 'data?': type(RecurringQuoteSchema).array(), 'meta?': MetaSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1RecurringQuotes: t.procedure
    .input(
      type({
        'include?': 'string',
        'id?': type('string').describe('The hashed id of the recurring quote'),
        'user_id?': type('string').describe('The user hashed id'),
        'assigned_user_id?': type('string').describe('The assigned user hashed id'),
        'client_id?': type('string').describe('The client hashed id'),
        'status_id?': type('string').describe('The quote status variable'),
        'frequency_id?': type('string').describe('The recurring quote frequency'),
        'remaining_cycles?': type('number.integer').describe(
          'The number of quotes left to be generated',
        ),
        'number?': type('string').describe(
          'The recurringquote number - is a unique alpha numeric number per quote per company',
        ),
        'po_number?': type('string').describe(
          'The purchase order associated with this recurring quote',
        ),
        'terms?': type('string').describe('The quote terms'),
        'public_notes?': type('string').describe('The public notes of the quote'),
        'private_notes?': type('string').describe('The private notes of the quote'),
        'footer?': type('string').describe('The quote footer notes'),
        'custom_value1?': type('string').describe('A custom field value'),
        'custom_value2?': type('string').describe('A custom field value'),
        'custom_value3?': type('string').describe('A custom field value'),
        'custom_value4?': type('string').describe('A custom field value'),
        'tax_name1?': type('string').describe('The tax name'),
        'tax_name2?': type('string').describe('The tax name'),
        'tax_rate1?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38)
          .describe('The tax rate'),
        'tax_rate2?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38)
          .describe('The tax rate'),
        'tax_name3?': type('string').describe('The tax name'),
        'tax_rate3?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38)
          .describe('The tax rate'),
        'total_taxes?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38)
          .describe('The total taxes for the quote'),
        'line_items?': type(InvoiceItemSchema)
          .array()
          .describe('An array of objects which define the line items of the quote'),
        'amount?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38)
          .describe('The quote amount'),
        'balance?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38)
          .describe('The quote balance'),
        'paid_to_date?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38)
          .describe('The amount paid on the quote to date'),
        'discount?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38)
          .describe('The quote discount, can be an amount or a percentage'),
        'partial?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38)
          .describe('The deposit/partial amount'),
        'is_amount_discount?': type('boolean').describe(
          'Flag determining if the discount is an amount or a percentage',
        ),
        'is_deleted?': type('boolean').describe('Defines if the quote has been deleted'),
        'uses_inclusive_taxes?': type('boolean').describe(
          'Defines the type of taxes used as either inclusive or exclusive',
        ),
        'date?': type('string').describe(
          'The date of the recurring quote, an empty string when not set',
        ),
        'last_sent_date?': type('string').describe(
          'The date the last quote was generated and sent, an empty string when not set',
        ),
        'next_send_date?': type('string').describe(
          'The date the next quote is generated (YYYY-MM-DD HH:MM:SS), an empty string when not set',
        ),
        'partial_due_date?': type('string').describe(
          'The due date for the deposit/partial amount, an empty string when not set',
        ),
        'due_date?': type('string').describe(
          'The due date of the recurring quote, an empty string when not set. The generated quotes get their due date from due_date_days',
        ),
        'updated_at?': type('number.integer').describe('Timestamp'),
        'archived_at?': type('number.integer').describe('Timestamp'),
        'custom_surcharge1?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38)
          .describe('First Custom Surcharge'),
        'custom_surcharge2?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38)
          .describe('Second Custom Surcharge'),
        'custom_surcharge3?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38)
          .describe('Third Custom Surcharge'),
        'custom_surcharge4?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38)
          .describe('Fourth Custom Surcharge'),
        'custom_surcharge_tax1?': type('boolean').describe(
          'Toggles charging taxes on custom surcharge amounts',
        ),
        'custom_surcharge_tax2?': type('boolean').describe(
          'Toggles charging taxes on custom surcharge amounts',
        ),
        'custom_surcharge_tax3?': type('boolean').describe(
          'Toggles charging taxes on custom surcharge amounts',
        ),
        'custom_surcharge_tax4?': type('boolean').describe(
          'Toggles charging taxes on custom surcharge amounts',
        ),
        'auto_bill?': type('string').describe(
          "The auto bill setting: always, optin, optout or off. Defaults to the client's auto_bill setting",
        ),
        'auto_bill_enabled?': type('boolean').describe('True when auto_bill is always or optout'),
        'created_at?': type('number.integer').describe(
          'When the recurring quote was created, as a Unix timestamp in seconds',
        ),
        'design_id?': type('string').describe(
          'The hashed id of the design used to render the quotes this recurring quote generates',
        ),
        'documents?': type(DocumentSchema)
          .array()
          .describe('The documents attached to the recurring quote'),
        'due_date_days?': type('string').describe(
          "The day of the month the generated quotes are due, or terms to use the client's payment terms. An empty string when not set",
        ),
        'entity_type?': type('string').describe('The type of the record, always "recurringQuote"'),
        'exchange_rate?': type('number').describe(
          'The exchange rate between the client currency and the company currency',
        ),
        'has_expenses?': type('boolean').describe(
          'Legacy flag that Invoice Ninja does not set or accept for recurring quotes, so it is false',
        ),
        'has_tasks?': type('boolean').describe(
          'Legacy flag that Invoice Ninja does not set or accept for recurring quotes, so it is false',
        ),
        'invitations?': type(type({})).array().describe('The invitations of the recurring quote'),
        'project_id?': type('string').describe(
          'The hashed id of the project the recurring quote belongs to; empty if none',
        ),
        'recurring_dates?': type(type({}))
          .array()
          .describe('The upcoming dates quotes are generated on'),
        'subscription_id?': type('string').describe(
          'The hashed id of the subscription that created the recurring quote',
        ),
        'vendor_id?': type('string').describe(
          'The hashed id of the vendor linked to the recurring quote; empty if none',
        ),
      }),
    )
    .output(type({ 'data?': RecurringQuoteSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1RecurringQuotesCreate: t.procedure
    .input(type({ 'include?': 'string' }))
    .output(type({ 'data?': RecurringQuoteSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1RecurringQuotesId: t.procedure
    .input(type({ 'include?': 'string', id: 'string' }))
    .output(type({ 'data?': RecurringQuoteSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1RecurringQuotesId: t.procedure
    .input(
      type({
        'include?': 'string',
        id: 'string',
        'user_id?': type('string').describe('The user hashed id'),
        'assigned_user_id?': type('string').describe('The assigned user hashed id'),
        'client_id?': type('string').describe('The client hashed id'),
        'status_id?': type('string').describe('The quote status variable'),
        'frequency_id?': type('string').describe('The recurring quote frequency'),
        'remaining_cycles?': type('number.integer').describe(
          'The number of quotes left to be generated',
        ),
        'number?': type('string').describe(
          'The recurringquote number - is a unique alpha numeric number per quote per company',
        ),
        'po_number?': type('string').describe(
          'The purchase order associated with this recurring quote',
        ),
        'terms?': type('string').describe('The quote terms'),
        'public_notes?': type('string').describe('The public notes of the quote'),
        'private_notes?': type('string').describe('The private notes of the quote'),
        'footer?': type('string').describe('The quote footer notes'),
        'custom_value1?': type('string').describe('A custom field value'),
        'custom_value2?': type('string').describe('A custom field value'),
        'custom_value3?': type('string').describe('A custom field value'),
        'custom_value4?': type('string').describe('A custom field value'),
        'tax_name1?': type('string').describe('The tax name'),
        'tax_name2?': type('string').describe('The tax name'),
        'tax_rate1?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38)
          .describe('The tax rate'),
        'tax_rate2?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38)
          .describe('The tax rate'),
        'tax_name3?': type('string').describe('The tax name'),
        'tax_rate3?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38)
          .describe('The tax rate'),
        'total_taxes?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38)
          .describe('The total taxes for the quote'),
        'line_items?': type(InvoiceItemSchema)
          .array()
          .describe('An array of objects which define the line items of the quote'),
        'amount?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38)
          .describe('The quote amount'),
        'balance?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38)
          .describe('The quote balance'),
        'paid_to_date?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38)
          .describe('The amount paid on the quote to date'),
        'discount?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38)
          .describe('The quote discount, can be an amount or a percentage'),
        'partial?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38)
          .describe('The deposit/partial amount'),
        'is_amount_discount?': type('boolean').describe(
          'Flag determining if the discount is an amount or a percentage',
        ),
        'is_deleted?': type('boolean').describe('Defines if the quote has been deleted'),
        'uses_inclusive_taxes?': type('boolean').describe(
          'Defines the type of taxes used as either inclusive or exclusive',
        ),
        'date?': type('string').describe(
          'The date of the recurring quote, an empty string when not set',
        ),
        'last_sent_date?': type('string').describe(
          'The date the last quote was generated and sent, an empty string when not set',
        ),
        'next_send_date?': type('string').describe(
          'The date the next quote is generated (YYYY-MM-DD HH:MM:SS), an empty string when not set',
        ),
        'partial_due_date?': type('string').describe(
          'The due date for the deposit/partial amount, an empty string when not set',
        ),
        'due_date?': type('string').describe(
          'The due date of the recurring quote, an empty string when not set. The generated quotes get their due date from due_date_days',
        ),
        'updated_at?': type('number.integer').describe('Timestamp'),
        'archived_at?': type('number.integer').describe('Timestamp'),
        'custom_surcharge1?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38)
          .describe('First Custom Surcharge'),
        'custom_surcharge2?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38)
          .describe('Second Custom Surcharge'),
        'custom_surcharge3?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38)
          .describe('Third Custom Surcharge'),
        'custom_surcharge4?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38)
          .describe('Fourth Custom Surcharge'),
        'custom_surcharge_tax1?': type('boolean').describe(
          'Toggles charging taxes on custom surcharge amounts',
        ),
        'custom_surcharge_tax2?': type('boolean').describe(
          'Toggles charging taxes on custom surcharge amounts',
        ),
        'custom_surcharge_tax3?': type('boolean').describe(
          'Toggles charging taxes on custom surcharge amounts',
        ),
        'custom_surcharge_tax4?': type('boolean').describe(
          'Toggles charging taxes on custom surcharge amounts',
        ),
        'auto_bill?': type('string').describe(
          "The auto bill setting: always, optin, optout or off. Defaults to the client's auto_bill setting",
        ),
        'auto_bill_enabled?': type('boolean').describe('True when auto_bill is always or optout'),
        'created_at?': type('number.integer').describe(
          'When the recurring quote was created, as a Unix timestamp in seconds',
        ),
        'design_id?': type('string').describe(
          'The hashed id of the design used to render the quotes this recurring quote generates',
        ),
        'documents?': type(DocumentSchema)
          .array()
          .describe('The documents attached to the recurring quote'),
        'due_date_days?': type('string').describe(
          "The day of the month the generated quotes are due, or terms to use the client's payment terms. An empty string when not set",
        ),
        'entity_type?': type('string').describe('The type of the record, always "recurringQuote"'),
        'exchange_rate?': type('number').describe(
          'The exchange rate between the client currency and the company currency',
        ),
        'has_expenses?': type('boolean').describe(
          'Legacy flag that Invoice Ninja does not set or accept for recurring quotes, so it is false',
        ),
        'has_tasks?': type('boolean').describe(
          'Legacy flag that Invoice Ninja does not set or accept for recurring quotes, so it is false',
        ),
        'invitations?': type(type({})).array().describe('The invitations of the recurring quote'),
        'project_id?': type('string').describe(
          'The hashed id of the project the recurring quote belongs to; empty if none',
        ),
        'recurring_dates?': type(type({}))
          .array()
          .describe('The upcoming dates quotes are generated on'),
        'subscription_id?': type('string').describe(
          'The hashed id of the subscription that created the recurring quote',
        ),
        'vendor_id?': type('string').describe(
          'The hashed id of the vendor linked to the recurring quote; empty if none',
        ),
      }),
    )
    .output(type({ 'data?': RecurringQuoteSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1RecurringQuotesId: t.procedure
    .input(type({ 'include?': 'string', id: 'string' }))
    .output(type({ 'data?': RecurringQuoteSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1RecurringQuotesIdEdit: t.procedure
    .input(type({ 'include?': 'string', id: 'string' }))
    .output(type({ 'data?': RecurringQuoteSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1RecurringQuotesIdUpload: t.procedure
    .input(type({ 'include?': 'string', id: 'string' }))
    .output(type({ 'data?': RecurringQuoteSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1RecurringQuotesBulk: t.procedure
    .input(
      type({
        'index?': 'string',
        'action?': type('string').describe('The action to perform ie. archive / restore / delete'),
        'ids?': type(type('string').describe('string array of client hashed ids')).array(),
      }),
    )
    .output(type({ 'data?': type(RecurringQuoteSchema).array() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ReportsContacts: t.procedure
    .input(
      type({
        'per_page?': 'number.integer',
        'page?': 'number.integer',
        'date_range?': type('string').describe(
          'The string representation of the date range of data to be returned',
        ),
        'date_key?': type('string').describe('The date column to search between.'),
        'start_date?': type('string').describe('The start date to search between'),
        'end_date?': type('string').describe('The end date to search between'),
        'report_keys?': type(type('string').describe('Array of Keys to export')).array(),
      }),
    )
    .output(type({ 'message?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ReportsClients: t.procedure
    .input(
      type({
        'per_page?': 'number.integer',
        'page?': 'number.integer',
        'date_range?': type('string').describe(
          'The string representation of the date range of data to be returned',
        ),
        'date_key?': type('string').describe('The date column to search between.'),
        'start_date?': type('string').describe('The start date to search between'),
        'end_date?': type('string').describe('The end date to search between'),
        'report_keys?': type(type('string').describe('Array of Keys to export')).array(),
      }),
    )
    .output(type({ 'message?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ReportsCredits: t.procedure
    .input(GenericReportSchemaSchema)
    .output(type({ 'message?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ReportsDocuments: t.procedure
    .input(
      type({
        'per_page?': 'number.integer',
        'page?': 'number.integer',
        'date_range?': type('string').describe(
          'The string representation of the date range of data to be returned',
        ),
        'date_key?': type('string').describe('The date column to search between.'),
        'start_date?': type('string').describe('The start date to search between'),
        'end_date?': type('string').describe('The end date to search between'),
        'report_keys?': type(type('string').describe('Array of Keys to export')).array(),
      }),
    )
    .output(type({ 'message?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ReportsExpenses: t.procedure
    .input(GenericReportSchemaSchema)
    .output(type({ 'message?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ReportsInvoiceItems: t.procedure
    .input(
      type({
        'per_page?': 'number.integer',
        'page?': 'number.integer',
        'date_range?': type('string').describe(
          'The string representation of the date range of data to be returned',
        ),
        'date_key?': type('string').describe('The date column to search between.'),
        'start_date?': type('string').describe('The start date to search between'),
        'end_date?': type('string').describe('The end date to search between'),
        'report_keys?': type(type('string').describe('Array of Keys to export')).array(),
      }),
    )
    .output(type({ 'message?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ReportsInvoices: t.procedure
    .input(
      type({
        'per_page?': 'number.integer',
        'page?': 'number.integer',
        'date_range?': type('string').describe(
          'The string representation of the date range of data to be returned',
        ),
        'date_key?': type('string').describe('The date column to search between.'),
        'start_date?': type('string').describe('The start date to search between'),
        'end_date?': type('string').describe('The end date to search between'),
        'report_keys?': type(type('string').describe('Array of Keys to export')).array(),
      }),
    )
    .output(type({ 'message?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ReportsPayments: t.procedure
    .input(
      type({
        'per_page?': 'number.integer',
        'page?': 'number.integer',
        'date_range?': type('string').describe(
          'The string representation of the date range of data to be returned',
        ),
        'date_key?': type('string').describe('The date column to search between.'),
        'start_date?': type('string').describe('The start date to search between'),
        'end_date?': type('string').describe('The end date to search between'),
        'report_keys?': type(type('string').describe('Array of Keys to export')).array(),
      }),
    )
    .output(type({ 'message?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ReportsProducts: t.procedure
    .input(
      type({
        'per_page?': 'number.integer',
        'page?': 'number.integer',
        'date_range?': type('string').describe(
          'The string representation of the date range of data to be returned',
        ),
        'date_key?': type('string').describe('The date column to search between.'),
        'start_date?': type('string').describe('The start date to search between'),
        'end_date?': type('string').describe('The end date to search between'),
        'report_keys?': type(type('string').describe('Array of Keys to export')).array(),
      }),
    )
    .output(type({ 'message?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ReportsProductSales: t.procedure
    .input(
      type({
        'per_page?': 'number.integer',
        'page?': 'number.integer',
        'date_range?': type('string').describe(
          'The string representation of the date range of data to be returned',
        ),
        'date_key?': type('string').describe('The date column to search between.'),
        'start_date?': type('string').describe('The start date to search between'),
        'end_date?': type('string').describe('The end date to search between'),
        'report_keys?': type(type('string').describe('Array of Keys to export')).array(),
      }),
    )
    .output(type({ 'message?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ReportsProfitloss: t.procedure
    .input(
      type({
        'per_page?': 'number.integer',
        'page?': 'number.integer',
        'date_range?': type('string').describe(
          'The string representation of the date range of data to be returned',
        ),
        'date_key?': type('string').describe('The date column to search between.'),
        'start_date?': type('string').describe('The start date to search between'),
        'end_date?': type('string').describe('The end date to search between'),
        'report_keys?': type(type('string').describe('Array of Keys to export')).array(),
      }),
    )
    .output(type({ 'message?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ReportsQuoteItems: t.procedure
    .input(
      type({
        'per_page?': 'number.integer',
        'page?': 'number.integer',
        'date_range?': type('string').describe(
          'The string representation of the date range of data to be returned',
        ),
        'date_key?': type('string').describe('The date column to search between.'),
        'start_date?': type('string').describe('The start date to search between'),
        'end_date?': type('string').describe('The end date to search between'),
        'report_keys?': type(type('string').describe('Array of Keys to export')).array(),
      }),
    )
    .output(type({ 'message?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ReportsQuotes: t.procedure
    .input(
      type({
        'per_page?': 'number.integer',
        'page?': 'number.integer',
        'date_range?': type('string').describe(
          'The string representation of the date range of data to be returned',
        ),
        'date_key?': type('string').describe('The date column to search between.'),
        'start_date?': type('string').describe('The start date to search between'),
        'end_date?': type('string').describe('The end date to search between'),
        'report_keys?': type(type('string').describe('Array of Keys to export')).array(),
      }),
    )
    .output(type({ 'message?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ReportsRecurringInvoices: t.procedure
    .input(
      type({
        'per_page?': 'number.integer',
        'page?': 'number.integer',
        'date_range?': type('string').describe(
          'The string representation of the date range of data to be returned',
        ),
        'date_key?': type('string').describe('The date column to search between.'),
        'start_date?': type('string').describe('The start date to search between'),
        'end_date?': type('string').describe('The end date to search between'),
        'report_keys?': type(type('string').describe('Array of Keys to export')).array(),
      }),
    )
    .output(type({ 'message?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ReportsTasks: t.procedure
    .input(
      type({
        'per_page?': 'number.integer',
        'page?': 'number.integer',
        'date_range?': type('string').describe(
          'The string representation of the date range of data to be returned',
        ),
        'date_key?': type('string').describe('The date column to search between.'),
        'start_date?': type('string').describe('The start date to search between'),
        'end_date?': type('string').describe('The end date to search between'),
        'report_keys?': type(type('string').describe('Array of Keys to export')).array(),
      }),
    )
    .output(type({ 'message?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ReportsActivities: t.procedure
    .input(GenericReportSchemaSchema)
    .output(type({ 'message?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ReportsClientContacts: t.procedure
    .input(GenericReportSchemaSchema)
    .output(type({ 'message?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ReportsArDetailReport: t.procedure
    .input(GenericReportSchemaSchema)
    .output(type({ 'message?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ReportsArSummaryReport: t.procedure
    .input(GenericReportSchemaSchema)
    .output(type({ 'message?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ReportsClientBalanceReport: t.procedure
    .input(GenericReportSchemaSchema)
    .output(type({ 'message?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ReportsClientSalesReport: t.procedure
    .input(GenericReportSchemaSchema)
    .output(type({ 'message?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ReportsTaxSummaryReport: t.procedure
    .input(GenericReportSchemaSchema)
    .output(type({ 'message?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ReportsTaxPeriodReport: t.procedure
    .input(GenericReportSchemaSchema)
    .output(type({ 'message?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ReportsUserSalesReport: t.procedure
    .input(GenericReportSchemaSchema)
    .output(type({ 'message?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ReportsProjects: t.procedure
    .input(GenericReportSchemaSchema)
    .output(type({ 'message?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ReportsPreviewHash: t.procedure
    .input(type({ hash: 'string', body: type({}) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ExportsPreviewHash: t.procedure
    .input(type({ hash: 'string', body: type({}) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SelfUpdate: t.procedure.input(type({ 'include?': 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV1SelfUpdateCheckVersion: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1Statics: t.procedure
    .input(type({ 'include?': 'string' }))
    .output(
      type({
        'industries?': type(TagAssignmentSchema).array(),
        'countries?': type(
          type({
            'id?': 'string',
            'capital?': 'string | null',
            'citizenship?': 'string',
            'country_code?': 'string',
            'currency?': 'string | null',
            'currency_code?': 'string | null',
            'currency_sub_unit?': 'string | null',
            'full_name?': 'string | null',
            'iso_3166_2?': 'string',
            'iso_3166_3?': 'string',
            'name?': 'string',
            'region_code?': 'string',
            'sub_region_code?': 'string',
            'eea?': 'boolean',
            'swap_postal_code?': 'boolean',
            'swap_currency_symbol?': 'boolean',
            'thousand_separator?': 'string',
            'decimal_separator?': 'string',
          }),
        ).array(),
        'payment_types?': type(
          type({ 'id?': 'string', 'name?': 'string', 'gateway_type_id?': 'number.integer | null' }),
        ).array(),
        'languages?': type(
          type({ 'id?': 'string', 'name?': 'string', 'locale?': 'string' }),
        ).array(),
        'currencies?': type(
          type({
            'id?': 'string',
            'name?': 'string',
            'symbol?': 'string',
            'precision?': 'number.integer',
            'thousand_separator?': 'string',
            'decimal_separator?': 'string',
            'code?': 'string',
            'swap_currency_symbol?': 'boolean',
            'exchange_rate?': 'number.integer',
          }),
        ).array(),
        'sizes?': type(TagAssignmentSchema).array(),
        'datetime_formats?': type(
          type({
            'id?': 'string',
            'format?': 'string',
            'format_moment?': 'string',
            'format_dart?': 'string',
          }),
        ).array(),
        'gateways?': type(
          type({
            'id?': 'string',
            'name?': 'string',
            'key?': 'string',
            'provider?': 'string',
            'visible?': 'boolean',
            'sort_order?': 'number.integer',
            'site_url?': 'string | null',
            'is_offsite?': 'boolean',
            'is_secure?': 'boolean',
            'fields?': 'string',
            'default_gateway_type_id?': 'string',
            'created_at?': 'number.integer',
            'updated_at?': 'number.integer',
            'options?': 'unknown',
          }),
        ).array(),
        'timezones?': type(
          type({
            'id?': 'string',
            'name?': 'string',
            'location?': 'string',
            'utc_offset?': 'number.integer',
          }),
        ).array(),
        'date_formats?': type(
          type({
            'id?': 'string',
            'format?': 'string',
            'format_moment?': 'string',
            'format_dart?': 'string',
          }),
        ).array(),
        'templates?': type({
          'invoice?': type({ 'subject?': 'string', 'body?': 'string' }),
          'quote?': type({ 'subject?': 'string', 'body?': 'string' }),
          'payment?': type({ 'subject?': 'string', 'body?': 'string' }),
          'payment_failed?': type({ 'subject?': 'string', 'body?': 'string' }),
          'quote_reminder1?': type({ 'subject?': 'string', 'body?': 'string' }),
          'reminder1?': type({ 'subject?': 'string', 'body?': 'string' }),
          'reminder2?': type({ 'subject?': 'string', 'body?': 'string' }),
          'reminder3?': type({ 'subject?': 'string', 'body?': 'string' }),
          'reminder_endless?': type({ 'subject?': 'string', 'body?': 'string' }),
          'statement?': type({ 'subject?': 'string', 'body?': 'string' }),
          'purchase_order?': type({ 'subject?': 'string', 'body?': 'string' }),
          'partial_payment?': type({ 'subject?': 'string', 'body?': 'string' }),
        }),
        'bulk_updates?': type({
          'client?': 'string[]',
          'expense?': 'string[]',
          'recurring_invoice?': 'string[]',
          'task?': 'string[]',
        }),
        'license_key?': type('string | false').describe(
          'Self-hosted only: the configured license key, or false when none is set',
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Subscriptions: t.procedure
    .input(
      type({
        'include?': 'string',
        'per_page?': 'number.integer',
        'page?': 'number.integer',
        'sort?': 'string[]',
      }),
    )
    .output(type({ 'data?': type(SubscriptionSchema).array(), 'meta?': MetaSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Subscriptions: t.procedure
    .input(
      type({
        'include?': 'string',
        'id?': type('string').describe('Unique identifier for the subscription'),
        'user_id?': type('string').describe(
          'Unique identifier for the user associated with the subscription',
        ),
        'frequency_id?': type('string').describe('integer const representation of the frequency'),
        'auto_bill?': type('string').describe('enum setting'),
        'promo_code?': type('string').describe('Promotional code applied to the subscription'),
        'promo_discount?': type('number').describe(
          'Discount percentage or amount applied to the subscription',
        ),
        'is_amount_discount?': type('boolean').describe(
          'Indicates whether the discount is a fixed amount',
        ),
        'allow_cancellation?': type('boolean').describe(
          'Indicates whether the subscription can be cancelled',
        ),
        'per_seat_enabled?': type('boolean').describe(
          'Indicates whether the subscription pricing is per seat',
        ),
        'currency_id?': type('string').describe(
          'Unique identifier for the currency used in the subscription, an empty string when not set',
        ),
        'max_seats_limit?': type('number.integer').describe(
          'Maximum number of seats allowed for the subscription',
        ),
        'trial_enabled?': type('boolean').describe(
          'Indicates whether the subscription has a trial period',
        ),
        'trial_duration?': type('number.integer').describe('Duration of the trial period in days'),
        'allow_query_overrides?': type('boolean').describe(
          'Indicates whether query overrides are allowed for the subscription',
        ),
        'allow_plan_changes?': type('boolean').describe(
          'Indicates whether plan changes are allowed for the subscription',
        ),
        'refund_period?': type('number.integer').describe(
          'Number of days within which refunds can be requested',
        ),
        'webhook_configuration?': type('unknown').describe(
          'The webhook called after a purchase: post_purchase_url, post_purchase_rest_method (post or put), post_purchase_headers and post_purchase_body',
        ),
        'is_deleted?': type('boolean').describe(
          'Indicates whether the subscription has been deleted',
        ),
        'archived_at?': type('number.integer').describe('Timestamp'),
        'created_at?': type('number.integer').describe('Timestamp'),
        'updated_at?': type('number.integer').describe('Timestamp'),
        'assigned_user_id?': type('string').describe(
          'The hashed id of the user the subscription is assigned to; empty if none',
        ),
        'company_id?': type('string').describe(
          'The hashed id of the company the subscription belongs to',
        ),
        'group_id?': type('string').describe(
          'The hashed id of the group settings applied to clients who subscribe',
        ),
        'name?': type('string').describe(
          'The name of the subscription, shown in the billing portal',
        ),
        'optional_product_ids?': type('string').describe(
          'A comma separated list of the hashed ids of optional one-off products',
        ),
        'optional_recurring_product_ids?': type('string').describe(
          'A comma separated list of the hashed ids of optional recurring products',
        ),
        'plan_map?': type('string').describe('Deprecated, always an empty string'),
        'price?': type('number').describe(
          'The price charged in the billing portal when no promo code is applied',
        ),
        'product_ids?': type('string').describe(
          'A comma separated list of the hashed ids of one-off products',
        ),
        'promo_price?': type('number').describe(
          'The price charged in the billing portal once the promo_code is entered',
        ),
        'purchase_page?': type('string').describe(
          'The client portal URL to purchase the subscription',
        ),
        'recurring_product_ids?': type('string').describe(
          'A comma separated list of the hashed ids of recurring products',
        ),
        'registration_required?': type('boolean').describe(
          'Whether clients have to register before purchasing',
        ),
        'remaining_cycles?': type('number.integer').describe(
          'The number of billing cycles, -1 for endless',
        ),
        'steps?': type('string').describe(
          'A comma separated list of the billing portal purchase steps, in order (see /api/v1/subscriptions/steps)',
        ),
        'use_inventory_management?': type('boolean').describe(
          'Whether the billing portal checks product stock and blocks products that are out of stock',
        ),
      }),
    )
    .output(type({ 'data?': SubscriptionSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SubscriptionsCreate: t.procedure
    .input(type({ 'include?': 'string' }))
    .output(type({ 'data?': SubscriptionSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SubscriptionsId: t.procedure
    .input(type({ 'include?': 'string', id: 'string' }))
    .output(type({ 'data?': SubscriptionSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1SubscriptionsId: t.procedure
    .input(
      type({
        'include?': 'string',
        id: 'string',
        'user_id?': type('string').describe(
          'Unique identifier for the user associated with the subscription',
        ),
        'frequency_id?': type('string').describe('integer const representation of the frequency'),
        'auto_bill?': type('string').describe('enum setting'),
        'promo_code?': type('string').describe('Promotional code applied to the subscription'),
        'promo_discount?': type('number').describe(
          'Discount percentage or amount applied to the subscription',
        ),
        'is_amount_discount?': type('boolean').describe(
          'Indicates whether the discount is a fixed amount',
        ),
        'allow_cancellation?': type('boolean').describe(
          'Indicates whether the subscription can be cancelled',
        ),
        'per_seat_enabled?': type('boolean').describe(
          'Indicates whether the subscription pricing is per seat',
        ),
        'currency_id?': type('string').describe(
          'Unique identifier for the currency used in the subscription, an empty string when not set',
        ),
        'max_seats_limit?': type('number.integer').describe(
          'Maximum number of seats allowed for the subscription',
        ),
        'trial_enabled?': type('boolean').describe(
          'Indicates whether the subscription has a trial period',
        ),
        'trial_duration?': type('number.integer').describe('Duration of the trial period in days'),
        'allow_query_overrides?': type('boolean').describe(
          'Indicates whether query overrides are allowed for the subscription',
        ),
        'allow_plan_changes?': type('boolean').describe(
          'Indicates whether plan changes are allowed for the subscription',
        ),
        'refund_period?': type('number.integer').describe(
          'Number of days within which refunds can be requested',
        ),
        'webhook_configuration?': type('unknown').describe(
          'The webhook called after a purchase: post_purchase_url, post_purchase_rest_method (post or put), post_purchase_headers and post_purchase_body',
        ),
        'is_deleted?': type('boolean').describe(
          'Indicates whether the subscription has been deleted',
        ),
        'archived_at?': type('number.integer').describe('Timestamp'),
        'created_at?': type('number.integer').describe('Timestamp'),
        'updated_at?': type('number.integer').describe('Timestamp'),
        'assigned_user_id?': type('string').describe(
          'The hashed id of the user the subscription is assigned to; empty if none',
        ),
        'company_id?': type('string').describe(
          'The hashed id of the company the subscription belongs to',
        ),
        'group_id?': type('string').describe(
          'The hashed id of the group settings applied to clients who subscribe',
        ),
        'name?': type('string').describe(
          'The name of the subscription, shown in the billing portal',
        ),
        'optional_product_ids?': type('string').describe(
          'A comma separated list of the hashed ids of optional one-off products',
        ),
        'optional_recurring_product_ids?': type('string').describe(
          'A comma separated list of the hashed ids of optional recurring products',
        ),
        'plan_map?': type('string').describe('Deprecated, always an empty string'),
        'price?': type('number').describe(
          'The price charged in the billing portal when no promo code is applied',
        ),
        'product_ids?': type('string').describe(
          'A comma separated list of the hashed ids of one-off products',
        ),
        'promo_price?': type('number').describe(
          'The price charged in the billing portal once the promo_code is entered',
        ),
        'purchase_page?': type('string').describe(
          'The client portal URL to purchase the subscription',
        ),
        'recurring_product_ids?': type('string').describe(
          'A comma separated list of the hashed ids of recurring products',
        ),
        'registration_required?': type('boolean').describe(
          'Whether clients have to register before purchasing',
        ),
        'remaining_cycles?': type('number.integer').describe(
          'The number of billing cycles, -1 for endless',
        ),
        'steps?': type('string').describe(
          'A comma separated list of the billing portal purchase steps, in order (see /api/v1/subscriptions/steps)',
        ),
        'use_inventory_management?': type('boolean').describe(
          'Whether the billing portal checks product stock and blocks products that are out of stock',
        ),
      }),
    )
    .output(type({ 'data?': SubscriptionSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1SubscriptionsId: t.procedure
    .input(type({ 'include?': 'string', id: 'string' }))
    .output(type({ 'data?': SubscriptionSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SubscriptionsIdEdit: t.procedure
    .input(type({ 'include?': 'string', id: 'string' }))
    .output(type({ 'data?': SubscriptionSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SubscriptionsBulk: t.procedure
    .input(
      type({
        'index?': 'string',
        'action?': type('string').describe('The action to perform ie. archive / restore / delete'),
        'ids?': type(type('string').describe('string array of client hashed ids')).array(),
      }),
    )
    .output(type({ 'data?': type(SubscriptionSchema).array() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Scheduler: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV1SupportMessagesSend: t.procedure
    .input(type({ 'message?': type('string').describe('The support message') }))
    .output(type(type('string').describe('Server response')).array())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SystemLogs: t.procedure
    .input(
      type({
        'include?': 'string',
        'per_page?': 'number.integer',
        'page?': 'number.integer',
        'sort?': 'string[]',
      }),
    )
    .output(type({ 'data?': type(SystemLogSchema).array(), 'meta?': MetaSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SystemLogsId: t.procedure
    .input(type({ 'include?': 'string', id: 'string' }))
    .output(SystemLogSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1TaskSchedulers: t.procedure
    .output(type({ 'data?': type(TaskSchedulerSchema).array() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1TaskSchedulers: t.procedure
    .input(TaskSchedulerSchemaSchema)
    .output(type({ 'data?': TaskSchedulerSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1TaskSchedulersCreate: t.procedure
    .input(type({ 'include?': 'string', 'per_page?': 'number.integer', 'page?': 'number.integer' }))
    .output(type({ 'data?': TaskSchedulerSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1TaskSchedulersId: t.procedure
    .input(type({ id: 'string' }))
    .output(type({ 'data?': TaskSchedulerSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1TaskSchedulersId: t.procedure
    .input(
      type({
        id: 'string',
        'paused?': type('boolean').describe('The scheduler paused state'),
        'repeat_every?': type('string').describe('Accepted values (DAY,WEEK,MONTH,3MONTHS,YEAR)'),
        'start_from?': type('number.integer').describe(
          'Timestamp when we should start the scheduler, default is today',
        ),
        'job?': type('string').describe(
          'Job, we can find list of available jobs in Scheduler model',
        ),
        'date_range?': type('string').describe(
          'The string representation of the date range of data to be returned',
        ),
        'date_key?': type('string').describe('The date column to search between.'),
        'start_date?': type('string').describe('The start date to search between'),
        'end_date?': type('string').describe('The end date to search between'),
        'report_keys?': type(type('string').describe('Array of Keys to export')).array(),
      }),
    )
    .output(type({ 'data?': TaskSchedulerSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1TaskSchedulersId: t.procedure
    .input(type({ id: 'string' }))
    .output(type({ 'data?': TaskSchedulerSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1TaskSchedulersIdEdit: t.procedure
    .input(type({ id: 'string' }))
    .output(type({ 'data?': TaskSchedulerSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1TaskSchedulersBulk: t.procedure
    .input(
      type({
        'index?': 'string',
        'action?': type('string').describe('The action to perform ie. archive / restore / delete'),
        'ids?': type(type('string').describe('string array of client hashed ids')).array(),
      }),
    )
    .output(type({ 'data?': type(TaskSchedulerSchema).array() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1TaskStatuses: t.procedure
    .input(
      type({
        'include?': 'string',
        'index?': 'string',
        'per_page?': 'number.integer',
        'page?': 'number.integer',
        'sort?': 'string[]',
      }),
    )
    .output(type({ 'data?': type(TaskStatusSchema).array(), 'meta?': MetaSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1TaskStatuses: t.procedure
    .input(
      type({
        'include?': 'string',
        'id?': type('string').describe('The task status hashed id'),
        'name?': type('string').describe('The task status name'),
        'color?': type('string').describe('The task status color - hex value'),
        'created_at?': type('number.integer').describe('Timestamp'),
        'is_deleted?': type('boolean').describe(
          'A boolean flag determining if the task status has been deleted',
        ),
        'updated_at?': type('number.integer').describe('Timestamp'),
        'archived_at?': type('number.integer').describe('Timestamp'),
        'status_order?': type('number.integer | null').describe(
          'The sort order of the status, null when the statuses have not been sorted',
        ),
      }),
    )
    .output(type({ 'data?': TaskStatusSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1TaskStatusesCreate: t.procedure
    .input(type({ 'include?': 'string' }))
    .output(type({ 'data?': TaskStatusSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1TaskStatusesId: t.procedure
    .input(type({ 'include?': 'string', id: 'string' }))
    .output(type({ 'data?': TaskStatusSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1TaskStatusesId: t.procedure
    .input(
      type({
        'include?': 'string',
        id: 'string',
        'name?': type('string').describe('The task status name'),
        'color?': type('string').describe('The task status color - hex value'),
        'created_at?': type('number.integer').describe('Timestamp'),
        'is_deleted?': type('boolean').describe(
          'A boolean flag determining if the task status has been deleted',
        ),
        'updated_at?': type('number.integer').describe('Timestamp'),
        'archived_at?': type('number.integer').describe('Timestamp'),
        'status_order?': type('number.integer | null').describe(
          'The sort order of the status, null when the statuses have not been sorted',
        ),
      }),
    )
    .output(type({ 'data?': TaskStatusSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1TaskStatusesId: t.procedure
    .input(type({ 'include?': 'string', id: 'string' }))
    .output(type({ 'data?': TaskStatusSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1TaskStatusesIdEdit: t.procedure
    .input(type({ 'include?': 'string', id: 'string' }))
    .output(type({ 'data?': TaskStatusSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1TaskStatusesBulk: t.procedure
    .input(
      type({
        'index?': 'string',
        'action?': type('string').describe('The action to perform ie. archive / restore / delete'),
        'ids?': type(type('string').describe('string array of client hashed ids')).array(),
      }),
    )
    .output(type({ 'data?': type(TaskStatusSchema).array() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1TaxRates: t.procedure
    .input(
      type({
        'index?': 'string',
        'per_page?': 'number.integer',
        'page?': 'number.integer',
        'sort?': 'string[]',
      }),
    )
    .output(type({ 'data?': type(TaxRateSchema).array(), 'meta?': MetaSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1TaxRates: t.procedure
    .input(TaxRateRequestSchema)
    .output(type({ 'data?': TaxRateSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1TaxRatesCreate: t.procedure.output(type({ 'data?': TaxRateSchema })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1TaxRatesId: t.procedure
    .input(type({ id: 'string' }))
    .output(type({ 'data?': TaxRateSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1TaxRatesId: t.procedure
    .input(
      type({
        id: 'string',
        'name?': type('string').describe('The tax name'),
        'rate?': type('number').describe('The tax rate'),
        'is_deleted?': type('boolean').describe(
          'Boolean flag determining if the tax has been deleted',
        ),
        'archived_at?': type('number.integer').describe(
          'When the tax rate was archived, as a Unix timestamp in seconds; 0 when it is not archived',
        ),
        'created_at?': type('number.integer').describe(
          'When the tax rate was created, as a Unix timestamp in seconds',
        ),
        'updated_at?': type('number.integer').describe(
          'When the tax rate was last changed, as a Unix timestamp in seconds',
        ),
      }),
    )
    .output(type({ 'data?': TaxRateSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1TaxRatesId: t.procedure
    .input(type({ id: 'string' }))
    .output(type({ 'data?': TaxRateSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1TaxRatesIdEdit: t.procedure
    .input(type({ id: 'string' }))
    .output(type({ 'data?': TaxRateSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1TaxRatesBulk: t.procedure
    .input(
      type({
        'index?': 'string',
        'action?': type('string').describe('The action to perform ie. archive / restore / delete'),
        'ids?': type(type('string').describe('string array of client hashed ids')).array(),
      }),
    )
    .output(type({ 'data?': type(TaxRateSchema).array() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Templates: t.procedure
    .input(
      type({
        'per_page?': 'number.integer',
        'page?': 'number.integer',
        'subject?': type('string').describe('The email template subject'),
        'body?': type('string').describe('The email template body'),
      }),
    )
    .output(
      type({
        'subject?': 'string',
        'body?': 'string',
        'wrapper?': 'string',
        'raw_body?': 'string',
        'raw_subject?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1TemplatesPreviewHash: t.procedure
    .input(type({ hash: 'string', body: type({}) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Search: t.procedure
    .input(type({}))
    .output(
      type({
        'clients?': type(
          type({ 'name?': 'string', 'type?': 'string', 'id?': 'string', 'path?': 'string' }),
        ).array(),
        'client_contacts?': type(
          type({ 'name?': 'string', 'type?': 'string', 'id?': 'string', 'path?': 'string' }),
        ).array(),
        'invoices?': type(
          type({ 'name?': 'string', 'type?': 'string', 'id?': 'string', 'path?': 'string' }),
        ).array(),
        'projects?': type(
          type({ 'name?': 'string', 'type?': 'string', 'id?': 'string', 'path?': 'string' }),
        ).array(),
        'settings?': type(
          type({
            'name?': 'string',
            'heading?': 'string',
            'type?': 'string',
            'id?': 'string',
            'path?': 'string',
            'keywords?': 'string',
          }),
        ).array(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Tokens: t.procedure
    .input(
      type({
        'include?': 'string',
        'index?': 'string',
        'per_page?': 'number.integer',
        'page?': 'number.integer',
        'sort?': 'string[]',
      }),
    )
    .output(type({ 'data?': type(CompanyTokenSchema).array(), 'meta?': MetaSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Tokens: t.procedure
    .input(
      type({
        'include?': 'string',
        'name?': type('string').describe('The token name'),
        'token?': type('string').describe('The token value'),
        'is_system?': type('boolean').describe(
          'Determines whether the token is created by the system rather than a user',
        ),
        'archived_at?': type('number.integer').describe(
          'When the API token was archived, as a Unix timestamp in seconds; 0 when it is not archived',
        ),
        'created_at?': type('number.integer').describe(
          'When the API token was created, as a Unix timestamp in seconds',
        ),
        'id?': type('string').describe('The company token hashed id'),
        'is_deleted?': type('boolean').describe('Whether the company token has been deleted'),
        'updated_at?': type('number.integer').describe(
          'When the API token was last changed, as a Unix timestamp in seconds',
        ),
        'user_id?': type('string').describe('The hashed id of the user the token belongs to'),
      }),
    )
    .output(type({ 'data?': CompanyTokenSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1TokensId: t.procedure
    .input(type({ 'include?': 'string', id: 'string' }))
    .output(type({ 'data?': CompanyTokenSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1TokensId: t.procedure
    .input(
      type({
        'include?': 'string',
        id: 'string',
        'name?': type('string').describe('The token name'),
        'token?': type('string').describe('The token value'),
        'is_system?': type('boolean').describe(
          'Determines whether the token is created by the system rather than a user',
        ),
        'archived_at?': type('number.integer').describe(
          'When the API token was archived, as a Unix timestamp in seconds; 0 when it is not archived',
        ),
        'created_at?': type('number.integer').describe(
          'When the API token was created, as a Unix timestamp in seconds',
        ),
        'is_deleted?': type('boolean').describe('Whether the company token has been deleted'),
        'updated_at?': type('number.integer').describe(
          'When the API token was last changed, as a Unix timestamp in seconds',
        ),
        'user_id?': type('string').describe('The hashed id of the user the token belongs to'),
      }),
    )
    .output(type({ 'data?': CompanyTokenSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1TokensId: t.procedure
    .input(type({ 'include?': 'string', id: 'string' }))
    .output(type({ 'data?': CompanyTokenSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1TokensIdEdit: t.procedure
    .input(type({ 'include?': 'string', id: 'string' }))
    .output(type({ 'data?': CompanyTokenSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1TokensCreate: t.procedure
    .input(type({ 'include?': 'string' }))
    .output(type({ 'data?': CompanyTokenSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1TokensBulk: t.procedure
    .input(
      type({
        'index?': 'string',
        'action?': type('string').describe('The action to perform ie. archive / restore / delete'),
        'ids?': type(type('string').describe('string array of client hashed ids')).array(),
      }),
    )
    .output(type({ 'data?': type(CompanyTokenSchema).array() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Users: t.procedure
    .input(
      type({
        'include?': 'string',
        'per_page?': 'number.integer',
        'page?': 'number.integer',
        'sort?': 'string[]',
      }),
    )
    .output(type({ 'data?': type(UserSchema).array(), 'meta?': MetaSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Users: t.procedure
    .input(type({ 'include?': 'string', body: UserRequestSchema }))
    .output(type({ 'data?': UserSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1UsersCreate: t.procedure
    .input(type({ 'include?': 'string' }))
    .output(type({ 'data?': UserSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1UsersId: t.procedure
    .input(type({ 'include?': 'string', id: 'string' }))
    .output(type({ 'data?': UserSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1UsersId: t.procedure
    .input(type({ 'include?': 'string', id: 'string', body: UserRequestSchema }))
    .output(type({ 'data?': UserSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1UsersBulk: t.procedure
    .input(
      type({
        'index?': 'string',
        'action?': type('string').describe('The action to perform ie. archive / restore / delete'),
        'ids?': type(type('string').describe('string array of client hashed ids')).array(),
      }),
    )
    .output(type({ 'data?': type(UserSchema).array() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1UsersUserDetachFromCompany: t.procedure
    .input(type({ 'include?': 'string', user: 'string' }))
    .output(type({ 'message?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1UsersUserInvite: t.procedure
    .input(type({ 'include?': 'string', user: 'string' }))
    .output(type({ 'message?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1UserUserReconfirm: t.procedure
    .input(type({ 'include?': 'string', user: 'string' }))
    .output(type({ 'message?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Webhooks: t.procedure
    .input(
      type({
        'include?': 'string',
        'index?': 'string',
        'per_page?': 'number.integer',
        'page?': 'number.integer',
        'sort?': 'string[]',
      }),
    )
    .output(type({ 'data?': type(WebhookSchema).array(), 'meta?': MetaSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Webhooks: t.procedure
    .input(
      type({
        'include?': 'string',
        'id?': type('string').describe('The subscription hashed id'),
        'event_id?': type('string').describe('The subscription event id'),
        'target_url?': type('string').describe('The api endpoint'),
        'format?': type('string').describe('JSON or UBL'),
        'archived_at?': type('number.integer').describe(
          'When the webhook was archived, as a Unix timestamp in seconds; 0 when it is not archived',
        ),
        'company_id?': type('string').describe(
          'The hashed id of the company the webhook belongs to',
        ),
        'created_at?': type('number.integer').describe(
          'When the webhook was created, as a Unix timestamp in seconds',
        ),
        'headers?': type(type({ '[string]': 'string' }))
          .or(type('unknown[]').and(type('unknown[] <= 0')))
          .describe(
            'Additional HTTP headers sent with the webhook request, as a map of header name to value. An empty array when there are none',
          ),
        'is_deleted?': type('boolean').describe('Whether the webhook has been deleted'),
        'rest_method?': type('string').describe(
          'The HTTP method used to call the target URL, post or put',
        ),
        'updated_at?': type('number.integer').describe(
          'When the webhook was last changed, as a Unix timestamp in seconds',
        ),
        'user_id?': type('string').describe('The hashed id of the user who created the webhook'),
      }),
    )
    .output(type({ 'data?': WebhookSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1WebhooksId: t.procedure
    .input(type({ 'include?': 'string', id: 'string' }))
    .output(type({ 'data?': WebhookSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1WebhooksId: t.procedure
    .input(
      type({
        'include?': 'string',
        id: 'string',
        'event_id?': type('string').describe('The subscription event id'),
        'target_url?': type('string').describe('The api endpoint'),
        'format?': type('string').describe('JSON or UBL'),
        'archived_at?': type('number.integer').describe(
          'When the webhook was archived, as a Unix timestamp in seconds; 0 when it is not archived',
        ),
        'company_id?': type('string').describe(
          'The hashed id of the company the webhook belongs to',
        ),
        'created_at?': type('number.integer').describe(
          'When the webhook was created, as a Unix timestamp in seconds',
        ),
        'headers?': type(type({ '[string]': 'string' }))
          .or(type('unknown[]').and(type('unknown[] <= 0')))
          .describe(
            'Additional HTTP headers sent with the webhook request, as a map of header name to value. An empty array when there are none',
          ),
        'is_deleted?': type('boolean').describe('Whether the webhook has been deleted'),
        'rest_method?': type('string').describe(
          'The HTTP method used to call the target URL, post or put',
        ),
        'updated_at?': type('number.integer').describe(
          'When the webhook was last changed, as a Unix timestamp in seconds',
        ),
        'user_id?': type('string').describe('The hashed id of the user who created the webhook'),
      }),
    )
    .output(type({ 'data?': WebhookSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1WebhooksId: t.procedure
    .input(type({ 'include?': 'string', id: 'string' }))
    .output(type({ 'data?': WebhookSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1WebhooksIdEdit: t.procedure
    .input(type({ 'include?': 'string', id: 'string' }))
    .output(type({ 'data?': WebhookSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1WebhooksCreate: t.procedure
    .input(type({ 'include?': 'string' }))
    .output(type({ 'data?': WebhookSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1WebhooksBulk: t.procedure
    .input(
      type({
        'index?': 'string',
        'action?': type('string').describe('The action to perform ie. archive / restore / delete'),
        'ids?': type(type('string').describe('string array of client hashed ids')).array(),
      }),
    )
    .output(type({ 'data?': type(WebhookSchema).array() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ReportsVendors: t.procedure
    .input(
      type({
        'date_range?': 'string',
        'report_keys?': type(type({})).array(),
        'send_email?': 'boolean',
      }),
    )
    .output(type({ 'message?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ReportsPurchaseOrders: t.procedure
    .input(
      type({
        'date_range?': 'string',
        'report_keys?': type(type({})).array(),
        'send_email?': 'boolean',
      }),
    )
    .output(type({ 'message?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ReportsPurchaseOrderItems: t.procedure
    .input(
      type({
        'date_range?': 'string',
        'report_keys?': type(type({})).array(),
        'send_email?': 'boolean',
      }),
    )
    .output(type({ 'message?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ReportsRecurringInvoiceItems: t.procedure
    .input(
      type({
        'date_range?': 'string',
        'report_keys?': type(type({})).array(),
        'send_email?': 'boolean',
      }),
    )
    .output(type({ 'message?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ReportsLocations: t.procedure
    .input(
      type({
        'date_range?': 'string',
        'report_keys?': type(type({})).array(),
        'send_email?': 'boolean',
      }),
    )
    .output(type({ 'message?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ReportsClientLocations: t.procedure
    .input(
      type({
        'date_range?': 'string',
        'report_keys?': type(type({})).array(),
        'send_email?': 'boolean',
      }),
    )
    .output(type({ 'message?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SubscriptionsSteps: t.procedure
    .output(
      type({
        'App\\Livewire\\BillingPortal\\Authentication\\Login?': type({
          'id?': 'string',
          'dependencies?': type(type({})).array(),
        }),
        'App\\Livewire\\BillingPortal\\Authentication\\RegisterOrLogin?': type({
          'id?': 'string',
          'dependencies?': type(type({})).array(),
        }),
        'App\\Livewire\\BillingPortal\\Authentication\\Register?': type({
          'id?': 'string',
          'dependencies?': type(type({})).array(),
        }),
        'App\\Livewire\\BillingPortal\\Cart\\Cart?': type({
          'id?': 'string',
          'dependencies?': type(type({})).array(),
        }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1RefreshReact: t.procedure
    .input(type({ 'created_at?': 'number.integer', 'updated_at?': 'number.integer' }))
    .output(type({ 'data?': type(CompanyUserSchema).array(), 'meta?': MetaSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1LoginPrecheck: t.procedure
    .input(type({ 'email?': 'string' }))
    .output(type({ 'methods?': 'string[]', 'secret_required?': 'boolean' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1CompanyGatewaysCompanyGatewayClone: t.procedure
    .input(type({ company_gateway: 'string' }))
    .output(type({ 'data?': CompanyGatewaySchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1WebhooksWebhookRetry: t.procedure
    .input(type({ webhook: 'string', 'entity?': 'string', 'entity_id?': 'string' }))
    .output(type({ 'data?': WebhookSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1FiltersEntity: t.procedure
    .input(type({ entity: 'string' }))
    .output(type('string[]'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1LivePreview: t.procedure
    .input(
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1CompaniesCompanyLogo: t.procedure.input(type({ company: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1DocumentsDocumentDownload: t.procedure.input(type({ document: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putApiV1CompanyUsersUser: t.procedure
    .input(
      type({
        user: 'string',
        'company_user?': type({ 'notifications?': type({ 'email?': 'string[]' }) }),
      }),
    )
    .output(type({ 'data?': CompanyUserRefSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1CompanyUsersUserFlutterSettings: t.procedure
    .input(type({ 'include?': 'string', user: 'string', flutter_settings: 'unknown' }))
    .output(type({ 'data?': UserSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Credits: t.procedure
    .input(
      type({
        'include?': 'string',
        'index?': 'string',
        'per_page?': 'number.integer',
        'page?': 'number.integer',
        'sort?': 'string[]',
      }),
    )
    .output(type({ 'data?': type(CreditSchema).array(), 'meta?': MetaSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Credits: t.procedure
    .input(
      type({
        'include?': 'string',
        'user_id?': type('string').describe('The user hashed id'),
        'assigned_user_id?': type('string').describe('The assigned user hashed id'),
        client_id: type('string').describe('The client hashed id'),
        'number?': type('string').describe(
          'The credit number - is a unique alpha numeric number per credit per company',
        ),
        'po_number?': type('string').describe('The purchase order associated with this credit'),
        'terms?': type('string').describe('The credit terms'),
        'public_notes?': type('string').describe('The public notes of the credit'),
        'private_notes?': type('string').describe('The private notes of the credit'),
        'footer?': type('string').describe('The credit footer notes'),
        'custom_value1?': type('string').describe('A custom field value'),
        'custom_value2?': type('string').describe('A custom field value'),
        'custom_value3?': type('string').describe('A custom field value'),
        'custom_value4?': type('string').describe('A custom field value'),
        'tax_name1?': type('string').describe('The tax name'),
        'tax_name2?': type('string').describe('The tax name'),
        'tax_rate1?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38)
          .describe('The tax rate'),
        'tax_rate2?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38)
          .describe('The tax rate'),
        'tax_name3?': type('string').describe('The tax name'),
        'tax_rate3?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38)
          .describe('The tax rate'),
        'line_items?': type(InvoiceItemSchema)
          .array()
          .describe('An array of objects which define the line items of the credit'),
        'invitations?': type(CreditInvitationRequestSchema)
          .array()
          .describe('An array of objects which define the invitations of the credit'),
        'discount?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38)
          .describe('The credit discount, can be an amount or a percentage'),
        'partial?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38)
          .describe('The deposit/partial amount'),
        'is_amount_discount?': type('boolean').describe(
          'Flag determining if the discount is an amount or a percentage',
        ),
        'uses_inclusive_taxes?': type('boolean').describe(
          'Defines the type of taxes used as either inclusive or exclusive',
        ),
        'date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ).describe('The credit Date'),
        'partial_due_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ).describe('The due date for the deposit/partial amount'),
        'due_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ).describe('The due date of the credit'),
        'custom_surcharge1?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38)
          .describe('First Custom Surcharge'),
        'custom_surcharge2?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38)
          .describe('Second Custom Surcharge'),
        'custom_surcharge3?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38)
          .describe('Third Custom Surcharge'),
        'custom_surcharge4?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38)
          .describe('Fourth Custom Surcharge'),
        'custom_surcharge_tax1?': type('boolean').describe(
          'Toggles charging taxes on custom surcharge amounts',
        ),
        'custom_surcharge_tax2?': type('boolean').describe(
          'Toggles charging taxes on custom surcharge amounts',
        ),
        'custom_surcharge_tax3?': type('boolean').describe(
          'Toggles charging taxes on custom surcharge amounts',
        ),
        'custom_surcharge_tax4?': type('boolean').describe(
          'Toggles charging taxes on custom surcharge amounts',
        ),
        'project_id?': type('string').describe('The project associated with this credit'),
        'tags?': type('string[]').describe(
          'Full sync array of hashed tag IDs. Omit to leave existing tags unchanged; send [] to detach all tags.',
        ),
      }),
    )
    .output(type({ 'data?': CreditSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1CreditsId: t.procedure
    .input(type({ 'include?': 'string', id: 'string' }))
    .output(type({ 'data?': CreditSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1CreditsId: t.procedure
    .input(
      type({
        'include?': 'string',
        id: 'string',
        'user_id?': type('string').describe('The user hashed id'),
        'assigned_user_id?': type('string').describe('The assigned user hashed id'),
        client_id: type('string').describe('The client hashed id'),
        'number?': type('string').describe(
          'The credit number - is a unique alpha numeric number per credit per company',
        ),
        'po_number?': type('string').describe('The purchase order associated with this credit'),
        'terms?': type('string').describe('The credit terms'),
        'public_notes?': type('string').describe('The public notes of the credit'),
        'private_notes?': type('string').describe('The private notes of the credit'),
        'footer?': type('string').describe('The credit footer notes'),
        'custom_value1?': type('string').describe('A custom field value'),
        'custom_value2?': type('string').describe('A custom field value'),
        'custom_value3?': type('string').describe('A custom field value'),
        'custom_value4?': type('string').describe('A custom field value'),
        'tax_name1?': type('string').describe('The tax name'),
        'tax_name2?': type('string').describe('The tax name'),
        'tax_rate1?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38)
          .describe('The tax rate'),
        'tax_rate2?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38)
          .describe('The tax rate'),
        'tax_name3?': type('string').describe('The tax name'),
        'tax_rate3?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38)
          .describe('The tax rate'),
        'line_items?': type(InvoiceItemSchema)
          .array()
          .describe('An array of objects which define the line items of the credit'),
        'invitations?': type(CreditInvitationRequestSchema)
          .array()
          .describe('An array of objects which define the invitations of the credit'),
        'discount?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38)
          .describe('The credit discount, can be an amount or a percentage'),
        'partial?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38)
          .describe('The deposit/partial amount'),
        'is_amount_discount?': type('boolean').describe(
          'Flag determining if the discount is an amount or a percentage',
        ),
        'uses_inclusive_taxes?': type('boolean').describe(
          'Defines the type of taxes used as either inclusive or exclusive',
        ),
        'date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ).describe('The credit Date'),
        'partial_due_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ).describe('The due date for the deposit/partial amount'),
        'due_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ).describe('The due date of the credit'),
        'custom_surcharge1?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38)
          .describe('First Custom Surcharge'),
        'custom_surcharge2?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38)
          .describe('Second Custom Surcharge'),
        'custom_surcharge3?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38)
          .describe('Third Custom Surcharge'),
        'custom_surcharge4?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38)
          .describe('Fourth Custom Surcharge'),
        'custom_surcharge_tax1?': type('boolean').describe(
          'Toggles charging taxes on custom surcharge amounts',
        ),
        'custom_surcharge_tax2?': type('boolean').describe(
          'Toggles charging taxes on custom surcharge amounts',
        ),
        'custom_surcharge_tax3?': type('boolean').describe(
          'Toggles charging taxes on custom surcharge amounts',
        ),
        'custom_surcharge_tax4?': type('boolean').describe(
          'Toggles charging taxes on custom surcharge amounts',
        ),
        'project_id?': type('string').describe('The project associated with this credit'),
        'tags?': type('string[]').describe(
          'Full sync array of hashed tag IDs. Omit to leave existing tags unchanged; send [] to detach all tags.',
        ),
      }),
    )
    .output(type({ 'data?': CreditSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1CreditsId: t.procedure
    .input(type({ 'include?': 'string', id: 'string' }))
    .output(type({ 'data?': CreditSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1CreditsIdEdit: t.procedure
    .input(type({ 'include?': 'string', id: 'string' }))
    .output(type({ 'data?': CreditSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1CreditsCreate: t.procedure
    .input(type({ 'include?': 'string' }))
    .output(type({ 'data?': CreditSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1CreditsBulk: t.procedure
    .input(
      type({
        'index?': 'string',
        'action?': type('string').describe('The action to perform ie. archive / restore / delete'),
        'ids?': type(type('string').describe('string array of client hashed ids')).array(),
      }),
    )
    .output(type({ 'data?': type(CreditSchema).array() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1CreditInvitationKeyDownload: t.procedure
    .input(type({ 'include?': 'string', invitation_key: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1CreditsIdUpload: t.procedure
    .input(type({ 'include?': 'string', id: 'string' }))
    .output(type({ 'data?': CreditSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1CreditsCreditAction: t.procedure
    .input(
      type({
        credit: 'string',
        action:
          "'mark_paid' | 'clone_to_credit' | 'mark_sent' | 'archive' | 'restore' | 'delete' | 'email' | 'send_email' | 'download'",
      }),
    )
    .output(type({ 'data?': CreditSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1DocumentsDocument: t.procedure
    .input(type({ document: 'string' }))
    .output(type({ 'data?': DocumentSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1DocumentsDocument: t.procedure
    .input(type({ document: 'string', 'name?': 'string', 'is_public?': 'boolean' }))
    .output(type({ 'data?': DocumentSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1DocumentsDocument: t.procedure
    .input(type({ document: 'string' }))
    .output(type({ 'message?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1DocumentsDocumentEdit: t.procedure
    .input(type({ document: 'string' }))
    .output(type({ 'data?': DocumentSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1DocumentsBulk: t.procedure
    .input(DocumentBulkRequestSchema)
    .output(
      type(type({ data: type(DocumentSchema).array(), 'meta?': MetaSchema })).or(
        type({ message: 'string' }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Tags: t.procedure
    .input(
      type({
        'index?': 'string',
        'per_page?': 'number.integer',
        'page?': 'number.integer',
        entity_type: "'task' | 'project'",
        'filter?': 'string',
        'sort?': 'string',
      }),
    )
    .output(type({ 'data?': type(TagSchema).array(), 'meta?': MetaSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Tags: t.procedure
    .input(TagRequestSchema)
    .output(type({ 'data?': TagSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1TagsCreate: t.procedure.output(type({ 'data?': TagSchema })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1TagsId: t.procedure
    .input(type({ id: 'string' }))
    .output(type({ 'data?': TagSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1TagsId: t.procedure
    .input(
      type({
        id: 'string',
        'name?': type('string').narrow(
          (data, ctx) => [...data].length <= 191 || ctx.mustBe('at most 191 characters'),
        ),
        'color?': type(type('string').and(/^#(?:[0-9a-fA-F]{3}){1,2}$/)).or('null'),
      }),
    )
    .output(type({ 'data?': TagSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1TagsId: t.procedure
    .input(type({ id: 'string' }))
    .output(type({ 'data?': TagSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1TagsIdEdit: t.procedure
    .input(type({ id: 'string' }))
    .output(type({ 'data?': TagSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1TagsBulk: t.procedure
    .input(
      type({
        action: "'archive' | 'restore' | 'delete'",
        ids: type('string[]').describe('Array of hashed tag IDs to action'),
      }),
    )
    .output(type({ 'data?': type(TagSchema).array() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Locations: t.procedure
    .input(
      type({
        'index?': 'string',
        'per_page?': 'number.integer',
        'page?': 'number.integer',
        'sort?': 'string[]',
        'name?': 'string',
      }),
    )
    .output(type({ 'data?': type(LocationSchema).array() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Locations: t.procedure
    .input(
      type({
        'index?': 'string',
        'name?': type('string').describe('The location name'),
        'address1?': type('string').describe('The first line of the address'),
        'address2?': type('string').describe('The second line of the address'),
        'city?': type('string').describe('The city name'),
        'state?': type('string').describe('The state or region'),
        'postal_code?': type('string').describe('The postal or zip code'),
        'country_id?': type('string').describe('The ID of the associated country'),
        'custom_value1?': type('string | null').describe('Custom field value 1'),
        'custom_value2?': type('string | null').describe('Custom field value 2'),
        'custom_value3?': type('string | null').describe('Custom field value 3'),
        'custom_value4?': type('string | null').describe('Custom field value 4'),
        'is_shipping_location?': type('boolean').describe(
          'Indicates if this is a shipping location',
        ),
        'assigned_user_id?': type('string').describe('The assigned user hashed id'),
        'client_id?': type('string').describe('The client hashed id'),
        'vendor_id?': type('string').describe('The vendor hashed id'),
      }),
    )
    .output(type({ 'data?': LocationSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1LocationsId: t.procedure
    .input(type({ 'index?': 'string', id: 'string' }))
    .output(type({ 'data?': LocationSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1LocationsId: t.procedure
    .input(
      type({
        'index?': 'string',
        id: 'string',
        'name?': type('string').describe('The location name'),
        'address1?': type('string').describe('The first line of the address'),
        'address2?': type('string').describe('The second line of the address'),
        'city?': type('string').describe('The city name'),
        'state?': type('string').describe('The state or region'),
        'postal_code?': type('string').describe('The postal or zip code'),
        'country_id?': type('string').describe('The ID of the associated country'),
        'custom_value1?': type('string | null').describe('Custom field value 1'),
        'custom_value2?': type('string | null').describe('Custom field value 2'),
        'custom_value3?': type('string | null').describe('Custom field value 3'),
        'custom_value4?': type('string | null').describe('Custom field value 4'),
        'is_shipping_location?': type('boolean').describe(
          'Indicates if this is a shipping location',
        ),
        'assigned_user_id?': type('string').describe('The assigned user hashed id'),
        'client_id?': type('string').describe('The client hashed id'),
        'vendor_id?': type('string').describe('The vendor hashed id'),
      }),
    )
    .output(type({ 'data?': LocationSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1LocationsId: t.procedure
    .input(type({ id: 'string' }))
    .output(type({ 'data?': LocationSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1LocationsIdEdit: t.procedure
    .input(type({ 'index?': 'string', id: 'string' }))
    .output(type({ 'data?': LocationSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1LocationsCreate: t.procedure
    .input(type({ 'index?': 'string' }))
    .output(type({ 'data?': LocationSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1LocationsBulk: t.procedure
    .input(
      type({
        'index?': 'string',
        'action?': type('string').describe('The action to perform ie. archive / restore / delete'),
        'ids?': type(type('string').describe('string array of client hashed ids')).array(),
      }),
    )
    .output(type({ 'data?': type(LocationSchema).array() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1RecurringInvoices: t.procedure
    .input(
      type({
        'include?': 'string',
        'index?': 'string',
        'per_page?': 'number.integer',
        'page?': 'number.integer',
        'sort?': 'string[]',
        'client_id?': 'string',
        'created_at?': 'number.integer',
        'updated_at?': 'number.integer',
        'is_deleted?': 'boolean',
        'filter_deleted_clients?': 'string',
        'vendor_id?': 'string',
        'filter?': 'string',
        'client_status?': 'string',
        'number?': 'string',
        'product_key?': 'string',
        'next_send_between?': 'string',
        'frequency_id?': 'string',
      }),
    )
    .output(type({ 'data?': type(RecurringInvoiceSchema).array(), 'meta?': MetaSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1RecurringInvoices: t.procedure
    .input(
      type({
        'include?': 'string',
        client_id: type('string').describe('The hashed ID of the client'),
        'date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ).describe('Recurring invoice date'),
        'due_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ).describe('Due date for the recurring invoice'),
        frequency_id: type('string').describe('Frequency ID for recurring invoice'),
        'remaining_cycles?': type('string').describe('Number of remaining cycles'),
        'private_notes?': type('string').describe('Private notes for the recurring invoice'),
        'public_notes?': type('string').describe('Public notes for the recurring invoice'),
        'custom_value1?': type('string').describe('Custom field value 1'),
        'custom_value2?': type('string').describe('Custom field value 2'),
        'custom_value3?': type('string').describe('Custom field value 3'),
        'custom_value4?': type('string').describe('Custom field value 4'),
        'line_items?': type(InvoiceItemSchema)
          .array()
          .describe('An array of objects which define the line items of the invoice'),
        'tags?': type('string[]').describe(
          'Full sync array of hashed tag IDs. Omit to leave existing tags unchanged; send [] to detach all tags.',
        ),
      }),
    )
    .output(type({ 'data?': RecurringInvoiceSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1RecurringInvoicesId: t.procedure
    .input(type({ 'include?': 'string', id: 'string' }))
    .output(type({ 'data?': RecurringInvoiceSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1RecurringInvoicesId: t.procedure
    .input(
      type({
        'include?': 'string',
        id: 'string',
        client_id: type('string').describe('The hashed ID of the client'),
        'date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ).describe('Recurring invoice date'),
        'due_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ).describe('Due date for the recurring invoice'),
        frequency_id: type('string').describe('Frequency ID for recurring invoice'),
        'remaining_cycles?': type('string').describe('Number of remaining cycles'),
        'private_notes?': type('string').describe('Private notes for the recurring invoice'),
        'public_notes?': type('string').describe('Public notes for the recurring invoice'),
        'custom_value1?': type('string').describe('Custom field value 1'),
        'custom_value2?': type('string').describe('Custom field value 2'),
        'custom_value3?': type('string').describe('Custom field value 3'),
        'custom_value4?': type('string').describe('Custom field value 4'),
        'line_items?': type(InvoiceItemSchema)
          .array()
          .describe('An array of objects which define the line items of the invoice'),
        'tags?': type('string[]').describe(
          'Full sync array of hashed tag IDs. Omit to leave existing tags unchanged; send [] to detach all tags.',
        ),
      }),
    )
    .output(type({ 'data?': RecurringInvoiceSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1RecurringInvoicesId: t.procedure
    .input(type({ 'include?': 'string', id: 'string' }))
    .output(type({ 'data?': RecurringInvoiceSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1RecurringInvoicesIdEdit: t.procedure
    .input(type({ 'include?': 'string', id: 'string' }))
    .output(type({ 'data?': RecurringInvoiceSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1RecurringInvoicesCreate: t.procedure
    .input(type({ 'include?': 'string' }))
    .output(type({ 'data?': RecurringInvoiceSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1RecurringInvoicesBulk: t.procedure
    .input(
      type({
        'index?': 'string',
        'action?': type('string').describe(
          'The action to be performed, options include:  \n- `start`  \n  Starts (or restarts) the recurring invoice. **note** if the recurring invoice has been stopped for a long time, it will attempt to catch back up firing a new Invoice every hour per interval that has been missed.  \n  If you do not wish to have the recurring invoice catch up, you should set the next_send_date to the correct date you wish the recurring invoice to commence from.\n- `stop`  \n  Stops the recurring invoice. \n- `send_now`  \n  Force sends the recurring invoice - this option is only available when the recurring invoice is in a draft state.  \n- `restore`  \n  Restores the recurring invoice from an archived or deleted state.\n- `archive`  \n  Archives the recurring invoice. The recurring invoice will not fire in this state.\n- `delete`  \n  Deletes a recurring invoice.  \n',
        ),
        'ids?': type(
          type('string').describe(
            "Array of hashed IDs to be bulk 'actioned - ['D2J234DFA','D2J234DFA','D2J234DFA']",
          ),
        ).array(),
      }),
    )
    .output(type({ 'data?': type(RecurringInvoiceSchema).array() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1RecurringInvoicesIdUpload: t.procedure
    .input(type({ 'include?': 'string', id: 'string' }))
    .output(type({ 'data?': RecurringInvoiceSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Tasks: t.procedure
    .input(
      type({
        'include?': 'string',
        'index?': 'string',
        'per_page?': 'number.integer',
        'page?': 'number.integer',
        'sort?': 'string[]',
      }),
    )
    .output(type({ 'data?': type(TaskSchema).array(), 'meta?': MetaSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Tasks: t.procedure
    .input(
      type({
        'include?': 'string',
        description: type('string').describe('Task description'),
        'client_id?': type('string').describe('The hashed ID of the client'),
        'project_id?': type('string').describe('The hashed ID of the project'),
        'time_log?': type('string').describe('Time logged for the task'),
        'status_id?': type('number.integer').describe('Status ID of the task'),
        'custom_value1?': type('string').describe('Custom field value 1'),
        'custom_value2?': type('string').describe('Custom field value 2'),
        'custom_value3?': type('string').describe('Custom field value 3'),
        'custom_value4?': type('string').describe('Custom field value 4'),
        'is_deleted?': type('boolean').describe('Whether the task is deleted'),
        'archived_at?': type('number.integer').describe('Timestamp when task was archived'),
        'due_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ).describe('Due date for the task'),
        'estimated_duration?': type('number.integer').describe(
          'Estimated duration for the task in seconds',
        ),
        'priority?': type('number.integer').describe('Priority level of the task'),
        'tags?': type('string[]').describe(
          'Full sync array of hashed tag IDs. Omit to leave existing tags unchanged; send [] to detach all tags.',
        ),
      }),
    )
    .output(type({ 'data?': TaskSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1TasksId: t.procedure
    .input(type({ 'include?': 'string', id: 'string' }))
    .output(type({ 'data?': TaskSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1TasksId: t.procedure
    .input(
      type({
        'include?': 'string',
        id: 'string',
        description: type('string').describe('Task description'),
        'client_id?': type('string').describe('The hashed ID of the client'),
        'project_id?': type('string').describe('The hashed ID of the project'),
        'time_log?': type('string').describe('Time logged for the task'),
        'status_id?': type('number.integer').describe('Status ID of the task'),
        'custom_value1?': type('string').describe('Custom field value 1'),
        'custom_value2?': type('string').describe('Custom field value 2'),
        'custom_value3?': type('string').describe('Custom field value 3'),
        'custom_value4?': type('string').describe('Custom field value 4'),
        'is_deleted?': type('boolean').describe('Whether the task is deleted'),
        'archived_at?': type('number.integer').describe('Timestamp when task was archived'),
        'due_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ).describe('Due date for the task'),
        'estimated_duration?': type('number.integer').describe(
          'Estimated duration for the task in seconds',
        ),
        'priority?': type('number.integer').describe('Priority level of the task'),
        'tags?': type('string[]').describe(
          'Full sync array of hashed tag IDs. Omit to leave existing tags unchanged; send [] to detach all tags.',
        ),
      }),
    )
    .output(type({ 'data?': TaskSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1TasksId: t.procedure
    .input(type({ 'include?': 'string', id: 'string' }))
    .output(type({ 'data?': TaskSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1TasksIdEdit: t.procedure
    .input(type({ 'include?': 'string', id: 'string' }))
    .output(type({ 'data?': TaskSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1TasksCreate: t.procedure
    .input(type({ 'include?': 'string' }))
    .output(type({ 'data?': TaskSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1TasksBulk: t.procedure
    .input(
      type({
        'index?': 'string',
        'action?': type('string').describe('The action to perform ie. archive / restore / delete'),
        'ids?': type(type('string').describe('string array of client hashed ids')).array(),
      }),
    )
    .output(type({ 'data?': type(TaskSchema).array() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1TasksIdUpload: t.procedure
    .input(type({ 'include?': 'string', id: 'string' }))
    .output(type({ 'data?': TaskSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1TasksSort: t.procedure
    .input(
      type({
        'include?': 'string',
        'status_ids?': type('string[]').describe(
          'Hashed task status ids in their new order; each status gets its position as status_order',
        ),
        task_ids: type({ '[string]': 'string[]' }).describe(
          'Map of hashed task status id to the hashed task ids in that column, in their new order. Each task is moved to that status and gets its position as status_order',
        ),
      }),
    )
    .output(type({ 'message?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1DesignsSetDefault: t.procedure
    .input(DesignDefaultRequestSchema)
    .output(type({ 'message?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Quotes: t.procedure
    .input(
      type({
        'include?': 'string',
        'index?': 'string',
        'per_page?': 'number.integer',
        'page?': 'number.integer',
        'sort?': 'string[]',
        'status?': 'string',
        'client_id?': 'string',
        'created_at?': 'number.integer',
        'updated_at?': 'number.integer',
        'is_deleted?': 'boolean',
        'filter_deleted_clients?': 'string',
        'vendor_id?': 'string',
        'filter?': 'string',
        'client_status?': 'string',
        'number?': 'string',
      }),
    )
    .output(type({ 'data?': type(QuoteSchema).array(), 'meta?': MetaSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Quotes: t.procedure
    .input(
      type({
        'include?': 'string',
        client_id: type('string').describe('The hashed ID of the client'),
        'date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ).describe('Quote date'),
        'due_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ).describe('Due date for the quote'),
        'private_notes?': type('string').describe('Private notes for the quote'),
        'public_notes?': type('string').describe('Public notes for the quote'),
        'custom_value1?': type('string').describe('Custom field value 1'),
        'custom_value2?': type('string').describe('Custom field value 2'),
        'custom_value3?': type('string').describe('Custom field value 3'),
        'custom_value4?': type('string').describe('Custom field value 4'),
        'line_items?': type(InvoiceItemSchema)
          .array()
          .describe('An array of objects which define the line items of the quote'),
        'tags?': type('string[]').describe(
          'Full sync array of hashed tag IDs. Omit to leave existing tags unchanged; send [] to detach all tags.',
        ),
      }),
    )
    .output(type({ 'data?': QuoteSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1QuotesId: t.procedure
    .input(type({ 'include?': 'string', id: 'string' }))
    .output(type({ 'data?': QuoteSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1QuotesId: t.procedure
    .input(
      type({
        'include?': 'string',
        id: 'string',
        client_id: type('string').describe('The hashed ID of the client'),
        'date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ).describe('Quote date'),
        'due_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ).describe('Due date for the quote'),
        'private_notes?': type('string').describe('Private notes for the quote'),
        'public_notes?': type('string').describe('Public notes for the quote'),
        'custom_value1?': type('string').describe('Custom field value 1'),
        'custom_value2?': type('string').describe('Custom field value 2'),
        'custom_value3?': type('string').describe('Custom field value 3'),
        'custom_value4?': type('string').describe('Custom field value 4'),
        'line_items?': type(InvoiceItemSchema)
          .array()
          .describe('An array of objects which define the line items of the quote'),
        'tags?': type('string[]').describe(
          'Full sync array of hashed tag IDs. Omit to leave existing tags unchanged; send [] to detach all tags.',
        ),
      }),
    )
    .output(type({ 'data?': QuoteSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1QuotesId: t.procedure
    .input(type({ 'include?': 'string', id: 'string' }))
    .output(type({ 'data?': QuoteSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1QuotesIdEdit: t.procedure
    .input(type({ 'include?': 'string', id: 'string' }))
    .output(type({ 'data?': QuoteSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1QuotesCreate: t.procedure
    .input(type({ 'include?': 'string' }))
    .output(type({ 'data?': QuoteSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1QuotesBulk: t.procedure
    .input(
      type({
        'index?': 'string',
        'action?': type('string').describe(
          'The action to be performed, options include:  \n- `approve`  \n  Bulk approve an array of quotes  \n- `convert`  \n  Bulk convert an array of quotes to invoices  \n- `send_email`  \n  Bulk send an array of quotes as emails  \n- `mark_sent`  \n  Bulk mark an array of quotes as sent  \n- `restore`  \n  Restores an array of quotes  \n- `delete`  \n  Deletes an array of invoices  \n- `archive`  \n  Archives an array of invoices  \n',
        ),
        'ids?': type(
          type('string').describe(
            "Array of hashed IDs to be bulk 'actioned - ['D2J234DFA','D2J234DFA','D2J234DFA']",
          ),
        ).array(),
      }),
    )
    .output(type({ 'data?': type(QuoteSchema).array() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1QuotesIdAction: t.procedure
    .input(type({ 'include?': 'string', id: 'string', action: 'string' }))
    .output(type({ 'data?': QuoteSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1QuoteInvitationKeyDownload: t.procedure
    .input(type({ 'include?': 'string', invitation_key: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1QuotesIdUpload: t.procedure
    .input(type({ 'include?': 'string', id: 'string' }))
    .output(type({ 'data?': QuoteSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Invoices: t.procedure
    .input(
      type({
        'include?': 'string',
        'index?': 'string',
        'per_page?': 'number.integer',
        'page?': 'number.integer',
        'sort?': 'string[]',
        'status?': 'string',
        'client_id?': 'string',
        'created_at?': 'number.integer',
        'updated_at?': 'number.integer',
        'is_deleted?': 'boolean',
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
        'status_id?': 'number.integer',
      }),
    )
    .output(type({ 'data?': type(InvoiceSchema).array(), 'meta?': MetaSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Invoices: t.procedure
    .input(
      type({
        'include?': 'string',
        'user_id?': type('string').describe('The user hashed id'),
        'assigned_user_id?': type('string').describe('The assigned user hashed id'),
        client_id: type('string').describe('The client hashed id'),
        'location_id?': type('string').describe(
          'The location id of the client this request related to',
        ),
        'number?': type('string').describe(
          'The invoice number - is a unique alpha numeric number per invoice per company',
        ),
        'po_number?': type('string').describe('The purchase order associated with this invoice'),
        'terms?': type('string').describe('The invoice terms'),
        'public_notes?': type('string').describe('The public notes of the invoice'),
        'private_notes?': type('string').describe('The private notes of the invoice'),
        'footer?': type('string').describe('The invoice footer notes'),
        'custom_value1?': type('string').describe('A custom field value'),
        'custom_value2?': type('string').describe('A custom field value'),
        'custom_value3?': type('string').describe('A custom field value'),
        'custom_value4?': type('string').describe('A custom field value'),
        'tax_name1?': type('string').describe('The tax name'),
        'tax_name2?': type('string').describe('The tax name'),
        'tax_rate1?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38)
          .describe('The tax rate'),
        'tax_rate2?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38)
          .describe('The tax rate'),
        'tax_name3?': type('string').describe('The tax name'),
        'tax_rate3?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38)
          .describe('The tax rate'),
        'line_items?': type(InvoiceItemSchema)
          .array()
          .describe('An array of objects which define the line items of the invoice'),
        'invitations?': type(InvoiceInvitationRequestSchema)
          .array()
          .describe('An array of objects which define the invitations of the invoice'),
        'discount?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38)
          .describe('The invoice discount, can be an amount or a percentage'),
        'partial?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38)
          .describe('The deposit/partial amount'),
        'is_amount_discount?': type('boolean').describe(
          'Flag determining if the discount is an amount or a percentage',
        ),
        'uses_inclusive_taxes?': type('boolean').describe(
          'Defines the type of taxes used as either inclusive or exclusive',
        ),
        'date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ).describe('The Invoice Date'),
        'partial_due_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ).describe('The due date for the deposit/partial amount'),
        'due_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ).describe('The due date of the invoice'),
        'custom_surcharge1?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38)
          .describe('First Custom Surcharge'),
        'custom_surcharge2?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38)
          .describe('Second Custom Surcharge'),
        'custom_surcharge3?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38)
          .describe('Third Custom Surcharge'),
        'custom_surcharge4?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38)
          .describe('Fourth Custom Surcharge'),
        'custom_surcharge_tax1?': type('boolean').describe(
          'Toggles charging taxes on custom surcharge amounts',
        ),
        'custom_surcharge_tax2?': type('boolean').describe(
          'Toggles charging taxes on custom surcharge amounts',
        ),
        'custom_surcharge_tax3?': type('boolean').describe(
          'Toggles charging taxes on custom surcharge amounts',
        ),
        'custom_surcharge_tax4?': type('boolean').describe(
          'Toggles charging taxes on custom surcharge amounts',
        ),
        'project_id?': type('string').describe('The project associated with this invoice'),
        'tags?': type('string[]').describe(
          'Full sync array of hashed tag IDs. Omit to leave existing tags unchanged; send [] to detach all tags.',
        ),
      }),
    )
    .output(type({ 'data?': InvoiceSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1InvoicesId: t.procedure
    .input(type({ 'include?': 'string', id: 'string' }))
    .output(type({ 'data?': InvoiceSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1InvoicesId: t.procedure
    .input(
      type({
        'include?': 'string',
        id: 'string',
        'user_id?': type('string').describe('The user hashed id'),
        'assigned_user_id?': type('string').describe('The assigned user hashed id'),
        client_id: type('string').describe('The client hashed id'),
        'location_id?': type('string').describe(
          'The location id of the client this request related to',
        ),
        'number?': type('string').describe(
          'The invoice number - is a unique alpha numeric number per invoice per company',
        ),
        'po_number?': type('string').describe('The purchase order associated with this invoice'),
        'terms?': type('string').describe('The invoice terms'),
        'public_notes?': type('string').describe('The public notes of the invoice'),
        'private_notes?': type('string').describe('The private notes of the invoice'),
        'footer?': type('string').describe('The invoice footer notes'),
        'custom_value1?': type('string').describe('A custom field value'),
        'custom_value2?': type('string').describe('A custom field value'),
        'custom_value3?': type('string').describe('A custom field value'),
        'custom_value4?': type('string').describe('A custom field value'),
        'tax_name1?': type('string').describe('The tax name'),
        'tax_name2?': type('string').describe('The tax name'),
        'tax_rate1?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38)
          .describe('The tax rate'),
        'tax_rate2?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38)
          .describe('The tax rate'),
        'tax_name3?': type('string').describe('The tax name'),
        'tax_rate3?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38)
          .describe('The tax rate'),
        'line_items?': type(InvoiceItemSchema)
          .array()
          .describe('An array of objects which define the line items of the invoice'),
        'invitations?': type(InvoiceInvitationRequestSchema)
          .array()
          .describe('An array of objects which define the invitations of the invoice'),
        'discount?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38)
          .describe('The invoice discount, can be an amount or a percentage'),
        'partial?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38)
          .describe('The deposit/partial amount'),
        'is_amount_discount?': type('boolean').describe(
          'Flag determining if the discount is an amount or a percentage',
        ),
        'uses_inclusive_taxes?': type('boolean').describe(
          'Defines the type of taxes used as either inclusive or exclusive',
        ),
        'date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ).describe('The Invoice Date'),
        'partial_due_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ).describe('The due date for the deposit/partial amount'),
        'due_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ).describe('The due date of the invoice'),
        'custom_surcharge1?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38)
          .describe('First Custom Surcharge'),
        'custom_surcharge2?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38)
          .describe('Second Custom Surcharge'),
        'custom_surcharge3?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38)
          .describe('Third Custom Surcharge'),
        'custom_surcharge4?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38)
          .describe('Fourth Custom Surcharge'),
        'custom_surcharge_tax1?': type('boolean').describe(
          'Toggles charging taxes on custom surcharge amounts',
        ),
        'custom_surcharge_tax2?': type('boolean').describe(
          'Toggles charging taxes on custom surcharge amounts',
        ),
        'custom_surcharge_tax3?': type('boolean').describe(
          'Toggles charging taxes on custom surcharge amounts',
        ),
        'custom_surcharge_tax4?': type('boolean').describe(
          'Toggles charging taxes on custom surcharge amounts',
        ),
        'project_id?': type('string').describe('The project associated with this invoice'),
        'tags?': type('string[]').describe(
          'Full sync array of hashed tag IDs. Omit to leave existing tags unchanged; send [] to detach all tags.',
        ),
      }),
    )
    .output(type({ 'data?': InvoiceSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1InvoicesId: t.procedure
    .input(type({ 'include?': 'string', id: 'string' }))
    .output(type({ 'data?': InvoiceSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1InvoicesIdEdit: t.procedure
    .input(type({ 'include?': 'string', id: 'string' }))
    .output(type({ 'data?': InvoiceSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1InvoicesCreate: t.procedure.output(type({ 'data?': InvoiceSchema })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV1InvoicesBulk: t.procedure
    .input(
      type({
        'index?': 'string',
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
    )
    .output(type({ 'data?': type(InvoiceSchema).array() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1InvoicesIdAction: t.procedure
    .input(type({ 'include?': 'string', id: 'string', action: 'string' }))
    .output(type({ 'data?': InvoiceSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1InvoiceInvitationKeyDownload: t.procedure
    .input(type({ 'include?': 'string', invitation_key: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1InvoicesIdDownload: t.procedure.input(type({ id: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1InvoicesIdDeliveryNote: t.procedure
    .input(type({ 'include?': 'string', id: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1InvoicesIdUpload: t.procedure
    .input(type({ 'include?': 'string', id: 'string' }))
    .output(type({ 'data?': InvoiceSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1InvoicesInvoicePaymentSchedule: t.procedure
    .input(
      type({
        invoice: 'string',
        next_run: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'frequency_id?': type('number.integer').describe(
          'Required with remaining_cycles. Uses the existing recurring frequency identifiers.',
        ),
        'remaining_cycles?': type('number.integer').describe('Required with frequency_id.'),
        'parameters?': type({
          'auto_bill?': 'boolean',
          'schedule?': type(
            type({
              id: 'number.integer',
              date: type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
              amount: 'number',
              is_amount: 'boolean',
            }),
          ).array(),
        }),
        'schedule?': type(
          type({
            date: type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
            amount: 'number',
            is_amount: 'boolean',
          }),
        )
          .array()
          .describe(
            'Alternative schedule input. Amounts must total the invoice amount, or percentages must total 100.',
          ),
      }),
    )
    .output(type({ 'data?': InvoiceSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1InvoicesInvoicePaymentSchedule: t.procedure
    .input(type({ invoice: 'string' }))
    .output(type({ 'data?': InvoiceSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1InvoicesUpdateReminders: t.procedure
    .output(type({ 'message?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Projects: t.procedure
    .input(
      type({
        'include?': 'string',
        'index?': 'string',
        'per_page?': 'number.integer',
        'page?': 'number.integer',
        'sort?': 'string[]',
      }),
    )
    .output(type({ 'data?': type(ProjectSchema).array(), 'meta?': MetaSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Projects: t.procedure
    .input(
      type({
        'include?': 'string',
        name: type('string').describe('Project name'),
        client_id: type('string').describe('The hashed ID of the client'),
        'description?': type('string').describe('Project description'),
        'budgeted_hours?': type('number').describe('Budgeted hours for the project'),
        'task_rate?': type('number').describe('Hourly rate for tasks in this project'),
        'due_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ).describe('Due date for the project'),
        'custom_value1?': type('string').describe('Custom field value 1'),
        'custom_value2?': type('string').describe('Custom field value 2'),
        'custom_value3?': type('string').describe('Custom field value 3'),
        'custom_value4?': type('string').describe('Custom field value 4'),
        'is_deleted?': type('boolean').describe('Whether the project is deleted'),
        'archived_at?': type('number.integer').describe('Timestamp when project was archived'),
        'color?': type('string').describe('Project color for UI display'),
        'tags?': type('string[]').describe(
          'Full sync array of hashed tag IDs. Omit to leave existing tags unchanged; send [] to detach all tags.',
        ),
      }),
    )
    .output(type({ 'data?': ProjectSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ProjectsId: t.procedure
    .input(type({ 'include?': 'string', id: 'string' }))
    .output(type({ 'data?': ProjectSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1ProjectsId: t.procedure
    .input(
      type({
        'include?': 'string',
        id: 'string',
        name: type('string').describe('Project name'),
        client_id: type('string').describe('The hashed ID of the client'),
        'description?': type('string').describe('Project description'),
        'budgeted_hours?': type('number').describe('Budgeted hours for the project'),
        'task_rate?': type('number').describe('Hourly rate for tasks in this project'),
        'due_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ).describe('Due date for the project'),
        'custom_value1?': type('string').describe('Custom field value 1'),
        'custom_value2?': type('string').describe('Custom field value 2'),
        'custom_value3?': type('string').describe('Custom field value 3'),
        'custom_value4?': type('string').describe('Custom field value 4'),
        'is_deleted?': type('boolean').describe('Whether the project is deleted'),
        'archived_at?': type('number.integer').describe('Timestamp when project was archived'),
        'color?': type('string').describe('Project color for UI display'),
        'tags?': type('string[]').describe(
          'Full sync array of hashed tag IDs. Omit to leave existing tags unchanged; send [] to detach all tags.',
        ),
      }),
    )
    .output(type({ 'data?': ProjectSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1ProjectsId: t.procedure
    .input(type({ 'include?': 'string', id: 'string' }))
    .output(type({ 'data?': ProjectSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ProjectsIdEdit: t.procedure
    .input(type({ 'include?': 'string', id: 'string' }))
    .output(type({ 'data?': ProjectSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ProjectsCreate: t.procedure
    .input(type({ 'include?': 'string' }))
    .output(type({ 'data?': ProjectSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ProjectsBulk: t.procedure
    .input(
      type({
        'index?': 'string',
        'action?': type('string').describe('The action to perform ie. archive / restore / delete'),
        'ids?': type(type('string').describe('string array of client hashed ids')).array(),
      }),
    )
    .output(type({ 'data?': type(ProjectSchema).array() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ProjectsIdUpload: t.procedure
    .input(type({ 'include?': 'string', id: 'string' }))
    .output(type({ 'data?': ProjectSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Vendors: t.procedure
    .input(
      type({
        'include?': 'string',
        'index?': 'string',
        'per_page?': 'number.integer',
        'page?': 'number.integer',
        'sort?': 'string[]',
      }),
    )
    .output(type({ 'data?': type(VendorSchema).array(), 'meta?': MetaSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Vendors: t.procedure
    .input(
      type({
        'include?': 'string',
        name: type('string').describe('Vendor name'),
        'address1?': type('string').describe('Primary address line'),
        'address2?': type('string').describe('Secondary address line'),
        'city?': type('string').describe('City'),
        'state?': type('string').describe('State or province'),
        'postal_code?': type('string').describe('Postal code'),
        'country_id?': type('string').describe('Country ID'),
        'phone?': type('string').describe('Phone number'),
        'email?': type('string.email').describe('Email address'),
        'website?': type('string.url').describe('Website URL'),
        'custom_value1?': type('string').describe('Custom field value 1'),
        'custom_value2?': type('string').describe('Custom field value 2'),
        'custom_value3?': type('string').describe('Custom field value 3'),
        'custom_value4?': type('string').describe('Custom field value 4'),
        'is_deleted?': type('boolean').describe('Whether the vendor is deleted'),
        'archived_at?': type('number.integer').describe('Timestamp when vendor was archived'),
        'contacts?': type(
          type({
            'first_name?': 'string',
            'last_name?': 'string',
            'email?': 'string.email',
            'phone?': 'string',
            'send_email?': 'boolean',
          }),
        )
          .array()
          .describe('Array of vendor contacts'),
        'tags?': type('string[]').describe(
          'Full sync array of hashed tag IDs. Omit to leave existing tags unchanged; send [] to detach all tags.',
        ),
      }),
    )
    .output(type({ 'data?': VendorSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1VendorsId: t.procedure
    .input(type({ 'include?': 'string', id: 'string' }))
    .output(type({ 'data?': VendorSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1VendorsId: t.procedure
    .input(
      type({
        'include?': 'string',
        id: 'string',
        name: type('string').describe('Vendor name'),
        'address1?': type('string').describe('Primary address line'),
        'address2?': type('string').describe('Secondary address line'),
        'city?': type('string').describe('City'),
        'state?': type('string').describe('State or province'),
        'postal_code?': type('string').describe('Postal code'),
        'country_id?': type('string').describe('Country ID'),
        'phone?': type('string').describe('Phone number'),
        'email?': type('string.email').describe('Email address'),
        'website?': type('string.url').describe('Website URL'),
        'custom_value1?': type('string').describe('Custom field value 1'),
        'custom_value2?': type('string').describe('Custom field value 2'),
        'custom_value3?': type('string').describe('Custom field value 3'),
        'custom_value4?': type('string').describe('Custom field value 4'),
        'is_deleted?': type('boolean').describe('Whether the vendor is deleted'),
        'archived_at?': type('number.integer').describe('Timestamp when vendor was archived'),
        'contacts?': type(
          type({
            'first_name?': 'string',
            'last_name?': 'string',
            'email?': 'string.email',
            'phone?': 'string',
            'send_email?': 'boolean',
          }),
        )
          .array()
          .describe('Array of vendor contacts'),
        'tags?': type('string[]').describe(
          'Full sync array of hashed tag IDs. Omit to leave existing tags unchanged; send [] to detach all tags.',
        ),
      }),
    )
    .output(type({ 'data?': VendorSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1VendorsId: t.procedure
    .input(type({ 'include?': 'string', id: 'string' }))
    .output(type({ 'data?': VendorSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1VendorsIdEdit: t.procedure
    .input(type({ 'include?': 'string', id: 'string' }))
    .output(type({ 'data?': VendorSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1VendorsCreate: t.procedure
    .input(type({ 'include?': 'string' }))
    .output(type({ 'data?': VendorSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1VendorsBulk: t.procedure
    .input(
      type({
        'index?': 'string',
        'action?': type('string').describe('The action to perform ie. archive / restore / delete'),
        'ids?': type(type('string').describe('string array of client hashed ids')).array(),
      }),
    )
    .output(type({ 'data?': type(VendorSchema).array() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1VendorsIdUpload: t.procedure
    .input(type({ 'include?': 'string', id: 'string' }))
    .output(type({ 'data?': VendorSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Payments: t.procedure
    .input(
      type({
        'include?': 'string',
        'index?': 'string',
        'per_page?': 'number.integer',
        'page?': 'number.integer',
        'sort?': 'string[]',
        'status?': 'string',
        'client_id?': 'string',
        'created_at?': 'number.integer',
        'updated_at?': 'number.integer',
        'is_deleted?': 'boolean',
        'filter_deleted_clients?': 'string',
        'vendor_id?': 'string',
        'filter?': 'string',
        'number?': 'string',
      }),
    )
    .output(type({ 'data?': type(PaymentSchema).array(), 'meta?': MetaSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Payments: t.procedure
    .input(
      type({
        'include?': 'string',
        'email_receipt?': 'boolean',
        'category_id?': type('string').describe('The unique identifier of the payment category'),
        'idempotency_key?': type('string').describe(
          'Unique key to ensure idempotent payment processing',
        ),
        'client_id?': type('string').describe('The client hashed id'),
        'client_contact_id?': type('string').describe('The client contact hashed id'),
        'user_id?': type('string').describe('The user hashed id'),
        'type_id?': PaymentTypeSchema,
        'date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ).describe('The Payment date'),
        'transaction_reference?': type('string').describe(
          'The transaction reference as defined by the payment gateway',
        ),
        'assigned_user_id?': type('string').describe('The assigned user hashed id'),
        'private_notes?': type('string').describe('The private notes of the payment'),
        'amount?': type('number').describe('The amount of this payment'),
        'invoices?': type(InvoicePaymentableSchema).array().describe(''),
        'credits?': type(CreditPaymentableSchema).array().describe(''),
        'number?': type('string').describe(
          'The payment number - is a unique alpha numeric number per payment per company',
        ),
        'tags?': type('string[]').describe(
          'Full sync array of hashed tag IDs. Omit to leave existing tags unchanged; send [] to detach all tags.',
        ),
      }),
    )
    .output(type({ 'data?': PaymentSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1PaymentsId: t.procedure
    .input(type({ 'include?': 'string', id: 'string' }))
    .output(type({ 'data?': PaymentSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1PaymentsId: t.procedure
    .input(
      type({
        'include?': 'string',
        id: 'string',
        'category_id?': type('string').describe('The unique identifier of the payment category'),
        'idempotency_key?': type('string').describe(
          'Unique key to ensure idempotent payment processing',
        ),
        'client_id?': type('string').describe('The client hashed id'),
        'client_contact_id?': type('string').describe('The client contact hashed id'),
        'user_id?': type('string').describe('The user hashed id'),
        'type_id?': PaymentTypeSchema,
        'date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ).describe('The Payment date'),
        'transaction_reference?': type('string').describe(
          'The transaction reference as defined by the payment gateway',
        ),
        'assigned_user_id?': type('string').describe('The assigned user hashed id'),
        'private_notes?': type('string').describe('The private notes of the payment'),
        'amount?': type('number').describe('The amount of this payment'),
        'invoices?': type(InvoicePaymentableSchema).array().describe(''),
        'credits?': type(CreditPaymentableSchema).array().describe(''),
        'number?': type('string').describe(
          'The payment number - is a unique alpha numeric number per payment per company',
        ),
        'tags?': type('string[]').describe(
          'Full sync array of hashed tag IDs. Omit to leave existing tags unchanged; send [] to detach all tags.',
        ),
      }),
    )
    .output(type({ 'data?': PaymentSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1PaymentsId: t.procedure
    .input(type({ 'include?': 'string', id: 'string' }))
    .output(type({ 'data?': PaymentSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1PaymentsIdEdit: t.procedure
    .input(type({ 'include?': 'string', id: 'string' }))
    .output(type({ 'data?': PaymentSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1PaymentsCreate: t.procedure
    .input(type({ 'include?': 'string' }))
    .output(type({ 'data?': PaymentSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1PaymentsRefund: t.procedure
    .input(
      type({
        'include?': 'string',
        'id?': type('string').describe('The payment hashed id'),
        'client_id?': type('string').describe('The client hashed id'),
        'invitation_id?': type('string').describe('The invitation hashed id'),
        'client_contact_id?': type('string').describe('The client contact hashed id'),
        'user_id?': type('string').describe('The user hashed id'),
        'type_id?': type('string').describe(
          'The payment type id (see PaymentType for the values), an empty string when not set',
        ),
        'date?': type('string').describe('The Payment date'),
        'transaction_reference?': type('string').describe(
          'The transaction reference as defined by the payment gateway',
        ),
        'assigned_user_id?': type('string').describe('The assigned user hashed id'),
        'private_notes?': type('string').describe('The private notes of the payment'),
        'is_manual?': type('boolean').describe(
          'Flags whether the payment was made manually or processed via a gateway',
        ),
        'is_deleted?': type('boolean').describe('Defines if the payment has been deleted'),
        'amount?': type('number').describe('The amount of this payment'),
        'refunded?': type('number').describe('The refunded amount of this payment'),
        'updated_at?': type('number.integer').describe('Timestamp'),
        'archived_at?': type('number.integer').describe('Timestamp'),
        'company_gateway_id?': type('string').describe('The company gateway id'),
        'paymentables?': type(PaymentableSchema)
          .array()
          .describe('The invoices and credits this payment is applied to'),
        'invoices?': type(InvoicePaymentableSchema).array().describe(''),
        'credits?': type(CreditPaymentableSchema).array().describe(''),
        'number?': type('string').describe(
          'The payment number - is a unique alpha numeric number per payment per company',
        ),
        'custom_value1?': type('string').describe(
          'Custom field for storing additional information',
        ),
        'custom_value2?': type('string').describe(
          'Custom field for storing additional information',
        ),
        'custom_value3?': type('string').describe(
          'Custom field for storing additional information',
        ),
        'custom_value4?': type('string').describe(
          'Custom field for storing additional information',
        ),
        'exchange_currency_id?': type('string').describe(
          'The unique identifier of the exchange currency',
        ),
        'exchange_rate?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38)
          .describe('The exchange rate used for currency conversion'),
        'tags?': type(TagAssignmentSchema).array().describe('Tags assigned to this entity'),
        'applied?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38)
          .describe('The amount of this payment already applied to invoices or credits'),
        'transaction_id?': type('string').describe('The hashed id of the related bank transaction'),
        'created_at?': type('number.integer').describe(
          'When the payment was created, as a Unix timestamp in seconds',
        ),
        'gateway_type_id?': type('string').describe('The payment gateway type id'),
        'status_id?': type('string').describe('The payment status id'),
        'project_id?': type('string').describe('The project associated with this payment'),
        'vendor_id?': type('string').describe('The vendor associated with this payment'),
        'currency_id?': type('string').describe('The currency id of the payment'),
        'documents?': type(DocumentSchema)
          .array()
          .describe('The documents attached to the payment'),
      }),
    )
    .output(type({ 'data?': PaymentSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1PaymentsBulk: t.procedure
    .input(
      type({
        'index?': 'string',
        'action?': type('string').describe('The action to perform ie. archive / restore / delete'),
        'ids?': type(type('string').describe('string array of client hashed ids')).array(),
      }),
    )
    .output(type({ 'data?': type(PaymentSchema).array() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1PaymentsIdUpload: t.procedure
    .input(type({ 'include?': 'string', id: 'string' }))
    .output(type({ 'data?': PaymentSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1EmailsClientHistoryClient: t.procedure
    .input(type({ client: 'string' }))
    .output(type(type({})).array())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1EmailsEntityHistory: t.procedure
    .input(EntityEmailHistoryRequestSchema)
    .output(type(type({})).array())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Clients: t.procedure
    .input(
      type({
        'include?': 'string',
        'index?': 'string',
        'per_page?': 'number.integer',
        'page?': 'number.integer',
        'sort?': 'string[]',
        'status?': 'string',
        'created_at?': 'number.integer',
        'updated_at?': 'number.integer',
        'is_deleted?': 'boolean',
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
    )
    .output(type({ 'data?': type(ClientSchema).array(), 'meta?': MetaSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Clients: t.procedure
    .input(
      type({
        'index?': 'string',
        'include?': 'string',
        'id?': type('string').describe('The unique identifier of the client'),
        'contacts?': type(ClientContactRequestSchema)
          .array()
          .describe('A list of contacts associated with the client'),
        'name?': type('string').describe('The name of the client company or organization'),
        'website?': type('string').describe(
          'The website URL of the client company or organization',
        ),
        'private_notes?': type('string').describe(
          'Notes that are only visible to the user who created the client',
        ),
        'industry_id?': type('number').describe(
          'The unique identifier of the industry the client operates in',
        ),
        'size_id?': type('number').describe(
          'The unique identifier for the size category of the client company or organization',
        ),
        'address1?': type('string').describe("First line of the client's address"),
        'address2?': type('string').describe("Second line of the client's address, if needed"),
        'city?': type('string').describe('The city the client is located in'),
        'state?': type('string').describe(
          'The state, province, or locality the client is located in',
        ),
        'postal_code?': type('string').describe('The postal code or ZIP code of the client'),
        'phone?': type('string').describe("The client's phone number"),
        'country_id?': CountryTypeSchema.describe(
          "The unique identifier of the client's country expressed by the countries ISO number.\n\nOptionally, instead of the country_id you can pass either the iso_3166_2 or iso_3166_3 country code into the country_code property.\n",
        ),
        'custom_value1?': type('string').describe(
          'A custom field for storing additional information',
        ),
        'custom_value2?': type('string').describe(
          'A custom field for storing additional information',
        ),
        'custom_value3?': type('string').describe(
          'A custom field for storing additional information',
        ),
        'custom_value4?': type('string').describe(
          'A custom field for storing additional information',
        ),
        'vat_number?': type('string').describe(
          "The client's VAT (Value Added Tax) number, if applicable",
        ),
        'id_number?': type('string').describe(
          'A unique identification number for the client, such as a tax ID or business registration number',
        ),
        'number?': type('string').describe(
          'A system-assigned unique number for the client, typically used for invoicing purposes',
        ),
        'shipping_address1?': type('string').describe(
          "First line of the client's shipping address",
        ),
        'shipping_address2?': type('string').describe(
          "Second line of the client's shipping address, if needed",
        ),
        'shipping_city?': type('string').describe("The city of the client's shipping address"),
        'shipping_state?': type('string').describe(
          "The state, province, or locality of the client's shipping address",
        ),
        'shipping_postal_code?': type('string').describe(
          "The postal code or ZIP code of the client's shipping address",
        ),
        'shipping_country_id?': type('number.integer').describe(
          "The unique identifier of the client's shipping country expressed by the countries ISO number.\n\nOptionally, instead of the shipping_country_id you can pass either the iso_3166_2 or iso_3166_3 country code into the shipping_country_code property.\n",
        ),
        'is_deleted?': type('boolean').describe(
          'A boolean value indicating whether the client has been deleted or not',
        ),
        'group_settings_id?': type('string').describe('The group settings assigned to the client'),
        'routing_id?': type('string').describe(
          'The routing address id for e-invoicing for this client',
        ),
        'is_tax_exempt?': type('boolean').describe(
          'Flag which defines if the client is exempt from taxes',
        ),
        'has_valid_vat_number?': type('boolean').describe(
          'Flag which defines if the client has a valid VAT number',
        ),
        'classification?': type('string').describe('The classification of the client'),
        'settings?': ClientSettingsSchema,
        'tags?': type('string[]').describe(
          'Full sync array of hashed tag IDs. Omit to leave existing tags unchanged; send [] to detach all tags.',
        ),
      }),
    )
    .output(type({ 'data?': ClientSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ClientsId: t.procedure
    .input(type({ 'index?': 'string', 'include?': 'string', id: 'string' }))
    .output(type({ 'data?': ClientSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1ClientsId: t.procedure
    .input(
      type({
        'index?': 'string',
        'include?': 'string',
        id: 'string',
        'contacts?': type(ClientContactRequestSchema)
          .array()
          .describe('A list of contacts associated with the client'),
        'name?': type('string').describe('The name of the client company or organization'),
        'website?': type('string').describe(
          'The website URL of the client company or organization',
        ),
        'private_notes?': type('string').describe(
          'Notes that are only visible to the user who created the client',
        ),
        'industry_id?': type('number').describe(
          'The unique identifier of the industry the client operates in',
        ),
        'size_id?': type('number').describe(
          'The unique identifier for the size category of the client company or organization',
        ),
        'address1?': type('string').describe("First line of the client's address"),
        'address2?': type('string').describe("Second line of the client's address, if needed"),
        'city?': type('string').describe('The city the client is located in'),
        'state?': type('string').describe(
          'The state, province, or locality the client is located in',
        ),
        'postal_code?': type('string').describe('The postal code or ZIP code of the client'),
        'phone?': type('string').describe("The client's phone number"),
        'country_id?': CountryTypeSchema.describe(
          "The unique identifier of the client's country expressed by the countries ISO number.\n\nOptionally, instead of the country_id you can pass either the iso_3166_2 or iso_3166_3 country code into the country_code property.\n",
        ),
        'custom_value1?': type('string').describe(
          'A custom field for storing additional information',
        ),
        'custom_value2?': type('string').describe(
          'A custom field for storing additional information',
        ),
        'custom_value3?': type('string').describe(
          'A custom field for storing additional information',
        ),
        'custom_value4?': type('string').describe(
          'A custom field for storing additional information',
        ),
        'vat_number?': type('string').describe(
          "The client's VAT (Value Added Tax) number, if applicable",
        ),
        'id_number?': type('string').describe(
          'A unique identification number for the client, such as a tax ID or business registration number',
        ),
        'number?': type('string').describe(
          'A system-assigned unique number for the client, typically used for invoicing purposes',
        ),
        'shipping_address1?': type('string').describe(
          "First line of the client's shipping address",
        ),
        'shipping_address2?': type('string').describe(
          "Second line of the client's shipping address, if needed",
        ),
        'shipping_city?': type('string').describe("The city of the client's shipping address"),
        'shipping_state?': type('string').describe(
          "The state, province, or locality of the client's shipping address",
        ),
        'shipping_postal_code?': type('string').describe(
          "The postal code or ZIP code of the client's shipping address",
        ),
        'shipping_country_id?': type('number.integer').describe(
          "The unique identifier of the client's shipping country expressed by the countries ISO number.\n\nOptionally, instead of the shipping_country_id you can pass either the iso_3166_2 or iso_3166_3 country code into the shipping_country_code property.\n",
        ),
        'is_deleted?': type('boolean').describe(
          'A boolean value indicating whether the client has been deleted or not',
        ),
        'group_settings_id?': type('string').describe('The group settings assigned to the client'),
        'routing_id?': type('string').describe(
          'The routing address id for e-invoicing for this client',
        ),
        'is_tax_exempt?': type('boolean').describe(
          'Flag which defines if the client is exempt from taxes',
        ),
        'has_valid_vat_number?': type('boolean').describe(
          'Flag which defines if the client has a valid VAT number',
        ),
        'classification?': type('string').describe('The classification of the client'),
        'settings?': ClientSettingsSchema,
        'tags?': type('string[]').describe(
          'Full sync array of hashed tag IDs. Omit to leave existing tags unchanged; send [] to detach all tags.',
        ),
      }),
    )
    .output(type({ 'data?': ClientSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1ClientsId: t.procedure
    .input(type({ 'index?': 'string', 'include?': 'string', id: 'string' }))
    .output(type({ 'data?': ClientSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ClientsIdEdit: t.procedure
    .input(type({ 'index?': 'string', 'include?': 'string', id: 'string' }))
    .output(type({ 'data?': ClientSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ClientsCreate: t.procedure
    .input(type({ 'index?': 'string', 'include?': 'string' }))
    .output(type({ 'data?': ClientSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ClientsBulk: t.procedure
    .input(
      type({
        'index?': 'string',
        'include?': 'string',
        'action?': type('string').describe('The action to perform ie. archive / restore / delete'),
        'ids?': type(type('string').describe('string array of client hashed ids')).array(),
      }),
    )
    .output(type({ 'data?': type(ClientSchema).array() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ClientsIdUpload: t.procedure
    .input(type({ 'index?': 'string', 'include?': 'string', id: 'string' }))
    .output(type({ 'data?': ClientSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ClientsIdPurge: t.procedure
    .input(type({ id: 'string' }))
    .output(type({ 'message?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ClientsIdMergeableClientHashedIdMerge: t.procedure
    .input(
      type({
        'index?': 'string',
        'include?': 'string',
        id: 'string',
        mergeable_client_hashed_id: 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ClientStatement: t.procedure
    .input(
      type({
        'index?': 'string',
        'include?': 'string',
        'send_email?': 'boolean',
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ReactivateEmailBounceId: t.procedure
    .input(type({ 'index?': 'string', 'include?': 'string', bounce_id: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ClientsClientUpdateTaxData: t.procedure
    .input(type({ 'index?': 'string', 'include?': 'string', client: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ClientsClientDocuments: t.procedure
    .input(
      type({
        client: 'string',
        'per_page?': 'number.integer',
        'page?': 'number.integer',
        'filter?': 'string',
        'sort?': 'string',
      }),
    )
    .output(type({ 'data?': type(DocumentSchema).array(), 'meta?': MetaSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ClientsClientShowSettings: t.procedure
    .input(type({ client: 'string' }))
    .output(
      type({
        'group_settings?': type(type({})).array(),
        'client_settings?': type(type({})).array(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ClientsClientVatStatus: t.procedure
    .input(type({ client: 'string' }))
    .output(type({ 'message?': 'string | null' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1PurchaseOrders: t.procedure
    .input(
      type({
        'include?': 'string',
        'index?': 'string',
        'per_page?': 'number.integer',
        'page?': 'number.integer',
        'sort?': 'string[]',
      }),
    )
    .output(type({ 'data?': type(PurchaseOrderSchema).array(), 'meta?': MetaSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1PurchaseOrders: t.procedure
    .input(
      type({
        'include?': 'string',
        vendor_id: type('string').describe('The hashed ID of the vendor'),
        'date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ).describe('Purchase order date'),
        'due_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ).describe('Due date for the purchase order'),
        'private_notes?': type('string').describe('Private notes for the purchase order'),
        'public_notes?': type('string').describe('Public notes for the purchase order'),
        'custom_value1?': type('string').describe('Custom field value 1'),
        'custom_value2?': type('string').describe('Custom field value 2'),
        'custom_value3?': type('string').describe('Custom field value 3'),
        'custom_value4?': type('string').describe('Custom field value 4'),
        'line_items?': type(
          type({
            'quantity?': 'number',
            'cost?': 'number',
            'product_key?': 'string',
            'notes?': 'string',
            'discount?': 'number',
            'is_amount_discount?': 'boolean',
            'tax_name1?': 'string',
            'tax_rate1?': 'number',
            'tax_name2?': 'string',
            'tax_rate2?': 'number',
            'tax_name3?': 'string',
            'tax_rate3?': 'number',
            'sort_id?': 'string',
            'custom_value1?': 'string',
            'custom_value2?': 'string',
            'custom_value3?': 'string',
            'custom_value4?': 'string',
            'type_id?': 'string',
            'tax_id?': 'string',
          }),
        )
          .array()
          .describe('Array of line items for the purchase order'),
        'tags?': type('string[]').describe(
          'Full sync array of hashed tag IDs. Omit to leave existing tags unchanged; send [] to detach all tags.',
        ),
      }),
    )
    .output(type({ 'data?': PurchaseOrderSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1PurchaseOrdersId: t.procedure
    .input(type({ 'include?': 'string', id: 'string' }))
    .output(type({ 'data?': PurchaseOrderSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1PurchaseOrdersId: t.procedure
    .input(
      type({
        'include?': 'string',
        id: 'string',
        vendor_id: type('string').describe('The hashed ID of the vendor'),
        'date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ).describe('Purchase order date'),
        'due_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ).describe('Due date for the purchase order'),
        'private_notes?': type('string').describe('Private notes for the purchase order'),
        'public_notes?': type('string').describe('Public notes for the purchase order'),
        'custom_value1?': type('string').describe('Custom field value 1'),
        'custom_value2?': type('string').describe('Custom field value 2'),
        'custom_value3?': type('string').describe('Custom field value 3'),
        'custom_value4?': type('string').describe('Custom field value 4'),
        'line_items?': type(
          type({
            'quantity?': 'number',
            'cost?': 'number',
            'product_key?': 'string',
            'notes?': 'string',
            'discount?': 'number',
            'is_amount_discount?': 'boolean',
            'tax_name1?': 'string',
            'tax_rate1?': 'number',
            'tax_name2?': 'string',
            'tax_rate2?': 'number',
            'tax_name3?': 'string',
            'tax_rate3?': 'number',
            'sort_id?': 'string',
            'custom_value1?': 'string',
            'custom_value2?': 'string',
            'custom_value3?': 'string',
            'custom_value4?': 'string',
            'type_id?': 'string',
            'tax_id?': 'string',
          }),
        )
          .array()
          .describe('Array of line items for the purchase order'),
        'tags?': type('string[]').describe(
          'Full sync array of hashed tag IDs. Omit to leave existing tags unchanged; send [] to detach all tags.',
        ),
      }),
    )
    .output(type({ 'data?': PurchaseOrderSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1PurchaseOrdersId: t.procedure
    .input(type({ 'include?': 'string', id: 'string' }))
    .output(type({ 'data?': PurchaseOrderSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1PurchaseOrdersIdEdit: t.procedure
    .input(type({ 'include?': 'string', id: 'string' }))
    .output(type({ 'data?': PurchaseOrderSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1PurchaseOrdersCreate: t.procedure
    .input(type({ 'include?': 'string' }))
    .output(type({ 'data?': PurchaseOrderSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1PurchaseOrdersBulk: t.procedure
    .input(
      type({
        'index?': 'string',
        'action?': type('string').describe('The action to perform ie. archive / restore / delete'),
        'ids?': type(type('string').describe('string array of client hashed ids')).array(),
      }),
    )
    .output(type({ 'data?': type(PurchaseOrderSchema).array() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1PurchaseOrdersIdAction: t.procedure
    .input(type({ 'include?': 'string', id: 'string', action: 'string' }))
    .output(type({ 'data?': PurchaseOrderSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1PurchaseOrdersIdUpload: t.procedure
    .input(type({ 'include?': 'string', id: 'string' }))
    .output(type({ 'data?': PurchaseOrderSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1PurchaseOrderInvitationKeyDownload: t.procedure
    .input(type({ 'include?': 'string', invitation_key: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ChartsChartSummary: t.procedure
    .input(ChartDateRequestSchema)
    .output(
      type({ 'start_date?': 'string', 'end_date?': 'string' }).narrow((data) =>
        Object.entries(data).every(
          ([key, value]) => ['start_date', 'end_date'].includes(key) || type({}).allows(value),
        ),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ChartsEntityTotals: t.procedure
    .input(
      type({
        entity: type(
          "'clients' | 'invoices' | 'quotes' | 'credits' | 'payments' | 'recurring_invoices' | 'purchase_orders' | 'expenses' | 'recurring_expenses'",
        ).describe(
          'clients: balance. invoices: balance of sent and partial invoices. quotes: amount of sent and approved quotes that are not converted or expired. credits: balance of sent and partial credits. payments: unapplied amount, less refunds of it, of completed and partially refunded payments. recurring_invoices: amount of active recurring invoices. purchase_orders: balance of sent and accepted purchase orders. expenses: amount with exclusive taxes of expenses to be invoiced that are not invoiced. recurring_expenses: amount with exclusive taxes of active recurring expenses with cycles remaining.',
        ),
      }),
    )
    .output(
      type({
        'data?': type({ '[string]': type({ 'amount?': 'string', 'count?': 'number.integer' }) }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ChartsAnalyticsSummary: t.procedure
    .input(ChartDateRequestSchema)
    .output(
      type({ 'start_date?': 'string', 'end_date?': 'string' }).narrow((data) =>
        Object.entries(data).every(
          ([key, value]) => ['start_date', 'end_date'].includes(key) || type({}).allows(value),
        ),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ChartsAnalyticsTotals: t.procedure
    .input(ChartDateRequestSchema)
    .output(
      type({
        'currencies?': type({ '[string]': 'string' }),
        'start_date?': 'string',
        'end_date?': 'string',
      }).narrow((data) =>
        Object.entries(data).every(
          ([key, value]) =>
            ['currencies', 'start_date', 'end_date'].includes(key) || type({}).allows(value),
        ),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ChartsCashflowForecast: t.procedure
    .input(ChartForecastRequestSchema)
    .output(
      type({
        'start_date?': 'string',
        'end_date?': 'string',
        'bucket_type?': 'string',
        'buckets?': type(
          type({
            'period?': 'string',
            'period_start?': 'string',
            'period_end?': 'string',
            'inflows?': 'unknown',
            'outflows?': 'unknown',
            'net?': 'number',
            'weighted_net?': 'number',
            'confidence?': 'number',
          }),
        ).array(),
        'totals?': type({
          'total_inflows?': 'number',
          'weighted_inflows?': 'number',
          'total_outflows?': 'number',
          'net?': 'number',
          'weighted_net?': 'number',
        }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ChartsClientPaymentAnalytics: t.procedure
    .input(ChartDateRequestSchema)
    .output(
      type({
        'company_summary?': type({
          'avg_payment_days?': 'number',
          'stddev_payment_days?': 'number',
          'total_invoices?': 'number',
          'late_payment_ratio?': 'number',
        }),
        'thresholds?': type({
          'avg_days?': type({ 'green?': 'number', 'yellow?': 'number' }),
          'stddev?': type({ 'green?': 'number', 'yellow?': 'number' }),
          'late_rate?': type({ 'green?': 'number', 'yellow?': 'number' }),
          'data_points?': type({ 'green?': 'number', 'yellow?': 'number' }),
        }),
        'clients?': type(type({})).array(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ChartsProjectAnalyticsProject: t.procedure
    .input(
      type({
        project: 'string',
        'date_range?':
          "'last7_days' | 'last30_days' | 'last365_days' | 'this_month' | 'last_month' | 'this_quarter' | 'last_quarter' | 'this_year' | 'last_year' | 'all_time' | 'custom'",
        'start_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'end_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'include_drafts?': 'boolean',
      }),
    )
    .output(
      type({
        'budget_summary?': type(
          type({
            'project_id?': 'string',
            'project_name?': 'string',
            'client_id?': 'string',
            'budgeted_hours?': 'number',
            'current_hours?': 'number',
            'task_rate?': 'number',
            'due_date?': 'unknown | null',
            'total_tasks?': 'number',
            'invoiced_tasks?': 'number',
            'uninvoiced_tasks?': 'number',
            'running_tasks?': 'number',
            'utilization?': 'number',
            'hours_remaining?': 'number',
            'budgeted_amount?': 'number',
            'actual_amount?': 'number',
            'remaining_budget?': 'number',
            'budget_utilization?': 'number',
            'currency_id?': 'string',
          }),
        ).array(),
        'budget_vs_actual?': type(
          type({
            'project_id?': 'string',
            'project_name?': 'string',
            'budgeted_amount?': 'number',
            'actual_amount?': 'number',
            'labor_value?': 'number',
            'expense_amount?': 'number',
            'remaining_budget?': 'number',
            'budget_utilization?': 'number',
            'currency_id?': 'string',
          }),
        ).array(),
        'estimated_vs_logged_hours?': type(
          type({
            'project_id?': 'string',
            'project_name?': 'string',
            'estimated_hours?': 'number',
            'logged_hours?': 'number',
            'billable_hours?': 'number',
            'remaining_hours?': 'number',
            'task_estimated_hours?': 'number',
            'remaining_estimated_hours?': 'number',
            'unestimated_active_task_count?': 'number',
            'active_tasks_over_estimate_count?': 'number',
            'utilization?': 'number',
          }),
        ).array(),
        'invoice_progress?': type(
          type({
            'project_id?': 'string',
            'project_name?': 'string',
            'completion_percentage?': 'number',
            'work_value?': 'number',
            'invoiced_amount?': 'number',
            'paid_amount?': 'number',
            'outstanding_amount?': 'number',
            'unbilled_amount?': 'number',
            'invoice_progress?': 'number',
            'paid_progress?': 'number',
            'currency_id?': 'string',
          }),
        ).array(),
        'forecast_completion?': type(
          type({
            'project_id?': 'string',
            'project_name?': 'string',
            'average_daily_velocity?': 'number',
            'remaining_hours?': 'number',
            'forecast_finish_date?': 'string',
            'due_date?': 'unknown | null',
            'schedule_variance_days?': 'unknown | null',
          }),
        ).array(),
        'project_health?': type(
          type({
            'project_id?': 'string',
            'project_name?': 'string',
            'health_score?': 'number',
            'health_status?': 'string',
            'indicators?': 'unknown',
          }),
        ).array(),
        'team_contribution?': type(
          type({
            'project_id?': 'string',
            'project_name?': 'string',
            'team_contribution?': type(type({})).array(),
          }),
        ).array(),
        'time_distribution?': type(
          type({
            'project_id?': 'string',
            'project_name?': 'string',
            'time_distribution?': type(type({})).array(),
          }),
        ).array(),
        'unbilled_hours?': type(
          type({
            'project_id?': 'string',
            'project_name?': 'string',
            'unbilled_hours?': 'number',
            'unbilled_amount?': 'number',
            'uninvoiced_tasks?': 'number',
            'currency_id?': 'string',
          }),
        ).array(),
        'velocity_trend?': type(
          type({
            'project_id?': 'string',
            'project_name?': 'string',
            'velocity_trend?': type(type({})).array(),
          }),
        ).array(),
        'timeline_variance?': type(
          type({
            'project_id?': 'string',
            'project_name?': 'string',
            'due_date?': 'unknown | null',
            'forecast_finish_date?': 'string',
            'completion_percentage?': 'number',
            'ideal_progress_percentage?': 'unknown | null',
            'schedule_variance_days?': 'unknown | null',
          }),
        ).array(),
        'expense_breakdown?': type(
          type({
            'project_id?': 'string',
            'project_name?': 'string',
            'expense_breakdown?': type(type({})).array(),
          }),
        ).array(),
        'cumulative_spend?': type(
          type({
            'project_id?': 'string',
            'project_name?': 'string',
            'cumulative_spend?': type(type({})).array(),
          }),
        ).array(),
        'profitability?': type(
          type({
            'project_id?': 'string',
            'project_name?': 'string',
            'client_id?': 'string',
            'invoiced_amount?': 'number',
            'expense_amount?': 'number',
            'net_margin?': 'number',
            'margin_ratio?': 'number',
            'currency_id?': 'string',
          }),
        ).array(),
        'metadata?': type({
          'project_count?': 'number',
          'include_drafts?': 'boolean',
          'generated_at?': 'string',
          'can_view_financials?': 'boolean',
        }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ChartsProjectBurnupProject: t.procedure
    .input(
      type({
        project: 'string',
        'date_range?': 'unknown',
        'start_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'end_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'include_drafts?': 'boolean',
        'bucket_type?': "'daily' | 'weekly' | 'monthly'",
      }),
    )
    .output(
      type({
        'start_date?': 'string',
        'end_date?': 'string',
        'bucket_type?': 'string',
        'project?': type({
          'id?': 'string',
          'name?': 'string',
          'client_id?': 'string',
          'start_date?': 'string',
          'due_date?': 'unknown | null',
          'budgeted_hours?': 'number',
          'task_estimated_hours?': 'number',
          'task_rate?': 'number',
          'budgeted_amount?': 'number',
          'currency_id?': 'string',
        }),
        'markers?': type({
          'due_date?': 'unknown | null',
          'budgeted_hours?': 'number',
          'task_estimated_hours?': 'number',
          'budgeted_amount?': 'number',
        }),
        'series?': type(
          type({
            'period?': 'string',
            'date?': 'string',
            'period_start?': 'string',
            'period_end?': 'string',
            'logged_hours?': 'number',
            'billable_hours?': 'number',
            'task_value?': 'number',
            'invoiced_amount?': 'number',
            'paid_to_date?': 'number',
            'outstanding_amount?': 'number',
            'expense_amount?': 'number',
            'net_invoiced_amount?': 'number',
            'net_paid_amount?': 'number',
            'task_log_count?': 'number',
            'invoice_count?': 'number',
            'expense_count?': 'number',
            'cumulative_logged_hours?': 'number',
            'cumulative_billable_hours?': 'number',
            'cumulative_task_value?': 'number',
            'cumulative_invoiced_amount?': 'number',
            'cumulative_paid_to_date?': 'number',
            'cumulative_outstanding_amount?': 'number',
            'cumulative_expense_amount?': 'number',
            'cumulative_net_invoiced_amount?': 'number',
            'cumulative_net_paid_amount?': 'number',
            'budgeted_hours?': 'number',
            'task_estimated_hours?': 'number',
            'budgeted_amount?': 'number',
            'ideal_hours?': 'number',
            'ideal_amount?': 'number',
          }),
        ).array(),
        'totals?': type({
          'logged_hours?': 'number',
          'billable_hours?': 'number',
          'task_value?': 'number',
          'invoiced_amount?': 'number',
          'paid_to_date?': 'number',
          'outstanding_amount?': 'number',
          'expense_amount?': 'number',
          'net_invoiced_amount?': 'number',
          'net_paid_amount?': 'number',
        }),
        'metadata?': type({
          'can_view_financials?': 'boolean',
          'unestimated_task_count?': 'number',
        }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Products: t.procedure
    .input(
      type({
        'include?': 'string',
        'index?': 'string',
        'per_page?': 'number.integer',
        'page?': 'number.integer',
        'sort?': 'string[]',
        'status?': 'string',
        'client_id?': 'string',
        'created_at?': 'number.integer',
        'updated_at?': 'number.integer',
        'is_deleted?': 'boolean',
        'filter_deleted_clients?': 'string',
        'vendor_id?': 'string',
        'filter?': 'string',
        'product_key?': 'string',
      }),
    )
    .output(type({ 'data?': type(ProductSchema).array(), 'meta?': MetaSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Products: t.procedure
    .input(
      type({
        'include?': 'string',
        'assigned_user_id?': type('string').describe(
          'The hashed ID of the user assigned to this product.',
        ),
        'project_id?': type('string').describe(
          'The hashed ID of the project that this product is associated with.',
        ),
        'vendor_id?': type('string').describe(
          'The hashed ID of the vendor that this product is associated with.',
        ),
        'custom_value1?': type('string').describe('Custom value field 1.'),
        'custom_value2?': type('string').describe('Custom value field 2.'),
        'custom_value3?': type('string').describe('Custom value field 3.'),
        'custom_value4?': type('string').describe('Custom value field 4.'),
        'product_key?': type('string').describe('The product key.'),
        'notes?': type('string').describe('Notes about the product.'),
        'cost?': type('number').describe('The cost of the product.'),
        'price?': type('number').describe('The price of the product.'),
        'quantity?': type('number').describe('The quantity of the product.'),
        'tax_name1?': type('string').describe('The default tax name associated with this product'),
        'tax_rate1?': type('number').describe('The default tax rate for this product'),
        'tax_name2?': type('string').describe('The default tax name associated with this product'),
        'tax_rate2?': type('number').describe('The default tax rate for this product'),
        'tax_name3?': type('string').describe('The default tax name associated with this product'),
        'tax_rate3?': type('number').describe('The default tax rate for this product'),
        'in_stock_quantity?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).describe(
          'The quantity of the product that is currently in stock. \n\n**note** this field is not mutable without passing an extra query parameter which will allow modification of this value.\n\nThe query parameter ?update_in_stock_quantity=true **MUST** be passed if you wish to update this value manually.\n',
        ),
        'stock_notification?': type('boolean').describe(
          'Indicates whether stock notifications are enabled for this product',
        ),
        'stock_notification_threshold?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).describe(
          'The minimum quantity threshold for which stock notifications will be triggered',
        ),
        'max_quantity?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).describe('The maximum quantity that can be ordered for this product'),
        'product_image?': type('string').describe('The URL of the product image'),
        'tax_id?': type('string').describe(
          "The tax category id for this product.'\n\nThe following constants are available (default = '1')\n\n```\nPRODUCT_TYPE_PHYSICAL = '1'\nPRODUCT_TYPE_SERVICE = '2'\nPRODUCT_TYPE_DIGITAL = '3'\nPRODUCT_TYPE_SHIPPING = '4'\nPRODUCT_TYPE_EXEMPT = '5'\nPRODUCT_TYPE_REDUCED_TAX = '6'\nPRODUCT_TYPE_OVERRIDE_TAX = '7'\nPRODUCT_TYPE_ZERO_RATED = '8'\nPRODUCT_TYPE_REVERSE_TAX = '9'\n```\n",
        ),
        'income_account_id?': type('string').describe(
          'The accounting income account identifier this product maps to (used by external accounting integrations such as QuickBooks).',
        ),
        'tags?': type('string[]').describe(
          'Full sync array of hashed tag IDs. Omit to leave existing tags unchanged; send [] to detach all tags.',
        ),
      }),
    )
    .output(type({ 'data?': ProductSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ProductsId: t.procedure
    .input(type({ 'include?': 'string', id: 'string' }))
    .output(type({ 'data?': ProductSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1ProductsId: t.procedure
    .input(
      type({
        'include?': 'string',
        id: 'string',
        'assigned_user_id?': type('string').describe(
          'The hashed ID of the user assigned to this product.',
        ),
        'project_id?': type('string').describe(
          'The hashed ID of the project that this product is associated with.',
        ),
        'vendor_id?': type('string').describe(
          'The hashed ID of the vendor that this product is associated with.',
        ),
        'custom_value1?': type('string').describe('Custom value field 1.'),
        'custom_value2?': type('string').describe('Custom value field 2.'),
        'custom_value3?': type('string').describe('Custom value field 3.'),
        'custom_value4?': type('string').describe('Custom value field 4.'),
        'product_key?': type('string').describe('The product key.'),
        'notes?': type('string').describe('Notes about the product.'),
        'cost?': type('number').describe('The cost of the product.'),
        'price?': type('number').describe('The price of the product.'),
        'quantity?': type('number').describe('The quantity of the product.'),
        'tax_name1?': type('string').describe('The default tax name associated with this product'),
        'tax_rate1?': type('number').describe('The default tax rate for this product'),
        'tax_name2?': type('string').describe('The default tax name associated with this product'),
        'tax_rate2?': type('number').describe('The default tax rate for this product'),
        'tax_name3?': type('string').describe('The default tax name associated with this product'),
        'tax_rate3?': type('number').describe('The default tax rate for this product'),
        'in_stock_quantity?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).describe(
          'The quantity of the product that is currently in stock. \n\n**note** this field is not mutable without passing an extra query parameter which will allow modification of this value.\n\nThe query parameter ?update_in_stock_quantity=true **MUST** be passed if you wish to update this value manually.\n',
        ),
        'stock_notification?': type('boolean').describe(
          'Indicates whether stock notifications are enabled for this product',
        ),
        'stock_notification_threshold?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).describe(
          'The minimum quantity threshold for which stock notifications will be triggered',
        ),
        'max_quantity?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).describe('The maximum quantity that can be ordered for this product'),
        'product_image?': type('string').describe('The URL of the product image'),
        'tax_id?': type('string').describe(
          "The tax category id for this product.'\n\nThe following constants are available (default = '1')\n\n```\nPRODUCT_TYPE_PHYSICAL = '1'\nPRODUCT_TYPE_SERVICE = '2'\nPRODUCT_TYPE_DIGITAL = '3'\nPRODUCT_TYPE_SHIPPING = '4'\nPRODUCT_TYPE_EXEMPT = '5'\nPRODUCT_TYPE_REDUCED_TAX = '6'\nPRODUCT_TYPE_OVERRIDE_TAX = '7'\nPRODUCT_TYPE_ZERO_RATED = '8'\nPRODUCT_TYPE_REVERSE_TAX = '9'\n```\n",
        ),
        'income_account_id?': type('string').describe(
          'The accounting income account identifier this product maps to (used by external accounting integrations such as QuickBooks).',
        ),
        'tags?': type('string[]').describe(
          'Full sync array of hashed tag IDs. Omit to leave existing tags unchanged; send [] to detach all tags.',
        ),
      }),
    )
    .output(type({ 'data?': ProductSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1ProductsId: t.procedure
    .input(type({ 'include?': 'string', id: 'string' }))
    .output(type({ 'data?': ProductSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ProductsIdEdit: t.procedure
    .input(type({ 'include?': 'string', id: 'string' }))
    .output(type({ 'data?': ProductSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ProductsCreate: t.procedure
    .input(type({ 'include?': 'string' }))
    .output(type({ 'data?': ProductSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ProductsBulk: t.procedure
    .input(
      type({
        'index?': 'string',
        action: type('string').describe(
          'The action to perform ie. archive / restore / delete / set_tax_id',
        ),
        ids: type(type('string').describe('string array of client hashed ids')).array(),
        'tax_id?': type('string').describe(
          "The tax rate id to set on the list of products\n\nThe following constants are available (default = '1')\n\n```\nPRODUCT_TYPE_PHYSICAL = '1'\nPRODUCT_TYPE_SERVICE = '2'\nPRODUCT_TYPE_DIGITAL = '3'\nPRODUCT_TYPE_SHIPPING = '4'\nPRODUCT_TYPE_EXEMPT = '5'\nPRODUCT_TYPE_REDUCED_TAX = '6'\nPRODUCT_TYPE_OVERRIDE_TAX = '7'\nPRODUCT_TYPE_ZERO_RATED = '8'\nPRODUCT_TYPE_REVERSE_TAX = '9'\n```\n",
        ),
      }),
    )
    .output(type({ 'data?': type(ProductSchema).array() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ProductsIdUpload: t.procedure
    .input(type({ 'include?': 'string', id: 'string' }))
    .output(type({ 'data?': ProductSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
