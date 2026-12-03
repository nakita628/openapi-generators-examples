import { Elysia, t } from 'elysia'
import {
  AccountSchema,
  ActivitySchema,
  AuthenticationErrorSchema,
  AuthorizationErrorSchema,
  BTRulesSchema,
  BankIntegrationSchema,
  BankTransactionSchema,
  BankTransactionRuleSchema,
  ChartDateRequestSchema,
  ChartForecastRequestSchema,
  ClientSchema,
  ClientContactSchema,
  ClientContactRequestSchema,
  ClientGatewayTokenSchema,
  ClientGatewayTokenRequestSchema,
  ClientRequestSchema,
  ClientSettingsSchema,
  CompanySchema,
  CompanyGatewaySchema,
  CompanyLedgerSchema,
  CompanyRequestSchema,
  CompanySettingsSchema,
  CompanyTokenSchema,
  CompanyUserSchema,
  CompanyUserRefSchema,
  CountryTypeSchema,
  CreditSchema,
  CreditInvitationSchema,
  CreditInvitationRequestSchema,
  CreditPaymentableSchema,
  CreditRequestSchema,
  DesignSchema,
  DesignDefaultRequestSchema,
  DocumentSchema,
  DocumentBulkRequestSchema,
  DocumentUpdateRequestSchema,
  EntityEmailHistoryRequestSchema,
  ErrorSchema,
  ExpenseSchema,
  ExpenseCategorySchema,
  ExpenseRequestSchema,
  FeesAndLimitsSchema,
  GatewaySchema,
  GenericBulkActionSchema,
  GenericReportSchemaSchema,
  GroupSettingSchema,
  InvalidInputErrorSchema,
  InvoiceSchema,
  InvoiceInvitationSchema,
  InvoiceInvitationRequestSchema,
  InvoiceItemSchema,
  InvoicePaymentScheduleRequestSchema,
  InvoicePaymentableSchema,
  InvoiceRequestSchema,
  LocationSchema,
  LocationRequestSchema,
  MetaSchema,
  PaginationSchema,
  PaymentSchema,
  PaymentRequestSchema,
  PaymentTermSchema,
  PaymentTypeSchema,
  PaymentableSchema,
  ProductSchema,
  ProductBulkActionSchema,
  ProductRequestSchema,
  ProjectSchema,
  ProjectBurnupRequestSchema,
  ProjectRequestSchema,
  PurchaseOrderSchema,
  PurchaseOrderRequestSchema,
  QuoteSchema,
  QuoteRequestSchema,
  RateLimiterErrorSchema,
  RecurringExpenseSchema,
  RecurringExpenseRequestSchema,
  RecurringInvoiceSchema,
  RecurringInvoiceRequestSchema,
  RecurringQuoteSchema,
  SubscriptionSchema,
  SystemLogSchema,
  TagSchema,
  TagAssignmentSchema,
  TagBulkActionSchema,
  TagRequestSchema,
  TaskSchema,
  TaskRequestSchema,
  TaskSchedulerSchema,
  TaskSchedulerSchemaSchema,
  TaskSortRequestSchema,
  TaskStatusSchema,
  TaxRateSchema,
  TaxRateRequestSchema,
  UserSchema,
  UserRefSchema,
  UserRequestSchema,
  ValidationErrorSchema,
  VendorSchema,
  VendorContactSchema,
  VendorRequestSchema,
  WebhookSchema,
} from '../../components/schemas'
import { ApiModel } from './model'

export const api = new Elysia()
  .model({
    Account: AccountSchema,
    Activity: ActivitySchema,
    AuthenticationError: AuthenticationErrorSchema,
    AuthorizationError: AuthorizationErrorSchema,
    BTRules: BTRulesSchema,
    BankIntegration: BankIntegrationSchema,
    BankTransaction: BankTransactionSchema,
    BankTransactionRule: BankTransactionRuleSchema,
    ChartDateRequest: ChartDateRequestSchema,
    ChartForecastRequest: ChartForecastRequestSchema,
    Client: ClientSchema,
    ClientContact: ClientContactSchema,
    ClientContactRequest: ClientContactRequestSchema,
    ClientGatewayToken: ClientGatewayTokenSchema,
    ClientGatewayTokenRequest: ClientGatewayTokenRequestSchema,
    ClientRequest: ClientRequestSchema,
    ClientSettings: ClientSettingsSchema,
    Company: CompanySchema,
    CompanyGateway: CompanyGatewaySchema,
    CompanyLedger: CompanyLedgerSchema,
    CompanyRequest: CompanyRequestSchema,
    CompanySettings: CompanySettingsSchema,
    CompanyToken: CompanyTokenSchema,
    CompanyUser: CompanyUserSchema,
    CompanyUserRef: CompanyUserRefSchema,
    CountryType: CountryTypeSchema,
    Credit: CreditSchema,
    CreditInvitation: CreditInvitationSchema,
    CreditInvitationRequest: CreditInvitationRequestSchema,
    CreditPaymentable: CreditPaymentableSchema,
    CreditRequest: CreditRequestSchema,
    Design: DesignSchema,
    DesignDefaultRequest: DesignDefaultRequestSchema,
    Document: DocumentSchema,
    DocumentBulkRequest: DocumentBulkRequestSchema,
    DocumentUpdateRequest: DocumentUpdateRequestSchema,
    EntityEmailHistoryRequest: EntityEmailHistoryRequestSchema,
    Error: ErrorSchema,
    Expense: ExpenseSchema,
    ExpenseCategory: ExpenseCategorySchema,
    ExpenseRequest: ExpenseRequestSchema,
    FeesAndLimits: FeesAndLimitsSchema,
    Gateway: GatewaySchema,
    GenericBulkAction: GenericBulkActionSchema,
    GenericReportSchema: GenericReportSchemaSchema,
    GroupSetting: GroupSettingSchema,
    InvalidInputError: InvalidInputErrorSchema,
    Invoice: InvoiceSchema,
    InvoiceInvitation: InvoiceInvitationSchema,
    InvoiceInvitationRequest: InvoiceInvitationRequestSchema,
    InvoiceItem: InvoiceItemSchema,
    InvoicePaymentScheduleRequest: InvoicePaymentScheduleRequestSchema,
    InvoicePaymentable: InvoicePaymentableSchema,
    InvoiceRequest: InvoiceRequestSchema,
    Location: LocationSchema,
    LocationRequest: LocationRequestSchema,
    Meta: MetaSchema,
    Pagination: PaginationSchema,
    Payment: PaymentSchema,
    PaymentRequest: PaymentRequestSchema,
    PaymentTerm: PaymentTermSchema,
    PaymentType: PaymentTypeSchema,
    Paymentable: PaymentableSchema,
    Product: ProductSchema,
    ProductBulkAction: ProductBulkActionSchema,
    ProductRequest: ProductRequestSchema,
    Project: ProjectSchema,
    ProjectBurnupRequest: ProjectBurnupRequestSchema,
    ProjectRequest: ProjectRequestSchema,
    PurchaseOrder: PurchaseOrderSchema,
    PurchaseOrderRequest: PurchaseOrderRequestSchema,
    Quote: QuoteSchema,
    QuoteRequest: QuoteRequestSchema,
    RateLimiterError: RateLimiterErrorSchema,
    RecurringExpense: RecurringExpenseSchema,
    RecurringExpenseRequest: RecurringExpenseRequestSchema,
    RecurringInvoice: RecurringInvoiceSchema,
    RecurringInvoiceRequest: RecurringInvoiceRequestSchema,
    RecurringQuote: RecurringQuoteSchema,
    Subscription: SubscriptionSchema,
    SystemLog: SystemLogSchema,
    Tag: TagSchema,
    TagAssignment: TagAssignmentSchema,
    TagBulkAction: TagBulkActionSchema,
    TagRequest: TagRequestSchema,
    Task: TaskSchema,
    TaskRequest: TaskRequestSchema,
    TaskScheduler: TaskSchedulerSchema,
    TaskSchedulerSchema: TaskSchedulerSchemaSchema,
    TaskSortRequest: TaskSortRequestSchema,
    TaskStatus: TaskStatusSchema,
    TaxRate: TaxRateSchema,
    TaxRateRequest: TaxRateRequestSchema,
    User: UserSchema,
    UserRef: UserRefSchema,
    UserRequest: UserRequestSchema,
    ValidationError: ValidationErrorSchema,
    Vendor: VendorSchema,
    VendorContact: VendorContactSchema,
    VendorRequest: VendorRequestSchema,
    Webhook: WebhookSchema,
  })
  .post('/api/v1/login', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: ApiModel.postLoginQuery,
    headers: ApiModel.postLoginHeaders,
    body: ApiModel.postLoginBody,
    response: {
      200: ApiModel.postLoginResponse200,
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      429: 'RateLimiterError',
      '5XX': t.Void(),
      default: 'Error',
    },
    detail: { tags: ['auth'], summary: 'Login', operationId: 'postLogin' },
  })
  .get('/api/v1/activities', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getActivitiesQuery,
    headers: ApiModel.getActivitiesHeaders,
    response: {
      200: ApiModel.getActivitiesResponse200,
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      default: 'Error',
    },
    detail: {
      tags: ['activities'],
      summary: 'Returns a list of activities',
      description: 'Lists all activities related to this company',
      operationId: 'getActivities',
    },
  })
  .get('/api/v1/activities/download_entity/:activity_id', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getActivityHistoricalEntityPdfParams,
    query: ApiModel.getActivityHistoricalEntityPdfQuery,
    headers: ApiModel.getActivityHistoricalEntityPdfHeaders,
    response: {
      200: t.Void(),
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      404: t.Void(),
      422: 'ValidationError',
      default: 'Error',
    },
    detail: {
      tags: ['activities'],
      summary: 'Returns a PDF for the given activity',
      description: 'Returns a PDF for the given activity',
      operationId: 'getActivityHistoricalEntityPdf',
    },
  })
  .post('/api/v1/activities/entity', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.postActivitiesEntityHeaders,
    body: ApiModel.postActivitiesEntityBody,
    response: {
      200: ApiModel.postActivitiesEntityResponse200,
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      default: 'Error',
    },
    detail: {
      tags: ['activities'],
      summary: 'Entity activity',
      description: 'Returns activity for a given entity',
      operationId: 'postActivitiesEntity',
    },
  })
  .post('/api/v1/activities/notes', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.postActivitiesNotesHeaders,
    body: ApiModel.postActivitiesNotesBody,
    response: {
      200: ApiModel.postActivitiesNotesResponse200,
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      default: 'Error',
    },
    detail: {
      tags: ['activities'],
      summary: 'Activity note',
      description: 'Creates or updates an activity note',
      operationId: 'postActivitiesNotes',
    },
  })
  .post('/api/v1/passkeys/login/options', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.postPasskeyLoginOptionsBody,
    response: {
      200: t.Void(),
      401: 'AuthenticationError',
      404: ApiModel.postPasskeyLoginOptionsResponse404,
      422: 'ValidationError',
      default: 'Error',
    },
    detail: {
      tags: ['auth'],
      summary: 'Passkey login options',
      operationId: 'postPasskeyLoginOptions',
    },
  })
  .get('/api/v1/settings/passkeys', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.getSettingsPasskeysHeaders,
    response: { 200: t.Void(), 401: 'AuthenticationError', default: 'Error' },
    detail: { tags: ['auth'], summary: 'List passkeys', operationId: 'getSettingsPasskeys' },
  })
  .post('/api/v1/settings/passkeys', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.postSettingsPasskeysHeaders,
    body: ApiModel.postSettingsPasskeysBody,
    response: {
      200: t.Void(),
      401: 'AuthenticationError',
      422: 'ValidationError',
      default: 'Error',
    },
    detail: { tags: ['auth'], summary: 'Create passkey', operationId: 'postSettingsPasskeys' },
  })
  .post('/api/v1/settings/passkeys/options', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.postSettingsPasskeysOptionsHeaders,
    response: { 200: t.Void(), 401: 'AuthenticationError', default: 'Error' },
    detail: {
      tags: ['auth'],
      summary: 'Passkey registration options',
      operationId: 'postSettingsPasskeysOptions',
    },
  })
  .delete('/api/v1/settings/passkeys/:passkey', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteSettingsPasskeyParams,
    headers: ApiModel.deleteSettingsPasskeyHeaders,
    response: {
      200: t.Void(),
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      default: 'Error',
    },
    detail: { tags: ['auth'], summary: 'Delete passkey', operationId: 'deleteSettingsPasskey' },
  })
  .post('/api/v1/refresh', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: ApiModel.postRefreshQuery,
    headers: ApiModel.postRefreshHeaders,
    body: ApiModel.postRefreshBody,
    response: {
      200: ApiModel.postRefreshResponse200,
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      429: 'RateLimiterError',
      '5XX': t.Void(),
      default: 'Error',
    },
    detail: {
      tags: ['refresh'],
      summary: 'Refresh data by timestamp',
      description:
        'Refreshes the dataset.  \n\nThis endpoint can be used if you only need to access the most recent data from a certain point in time. For example, if you only want to retrieve The\nmost recent data from the last time you accessed the system, you would pass the query parameter ?updated_at=1676173763. (unix timestamp)\n',
      operationId: 'postRefresh',
    },
  })
  .post('/api/v1/yodlee/refresh', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.yodleeRefreshWebhookHeaders,
    response: {
      200: 'Credit',
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      429: 'RateLimiterError',
      '5XX': t.Void(),
      default: 'Error',
    },
    detail: {
      tags: ['yodlee'],
      summary: 'Yodlee Webhook',
      description:
        'Webhook endpoint for Yodlee. Used to notify the system that a data point can be updated.',
      operationId: 'yodleeRefreshWebhook',
    },
  })
  .get('/api/v1/bank_integrations', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getBankIntegrationsQuery,
    headers: ApiModel.getBankIntegrationsHeaders,
    response: {
      200: ApiModel.getBankIntegrationsResponse200,
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      429: 'RateLimiterError',
      '5XX': t.Void(),
      default: 'Error',
    },
    detail: {
      tags: ['bank_integrations'],
      summary: 'Returns a list of Bank Integrations',
      description: 'Lists all bank integrations',
      operationId: 'getBankIntegrations',
    },
  })
  .post('/api/v1/bank_integrations', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: ApiModel.storeBankIntegrationQuery,
    headers: ApiModel.storeBankIntegrationHeaders,
    body: 'BankIntegration',
    response: {
      200: ApiModel.storeBankIntegrationResponse200,
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      429: 'RateLimiterError',
      '5XX': t.Void(),
      default: 'Error',
    },
    detail: {
      tags: ['bank_integrations'],
      summary: 'Adds a bank_integration',
      description: 'Adds an bank_integration to a company',
      operationId: 'storeBankIntegration',
    },
  })
  .get('/api/v1/bank_integrations/:id', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: ApiModel.showBankIntegrationParams,
    query: ApiModel.showBankIntegrationQuery,
    headers: ApiModel.showBankIntegrationHeaders,
    response: {
      200: ApiModel.showBankIntegrationResponse200,
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      429: 'RateLimiterError',
      '5XX': t.Void(),
      default: 'Error',
    },
    detail: {
      tags: ['bank_integrations'],
      summary: 'Shows a bank_integration',
      description: 'Displays a bank_integration by id',
      operationId: 'showBankIntegration',
    },
  })
  .put('/api/v1/bank_integrations/:id', ({ params, query, headers, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.updateBankIntegrationParams,
    query: ApiModel.updateBankIntegrationQuery,
    headers: ApiModel.updateBankIntegrationHeaders,
    body: 'BankIntegration',
    response: {
      200: ApiModel.updateBankIntegrationResponse200,
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      429: 'RateLimiterError',
      '5XX': t.Void(),
      default: 'Error',
    },
    detail: {
      tags: ['bank_integrations'],
      summary: 'Updates a bank_integration',
      description: 'Handles the updating of a bank_integration by id',
      operationId: 'updateBankIntegration',
    },
  })
  .delete('/api/v1/bank_integrations/:id', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteBankIntegrationParams,
    query: ApiModel.deleteBankIntegrationQuery,
    headers: ApiModel.deleteBankIntegrationHeaders,
    response: {
      200: ApiModel.deleteBankIntegrationResponse200,
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      429: 'RateLimiterError',
      '5XX': t.Void(),
      default: 'Error',
    },
    detail: {
      tags: ['bank_integrations'],
      summary: 'Deletes a bank_integration',
      description: 'Handles the deletion of a bank_integration by id',
      operationId: 'deleteBankIntegration',
    },
  })
  .get('/api/v1/bank_integrations/:id/edit', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: ApiModel.editBankIntegrationParams,
    query: ApiModel.editBankIntegrationQuery,
    headers: ApiModel.editBankIntegrationHeaders,
    response: {
      200: ApiModel.editBankIntegrationResponse200,
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      429: 'RateLimiterError',
      '5XX': t.Void(),
      default: 'Error',
    },
    detail: {
      tags: ['bank_integrations'],
      summary: 'Shows a bank_integration for editing',
      description: 'Displays a bank_integration by id',
      operationId: 'editBankIntegration',
    },
  })
  .get('/api/v1/bank_integrations/create', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getBankIntegrationsCreateQuery,
    headers: ApiModel.getBankIntegrationsCreateHeaders,
    response: {
      200: ApiModel.getBankIntegrationsCreateResponse200,
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      429: 'RateLimiterError',
      '5XX': t.Void(),
      default: 'Error',
    },
    detail: {
      tags: ['bank_integrations'],
      summary: 'Gets a new blank bank_integration object',
      description: 'Returns a blank object with default values',
      operationId: 'getBankIntegrationsCreate',
    },
  })
  .post('/api/v1/bank_integrations/bulk', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: ApiModel.bulkBankIntegrationsQuery,
    headers: ApiModel.bulkBankIntegrationsHeaders,
    body: 'GenericBulkAction',
    response: {
      200: ApiModel.bulkBankIntegrationsResponse200,
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      429: 'RateLimiterError',
      '5XX': t.Void(),
      default: 'Error',
    },
    detail: {
      tags: ['bank_integrations'],
      summary: 'Performs bulk actions on an array of bank_integrations',
      operationId: 'bulkBankIntegrations',
    },
  })
  .post('/api/v1/bank_integrations/refresh_accounts', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getRefreshAccountsQuery,
    headers: ApiModel.getRefreshAccountsHeaders,
    response: {
      200: 'BankIntegration',
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      429: 'RateLimiterError',
      '5XX': t.Void(),
      default: 'Error',
    },
    detail: {
      tags: ['bank_integrations'],
      summary: 'Gets the list of accounts from the remote server',
      description: 'Adds an bank_integration to a company',
      operationId: 'getRefreshAccounts',
    },
  })
  .post('/api/v1/bank_integrations/remove_account/:acc_id', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getRemoveAccountParams,
    query: ApiModel.getRemoveAccountQuery,
    headers: ApiModel.getRemoveAccountHeaders,
    response: {
      200: 'BankIntegration',
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      429: 'RateLimiterError',
      '5XX': t.Void(),
      default: 'Error',
    },
    detail: {
      tags: ['bank_integrations'],
      summary: 'Removes an account from the integration',
      description: 'Removes an account from the integration',
      operationId: 'getRemoveAccount',
    },
  })
  .post('/api/v1/bank_integrations/get_transactions/:acc_id', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getAccountTransactionsParams,
    query: ApiModel.getAccountTransactionsQuery,
    headers: ApiModel.getAccountTransactionsHeaders,
    response: {
      200: 'BankIntegration',
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      429: 'RateLimiterError',
      '5XX': t.Void(),
      default: 'Error',
    },
    detail: {
      tags: ['bank_integrations'],
      summary: 'Retrieve transactions for a account',
      description: 'Retrieve transactions for a account',
      operationId: 'getAccountTransactions',
    },
  })
  .get('/api/v1/bank_transactions', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getBankTransactionsQuery,
    headers: ApiModel.getBankTransactionsHeaders,
    response: {
      200: ApiModel.getBankTransactionsResponse200,
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      429: 'RateLimiterError',
      '5XX': t.Void(),
      default: 'Error',
    },
    detail: {
      tags: ['bank_transactions'],
      summary: 'Gets a list of bank_transactions',
      description: 'Lists all bank integrations',
      operationId: 'getBankTransactions',
    },
  })
  .post('/api/v1/bank_transactions', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: ApiModel.storeBankTransactionQuery,
    headers: ApiModel.storeBankTransactionHeaders,
    body: 'BankTransaction',
    response: {
      200: ApiModel.storeBankTransactionResponse200,
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      429: 'RateLimiterError',
      '5XX': t.Void(),
      default: 'Error',
    },
    detail: {
      tags: ['bank_transactions'],
      summary: 'Adds a bank_transaction',
      description: 'Adds an bank_transaction to a company',
      operationId: 'storeBankTransaction',
    },
  })
  .get('/api/v1/bank_transactions/:id', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: ApiModel.showBankTransactionParams,
    query: ApiModel.showBankTransactionQuery,
    headers: ApiModel.showBankTransactionHeaders,
    response: {
      200: ApiModel.showBankTransactionResponse200,
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      429: 'RateLimiterError',
      '5XX': t.Void(),
      default: 'Error',
    },
    detail: {
      tags: ['bank_transactions'],
      summary: 'Shows a bank_transaction',
      description: 'Displays a bank_transaction by id',
      operationId: 'showBankTransaction',
    },
  })
  .put('/api/v1/bank_transactions/:id', ({ params, query, headers, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.updateBankTransactionParams,
    query: ApiModel.updateBankTransactionQuery,
    headers: ApiModel.updateBankTransactionHeaders,
    body: 'BankTransaction',
    response: {
      200: ApiModel.updateBankTransactionResponse200,
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      429: 'RateLimiterError',
      '5XX': t.Void(),
      default: 'Error',
    },
    detail: {
      tags: ['bank_transactions'],
      summary: 'Updates a bank_transaction',
      description: 'Handles the updating of a bank_transaction by id',
      operationId: 'updateBankTransaction',
    },
  })
  .delete('/api/v1/bank_transactions/:id', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteBankTransactionParams,
    query: ApiModel.deleteBankTransactionQuery,
    headers: ApiModel.deleteBankTransactionHeaders,
    response: {
      200: ApiModel.deleteBankTransactionResponse200,
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      default: 'Error',
    },
    detail: {
      tags: ['bank_transactions'],
      summary: 'Deletes a bank_transaction',
      description: 'Handles the deletion of a bank_transaction by id',
      operationId: 'deleteBankTransaction',
    },
  })
  .get('/api/v1/bank_transactions/:id/edit', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: ApiModel.editBankTransactionParams,
    query: ApiModel.editBankTransactionQuery,
    headers: ApiModel.editBankTransactionHeaders,
    response: {
      200: ApiModel.editBankTransactionResponse200,
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      429: 'RateLimiterError',
      '5XX': t.Void(),
      default: 'Error',
    },
    detail: {
      tags: ['bank_transactions'],
      summary: 'Shows a bank_transaction for editing',
      description: 'Displays a bank_transaction by id',
      operationId: 'editBankTransaction',
    },
  })
  .get('/api/v1/bank_transactions/create', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getBankTransactionsCreateQuery,
    headers: ApiModel.getBankTransactionsCreateHeaders,
    response: {
      200: ApiModel.getBankTransactionsCreateResponse200,
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      429: 'RateLimiterError',
      '5XX': t.Void(),
      default: 'Error',
    },
    detail: {
      tags: ['bank_transactions'],
      summary: 'Gets a new blank bank_transaction object',
      description: 'Returns a blank object with default values',
      operationId: 'getBankTransactionsCreate',
    },
  })
  .post('/api/v1/bank_transactions/bulk', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: ApiModel.bulkBankTransactionsQuery,
    headers: ApiModel.bulkBankTransactionsHeaders,
    body: 'GenericBulkAction',
    response: {
      200: ApiModel.bulkBankTransactionsResponse200,
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      429: 'RateLimiterError',
      '5XX': t.Void(),
      default: 'Error',
    },
    detail: {
      tags: ['bank_transactions'],
      summary: 'Bulk actions',
      operationId: 'bulkBankTransactions',
    },
  })
  .post('/api/v1/bank_transactions/match', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: ApiModel.matchBankTransactionsQuery,
    headers: ApiModel.matchBankTransactionsHeaders,
    body: ApiModel.matchBankTransactionsBody,
    response: {
      200: ApiModel.matchBankTransactionsResponse200,
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      429: 'RateLimiterError',
      '5XX': t.Void(),
      default: 'Error',
    },
    detail: {
      tags: ['bank_transactions'],
      summary: 'Match transactions',
      description:
        'Matching invoices or a payment to a bank transactions.\n\nThe API expects the id of the transaction along with either a comma separated list of invoice ids OR the payment id to associate the transaction to.\n\nExample for matching a transaction to two invoices:\n\n{"transactions":[{"id":"olejRl5ejN","invoice_ids":"JxboYBLegw,JxboYBLeXX"}]}\n\nExample for matching a transaction and a paymente:\n\n{"transactions":[{"id":"olejRl5ejN","payment_id":"JxboYBLeXf"}]}\n\nMatching expenses.\n\nYou can match an existing expense within Invoice Ninja - or - create a new expense using the following:\n\n{"transactions":[{"id":"open5pld7A","vendor_id":"gl9avJnaG1","ninja_category_id":""}]}\n\nTo match to an existing expense:\n\n{"transactions":[{"id":"Jxbo2qKagw","expense_id":"7N1aMM1aWm"}]}\n',
      operationId: 'matchBankTransactions',
    },
  })
  .get('/api/v1/bank_transaction_rules', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getBankTransactionRulesQuery,
    headers: ApiModel.getBankTransactionRulesHeaders,
    response: {
      200: ApiModel.getBankTransactionRulesResponse200,
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      429: 'RateLimiterError',
      '5XX': t.Void(),
      default: 'Error',
    },
    detail: {
      tags: ['bank_transaction_rules'],
      summary: 'Gets a list of bank_transaction_rules',
      description: 'Lists all bank transaction rules',
      operationId: 'getBankTransactionRules',
    },
  })
  .post('/api/v1/bank_transaction_rules', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: ApiModel.storeBankTransactionRuleQuery,
    headers: ApiModel.storeBankTransactionRuleHeaders,
    body: 'BankTransactionRule',
    response: {
      200: ApiModel.storeBankTransactionRuleResponse200,
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      429: 'RateLimiterError',
      '5XX': t.Void(),
      default: 'Error',
    },
    detail: {
      tags: ['bank_transaction_rules'],
      summary: 'Adds a bank_transaction rule',
      description: 'Adds an bank_transaction to a company',
      operationId: 'storeBankTransactionRule',
    },
  })
  .get('/api/v1/bank_transaction_rules/:id', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: ApiModel.showBankTransactionRuleParams,
    query: ApiModel.showBankTransactionRuleQuery,
    headers: ApiModel.showBankTransactionRuleHeaders,
    response: {
      200: ApiModel.showBankTransactionRuleResponse200,
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      429: 'RateLimiterError',
      '5XX': t.Void(),
      default: 'Error',
    },
    detail: {
      tags: ['bank_transaction_rules'],
      summary: 'Shows a bank_transaction',
      description: 'Displays a bank_transaction by id',
      operationId: 'showBankTransactionRule',
    },
  })
  .put('/api/v1/bank_transaction_rules/:id', ({ params, query, headers, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.updateBankTransactionRuleParams,
    query: ApiModel.updateBankTransactionRuleQuery,
    headers: ApiModel.updateBankTransactionRuleHeaders,
    body: 'BankTransactionRule',
    response: {
      200: ApiModel.updateBankTransactionRuleResponse200,
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      429: 'RateLimiterError',
      '5XX': t.Void(),
      default: 'Error',
    },
    detail: {
      tags: ['bank_transaction_rules'],
      summary: 'Updates a bank_transaction Rule',
      description: 'Handles the updating of a bank_transaction rule by id',
      operationId: 'updateBankTransactionRule',
    },
  })
  .delete('/api/v1/bank_transaction_rules/:id', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteBankTransactionRuleParams,
    query: ApiModel.deleteBankTransactionRuleQuery,
    headers: ApiModel.deleteBankTransactionRuleHeaders,
    response: {
      200: ApiModel.deleteBankTransactionRuleResponse200,
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      429: 'RateLimiterError',
      '5XX': t.Void(),
      default: 'Error',
    },
    detail: {
      tags: ['bank_transaction_rules'],
      summary: 'Deletes a bank_transaction rule',
      description: 'Handles the deletion of a bank_transaction rule by id',
      operationId: 'deleteBankTransactionRule',
    },
  })
  .get('/api/v1/bank_transaction_rules/:id/edit', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: ApiModel.editBankTransactionRuleParams,
    query: ApiModel.editBankTransactionRuleQuery,
    headers: ApiModel.editBankTransactionRuleHeaders,
    response: {
      200: ApiModel.editBankTransactionRuleResponse200,
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      429: 'RateLimiterError',
      '5XX': t.Void(),
      default: 'Error',
    },
    detail: {
      tags: ['bank_transaction_rules'],
      summary: 'Shows a bank_transaction for editing',
      description: 'Displays a bank_transaction by id',
      operationId: 'editBankTransactionRule',
    },
  })
  .get('/api/v1/bank_transaction_rules/create', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getBankTransactionRulesCreateQuery,
    headers: ApiModel.getBankTransactionRulesCreateHeaders,
    response: {
      200: ApiModel.getBankTransactionRulesCreateResponse200,
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      429: 'RateLimiterError',
      '5XX': t.Void(),
      default: 'Error',
    },
    detail: {
      tags: ['bank_transaction_rules'],
      summary: 'Gets a new blank bank_transaction rule object',
      description: 'Returns a blank object with default values',
      operationId: 'getBankTransactionRulesCreate',
    },
  })
  .post('/api/v1/bank_transaction_rules/bulk', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: ApiModel.bulkBankTransactionRulesQuery,
    headers: ApiModel.bulkBankTransactionRulesHeaders,
    body: 'GenericBulkAction',
    response: {
      200: ApiModel.bulkBankTransactionRulesResponse200,
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      429: 'RateLimiterError',
      '5XX': t.Void(),
      default: 'Error',
    },
    detail: {
      tags: ['bank_transaction_rules'],
      summary: 'Performs bulk actions on an array of bank_transaction rules',
      operationId: 'bulkBankTransactionRules',
    },
  })
  .post('/api/v1/charts/totals', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getChartTotalsQuery,
    headers: ApiModel.getChartTotalsHeaders,
    body: ApiModel.getChartTotalsBody,
    response: {
      200: ApiModel.getChartTotalsResponse200,
      422: 'ValidationError',
      429: 'RateLimiterError',
      '5XX': t.Void(),
      default: 'Error',
    },
    detail: {
      tags: ['charts'],
      summary: 'Get chart data',
      description: 'Get chart data',
      operationId: 'getChartTotals',
    },
  })
  .post('/api/v1/charts/totals_v2', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.getChartTotalsV2Headers,
    body: ApiModel.getChartTotalsV2Body,
    response: {
      200: ApiModel.getChartTotalsV2Response200,
      422: 'ValidationError',
      429: 'RateLimiterError',
      default: 'Error',
    },
    detail: {
      tags: ['charts'],
      summary: 'Get chart data v2',
      description: 'Get chart data (v2)',
      operationId: 'getChartTotalsV2',
    },
  })
  .post('/api/v1/charts/chart_summary_v2', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.getChartSummaryV2Headers,
    body: ApiModel.getChartSummaryV2Body,
    response: {
      200: ApiModel.getChartSummaryV2Response200,
      422: 'ValidationError',
      429: 'RateLimiterError',
      default: 'Error',
    },
    detail: {
      tags: ['charts'],
      summary: 'Get chart summary v2',
      description: 'Get chart summary (v2)',
      operationId: 'getChartSummaryV2',
    },
  })
  .post('/api/v1/charts/calculated_fields', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.getChartCalculatedFieldsHeaders,
    body: ApiModel.getChartCalculatedFieldsBody,
    response: {
      200: ApiModel.getChartCalculatedFieldsResponse200,
      422: 'ValidationError',
      429: 'RateLimiterError',
      default: 'Error',
    },
    detail: {
      tags: ['charts'],
      summary: 'Get calculated fields',
      description: 'Get chart calculated fields',
      operationId: 'getChartCalculatedFields',
    },
  })
  .get('/api/v1/client_gateway_tokens', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getClientGatewayTokensQuery,
    headers: ApiModel.getClientGatewayTokensHeaders,
    response: {
      200: ApiModel.getClientGatewayTokensResponse200,
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      429: 'RateLimiterError',
      '5XX': t.Void(),
      default: 'Error',
    },
    detail: {
      tags: ['client_gateway_tokens'],
      summary: 'List of client payment tokens',
      description:
        'Lists client_gateway_tokens, search and filters allow fine grained lists to be generated.\n\n    Query parameters can be added to performed more fine grained filtering of the client_gateway_tokens, these are handled by the ClientGatewayTokenFilters class which defines the methods available',
      operationId: 'getClientGatewayTokens',
    },
  })
  .post('/api/v1/client_gateway_tokens', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: ApiModel.storeClientGatewayTokenQuery,
    headers: ApiModel.storeClientGatewayTokenHeaders,
    body: 'ClientGatewayTokenRequest',
    response: {
      200: ApiModel.storeClientGatewayTokenResponse200,
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      429: 'RateLimiterError',
      '5XX': t.Void(),
      default: 'Error',
    },
    detail: {
      tags: ['client_gateway_tokens'],
      summary: 'Adds a client payment token',
      description: 'Adds a client payment token to a company',
      operationId: 'storeClientGatewayToken',
    },
  })
  .get('/api/v1/client_gateway_tokens/:id', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: ApiModel.showClientGatewayTokenParams,
    query: ApiModel.showClientGatewayTokenQuery,
    headers: ApiModel.showClientGatewayTokenHeaders,
    response: {
      200: ApiModel.showClientGatewayTokenResponse200,
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      429: 'RateLimiterError',
      '5XX': t.Void(),
      default: 'Error',
    },
    detail: {
      tags: ['client_gateway_tokens'],
      summary: 'Shows a client payment token',
      description: 'Displays a client payment token by id',
      operationId: 'showClientGatewayToken',
    },
  })
  .put('/api/v1/client_gateway_tokens/:id', ({ params, query, headers, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.updateClientGatewayTokenParams,
    query: ApiModel.updateClientGatewayTokenQuery,
    headers: ApiModel.updateClientGatewayTokenHeaders,
    body: 'ClientGatewayTokenRequest',
    response: {
      200: ApiModel.updateClientGatewayTokenResponse200,
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      429: 'RateLimiterError',
      '5XX': t.Void(),
      default: 'Error',
    },
    detail: {
      tags: ['client_gateway_tokens'],
      summary: 'Updates a client payment token',
      description: 'Handles the updating of a client payment token by id',
      operationId: 'updateClientGatewayToken',
    },
  })
  .delete('/api/v1/client_gateway_tokens/:id', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteClientGatewayTokenParams,
    query: ApiModel.deleteClientGatewayTokenQuery,
    headers: ApiModel.deleteClientGatewayTokenHeaders,
    response: {
      200: ApiModel.deleteClientGatewayTokenResponse200,
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      429: 'RateLimiterError',
      '5XX': t.Void(),
      default: 'Error',
    },
    detail: {
      tags: ['client_gateway_tokens'],
      summary: 'Deletes a client',
      description: 'Handles the deletion of a client payment token by id',
      operationId: 'deleteClientGatewayToken',
    },
  })
  .get('/api/v1/client_gateway_tokens/:id/edit', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: ApiModel.editClientGatewayTokenParams,
    query: ApiModel.editClientGatewayTokenQuery,
    headers: ApiModel.editClientGatewayTokenHeaders,
    response: {
      200: ApiModel.editClientGatewayTokenResponse200,
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      429: 'RateLimiterError',
      '5XX': t.Void(),
      default: 'Error',
    },
    detail: {
      tags: ['client_gateway_tokens'],
      summary: 'Shows a client payment token for editting',
      description: 'Displays a client by id',
      operationId: 'editClientGatewayToken',
    },
  })
  .get('/api/v1/client_gateway_tokens/create', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getClientGatewayTokensCreateQuery,
    headers: ApiModel.getClientGatewayTokensCreateHeaders,
    response: {
      200: ApiModel.getClientGatewayTokensCreateResponse200,
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      429: 'RateLimiterError',
      '5XX': t.Void(),
      default: 'Error',
    },
    detail: {
      tags: ['client_gateway_tokens'],
      summary: 'Gets a new blank client payment token object',
      description: 'Returns a blank object with default values',
      operationId: 'getClientGatewayTokensCreate',
    },
  })
  .get('/api/v1/companies', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getCompaniesQuery,
    headers: ApiModel.getCompaniesHeaders,
    response: {
      200: ApiModel.getCompaniesResponse200,
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      429: 'RateLimiterError',
      '5XX': t.Void(),
      default: 'Error',
    },
    detail: {
      tags: ['companies'],
      summary: 'Gets a list of companies',
      description:
        'Lists companies, search and filters allow fine grained lists to be generated.\n\n        Query parameters can be added to performed more fine grained filtering of the companies, these are handled by the CompanyFilters class which defines the methods available',
      operationId: 'getCompanies',
    },
  })
  .post('/api/v1/companies', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ApiModel.storeCompanyQuery,
    headers: ApiModel.storeCompanyHeaders,
    response: {
      200: ApiModel.storeCompanyResponse200,
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      429: 'RateLimiterError',
      '5XX': t.Void(),
      default: 'Error',
    },
    detail: {
      tags: ['companies'],
      summary: 'Adds a company',
      description: 'Adds an company to the system',
      operationId: 'storeCompany',
    },
  })
  .get('/api/v1/companies/create', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getCompaniesCreateQuery,
    headers: ApiModel.getCompaniesCreateHeaders,
    response: {
      200: ApiModel.getCompaniesCreateResponse200,
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      429: 'RateLimiterError',
      '5XX': t.Void(),
      default: 'Error',
    },
    detail: {
      tags: ['companies'],
      summary: 'Gets a new blank company object',
      description: 'Returns a blank object with default values',
      operationId: 'getCompaniesCreate',
    },
  })
  .get('/api/v1/companies/:company', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: ApiModel.showCompanyParams,
    query: ApiModel.showCompanyQuery,
    headers: ApiModel.showCompanyHeaders,
    response: {
      200: ApiModel.showCompanyResponse200,
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      429: 'RateLimiterError',
      '5XX': t.Void(),
      default: 'Error',
    },
    detail: {
      tags: ['companies'],
      summary: 'Shows an company',
      description: 'Displays an company by id',
      operationId: 'showCompany',
    },
  })
  .put('/api/v1/companies/:company', ({ params, query, headers, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.updateCompanyParams,
    query: ApiModel.updateCompanyQuery,
    headers: ApiModel.updateCompanyHeaders,
    body: 'CompanyRequest',
    response: {
      200: ApiModel.updateCompanyResponse200,
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      429: 'RateLimiterError',
      '5XX': t.Void(),
      default: 'Error',
    },
    detail: {
      tags: ['companies'],
      summary: 'Updates an company',
      description: 'Handles the updating of an company by id',
      operationId: 'updateCompany',
    },
  })
  .delete('/api/v1/companies/:company', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteCompanyParams,
    query: ApiModel.deleteCompanyQuery,
    headers: ApiModel.deleteCompanyHeaders,
    response: {
      200: ApiModel.deleteCompanyResponse200,
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      429: 'RateLimiterError',
      '5XX': t.Void(),
      default: 'Error',
    },
    detail: {
      tags: ['companies'],
      summary: 'Deletes a company',
      description: 'Handles the deletion of an company by id',
      operationId: 'deleteCompany',
    },
  })
  .get('/api/v1/companies/:company/edit', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: ApiModel.editCompanyParams,
    query: ApiModel.editCompanyQuery,
    headers: ApiModel.editCompanyHeaders,
    response: {
      200: ApiModel.editCompanyResponse200,
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      429: 'RateLimiterError',
      '5XX': t.Void(),
      default: 'Error',
    },
    detail: {
      tags: ['companies'],
      summary: 'Shows an company for editting',
      description: 'Displays an company by id',
      operationId: 'editCompany',
    },
  })
  .post('/api/v1/companies/:company/upload', ({ params, query, headers, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.uploadCompaniesParams,
    query: ApiModel.uploadCompaniesQuery,
    headers: ApiModel.uploadCompaniesHeaders,
    body: ApiModel.uploadCompaniesBody,
    response: {
      200: ApiModel.uploadCompaniesResponse200,
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      429: 'RateLimiterError',
      '5XX': t.Void(),
      default: 'Error',
    },
    detail: {
      tags: ['companies'],
      summary: 'Uploads a document to a company',
      description: 'Handles the uploading of a document to a company',
      operationId: 'uploadCompanies',
    },
  })
  .post('/api/v1/companies/:company/default', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: ApiModel.setDefaultCompanyParams,
    query: ApiModel.setDefaultCompanyQuery,
    headers: ApiModel.setDefaultCompanyHeaders,
    response: {
      200: ApiModel.setDefaultCompanyResponse200,
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      429: 'RateLimiterError',
      '5XX': t.Void(),
      default: 'Error',
    },
    detail: {
      tags: ['companies'],
      summary: 'Sets the company as the default company.',
      description: 'Sets the company as the default company.',
      operationId: 'setDefaultCompany',
    },
  })
  .post('/api/v1/companies/current', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ApiModel.showCurrentCompanyQuery,
    headers: ApiModel.showCurrentCompanyHeaders,
    response: {
      200: ApiModel.showCurrentCompanyResponse200,
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      429: 'RateLimiterError',
      '5XX': t.Void(),
      default: 'Error',
    },
    detail: {
      tags: ['companies'],
      summary: 'Returns the current comapny',
      description: 'Returns the current company based on the API token passed in',
      operationId: 'showCurrentCompany',
    },
  })
  .get('/api/v1/company_gateways', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getCompanyGatewaysQuery,
    headers: ApiModel.getCompanyGatewaysHeaders,
    response: {
      200: ApiModel.getCompanyGatewaysResponse200,
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      429: 'RateLimiterError',
      '5XX': t.Void(),
      default: 'Error',
    },
    detail: {
      tags: ['company_gateways'],
      summary: 'Gets a list of company_gateways',
      description:
        'Lists company_gateways, search and filters allow fine grained lists to be generated.\n\n        Query parameters can be added to performed more fine grained filtering of the company_gateways, these are handled by the CompanyGatewayFilters class which defines the methods available',
      operationId: 'getCompanyGateways',
    },
  })
  .post('/api/v1/company_gateways', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: ApiModel.storeCompanyGatewayQuery,
    headers: ApiModel.storeCompanyGatewayHeaders,
    body: 'CompanyGateway',
    response: {
      200: ApiModel.storeCompanyGatewayResponse200,
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      429: 'RateLimiterError',
      '5XX': t.Void(),
      default: 'Error',
    },
    detail: {
      tags: ['company_gateways'],
      summary: 'Adds a CompanyGateway',
      description: 'Adds an CompanyGateway to the system',
      operationId: 'storeCompanyGateway',
    },
  })
  .get('/api/v1/company_gateways/create', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getCompanyGatewaysCreateQuery,
    headers: ApiModel.getCompanyGatewaysCreateHeaders,
    response: {
      200: ApiModel.getCompanyGatewaysCreateResponse200,
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      default: 'Error',
    },
    detail: {
      tags: ['company_gateways'],
      summary: 'Gets a new blank CompanyGateway object',
      description: 'Returns a blank object with default values',
      operationId: 'getCompanyGatewaysCreate',
    },
  })
  .get('/api/v1/company_gateways/:company_gateway', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: ApiModel.showCompanyGatewayParams,
    query: ApiModel.showCompanyGatewayQuery,
    headers: ApiModel.showCompanyGatewayHeaders,
    response: {
      200: ApiModel.showCompanyGatewayResponse200,
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      default: 'Error',
    },
    detail: {
      tags: ['company_gateways'],
      summary: 'Shows an CompanyGateway',
      description: 'Displays an CompanyGateway by id',
      operationId: 'showCompanyGateway',
    },
  })
  .put('/api/v1/company_gateways/:company_gateway', ({ params, query, headers, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.updateCompanyGatewayParams,
    query: ApiModel.updateCompanyGatewayQuery,
    headers: ApiModel.updateCompanyGatewayHeaders,
    body: 'CompanyGateway',
    response: {
      200: ApiModel.updateCompanyGatewayResponse200,
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      default: 'Error',
    },
    detail: {
      tags: ['company_gateways'],
      summary: 'Updates an CompanyGateway',
      description: 'Handles the updating of an CompanyGateway by id',
      operationId: 'updateCompanyGateway',
    },
  })
  .delete('/api/v1/company_gateways/:company_gateway', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteCompanyGatewayParams,
    query: ApiModel.deleteCompanyGatewayQuery,
    headers: ApiModel.deleteCompanyGatewayHeaders,
    response: {
      200: ApiModel.deleteCompanyGatewayResponse200,
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      default: 'Error',
    },
    detail: {
      tags: ['company_gateways'],
      summary: 'Deletes a CompanyGateway',
      description: 'Handles the deletion of an CompanyGateway by id',
      operationId: 'deleteCompanyGateway',
    },
  })
  .get('/api/v1/company_gateways/:company_gateway/edit', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: ApiModel.editCompanyGatewayParams,
    query: ApiModel.editCompanyGatewayQuery,
    headers: ApiModel.editCompanyGatewayHeaders,
    response: {
      200: ApiModel.editCompanyGatewayResponse200,
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      default: 'Error',
    },
    detail: {
      tags: ['company_gateways'],
      summary: 'Shows an CompanyGateway for editting',
      description: 'Displays an CompanyGateway by id',
      operationId: 'editCompanyGateway',
    },
  })
  .post('/api/v1/company_gateways/bulk', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: ApiModel.bulkCompanyGatewaysQuery,
    headers: ApiModel.bulkCompanyGatewaysHeaders,
    body: 'GenericBulkAction',
    response: {
      200: ApiModel.bulkCompanyGatewaysResponse200,
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      default: 'Error',
    },
    detail: {
      tags: ['company_gateways'],
      summary: 'Performs bulk actions on an array of company_gateways',
      operationId: 'bulkCompanyGateways',
    },
  })
  .get('/api/v1/company_ledger', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getCompanyLedgerQuery,
    headers: ApiModel.getCompanyLedgerHeaders,
    response: {
      200: ApiModel.getCompanyLedgerResponse200,
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      default: 'Error',
    },
    detail: {
      tags: ['company_ledger'],
      summary: 'Gets a list of company_ledger',
      description: 'Lists the company_ledger.',
      operationId: 'getCompanyLedger',
    },
  })
  .post('/api/v1/connected_account', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ApiModel.postConnectedAccountQuery,
    headers: ApiModel.postConnectedAccountHeaders,
    response: {
      200: 'User',
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      default: 'Error',
    },
    detail: {
      tags: ['connected_account'],
      summary: 'Connect an oauth user to an existing user',
      description: 'Refreshes the dataset',
      operationId: 'postConnectedAccount',
    },
  })
  .get('/api/v1/designs', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getDesignsQuery,
    headers: ApiModel.getDesignsHeaders,
    response: {
      200: ApiModel.getDesignsResponse200,
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      default: 'Error',
    },
    detail: {
      tags: ['designs'],
      summary: 'Gets a list of designs',
      description: 'Lists designs',
      operationId: 'getDesigns',
    },
  })
  .post('/api/v1/designs', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: ApiModel.storeDesignQuery,
    headers: ApiModel.storeDesignHeaders,
    body: 'Design',
    response: {
      200: ApiModel.storeDesignResponse200,
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      default: 'Error',
    },
    detail: {
      tags: ['designs'],
      summary: 'Adds a design',
      description: 'Adds an design to a company',
      operationId: 'storeDesign',
    },
  })
  .get('/api/v1/designs/:id', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: ApiModel.showDesignParams,
    query: ApiModel.showDesignQuery,
    headers: ApiModel.showDesignHeaders,
    response: {
      200: ApiModel.showDesignResponse200,
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      default: 'Error',
    },
    detail: {
      tags: ['designs'],
      summary: 'Shows a design',
      description: 'Displays a design by id',
      operationId: 'showDesign',
    },
  })
  .put('/api/v1/designs/:id', ({ params, query, headers, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.updateDesignParams,
    query: ApiModel.updateDesignQuery,
    headers: ApiModel.updateDesignHeaders,
    body: 'Design',
    response: {
      200: ApiModel.updateDesignResponse200,
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      default: 'Error',
    },
    detail: {
      tags: ['designs'],
      summary: 'Updates a design',
      description: 'Handles the updating of a design by id',
      operationId: 'updateDesign',
    },
  })
  .delete('/api/v1/designs/:id', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteDesignParams,
    query: ApiModel.deleteDesignQuery,
    headers: ApiModel.deleteDesignHeaders,
    response: {
      200: ApiModel.deleteDesignResponse200,
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      default: 'Error',
    },
    detail: {
      tags: ['designs'],
      summary: 'Deletes a design',
      description: 'Handles the deletion of a design by id',
      operationId: 'deleteDesign',
    },
  })
  .get('/api/v1/designs/:id/edit', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: ApiModel.editDesignParams,
    query: ApiModel.editDesignQuery,
    headers: ApiModel.editDesignHeaders,
    response: {
      200: ApiModel.editDesignResponse200,
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      default: 'Error',
    },
    detail: {
      tags: ['designs'],
      summary: 'Shows a design for editting',
      description: 'Displays a design by id',
      operationId: 'editDesign',
    },
  })
  .get('/api/v1/designs/create', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getDesignsCreateQuery,
    headers: ApiModel.getDesignsCreateHeaders,
    response: {
      200: ApiModel.getDesignsCreateResponse200,
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      default: 'Error',
    },
    detail: {
      tags: ['designs'],
      summary: 'Gets a new blank design object',
      description: 'Returns a blank object with default values',
      operationId: 'getDesignsCreate',
    },
  })
  .post('/api/v1/designs/bulk', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: ApiModel.bulkDesignsQuery,
    headers: ApiModel.bulkDesignsHeaders,
    body: 'GenericBulkAction',
    response: {
      200: ApiModel.bulkDesignsResponse200,
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      default: 'Error',
    },
    detail: {
      tags: ['designs'],
      summary: 'Performs bulk actions on an array of designs',
      operationId: 'bulkDesigns',
    },
  })
  .get('/api/v1/documents', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getDocumentsQuery,
    headers: ApiModel.getDocumentsHeaders,
    response: {
      200: ApiModel.getDocumentsResponse200,
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      default: 'Error',
    },
    detail: {
      tags: ['documents'],
      summary: 'Gets a list of documents',
      description:
        'Lists documents, search and filters allow fine grained lists to be generated.\n\n    Query parameters can be added to performed more fine grained filtering of the documents, these are handled by the DocumentsFilters class which defines the methods available',
      operationId: 'getDocuments',
    },
  })
  .post('/api/v1/emails', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.sendEmailTemplateHeaders,
    body: ApiModel.sendEmailTemplateBody,
    response: {
      200: ApiModel.sendEmailTemplateResponse200,
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      default: 'Error',
    },
    detail: {
      tags: ['emails'],
      summary: 'Sends an email for an entity',
      description: 'Sends an email for an entity',
      operationId: 'sendEmailTemplate',
    },
  })
  .get('/api/v1/expense_categories', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getExpenseCategorysQuery,
    response: {
      200: ApiModel.getExpenseCategorysResponse200,
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      default: 'Error',
    },
    detail: {
      tags: ['expense_categories'],
      summary: 'Gets a list of expense_categories',
      description: 'Lists tax rates',
      operationId: 'getExpenseCategorys',
    },
  })
  .post('/api/v1/expense_categories', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: ApiModel.storeExpenseCategoryQuery,
    headers: ApiModel.storeExpenseCategoryHeaders,
    body: 'ExpenseCategory',
    response: {
      200: ApiModel.storeExpenseCategoryResponse200,
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      default: 'Error',
    },
    detail: {
      tags: ['expense_categories'],
      summary: 'Adds a expense category',
      description: 'Adds an expense category to the system',
      operationId: 'storeExpenseCategory',
    },
  })
  .get('/api/v1/expense_categories/create', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.getExpenseCategoryCreateHeaders,
    response: {
      200: ApiModel.getExpenseCategoryCreateResponse200,
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      default: 'Error',
    },
    detail: {
      tags: ['expense_categories'],
      summary: 'Gets a new blank Expens Category object',
      description: 'Returns a blank object with default values',
      operationId: 'getExpenseCategoryCreate',
    },
  })
  .get('/api/v1/expense_categories/:id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ApiModel.showExpenseCategoryParams,
    headers: ApiModel.showExpenseCategoryHeaders,
    response: {
      200: ApiModel.showExpenseCategoryResponse200,
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      default: 'Error',
    },
    detail: {
      tags: ['expense_categories'],
      summary: 'Shows a Expens Category',
      description: 'Displays an ExpenseCategory by id',
      operationId: 'showExpenseCategory',
    },
  })
  .put('/api/v1/expense_categories/:id', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.updateExpenseCategoryParams,
    headers: ApiModel.updateExpenseCategoryHeaders,
    body: 'ExpenseCategory',
    response: {
      200: ApiModel.updateExpenseCategoryResponse200,
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      default: 'Error',
    },
    detail: {
      tags: ['expense_categories'],
      summary: 'Updates a tax rate',
      description: 'Handles the updating of a tax rate by id',
      operationId: 'updateExpenseCategory',
    },
  })
  .delete('/api/v1/expense_categories/:id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteExpenseCategoryParams,
    headers: ApiModel.deleteExpenseCategoryHeaders,
    response: {
      200: ApiModel.deleteExpenseCategoryResponse200,
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      default: 'Error',
    },
    detail: {
      tags: ['expense_categories'],
      summary: 'Deletes a ExpenseCategory',
      description: 'Handles the deletion of an ExpenseCategory by id',
      operationId: 'deleteExpenseCategory',
    },
  })
  .get('/api/v1/expense_categories/:id/edit', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ApiModel.editExpenseCategoryParams,
    headers: ApiModel.editExpenseCategoryHeaders,
    response: {
      200: ApiModel.editExpenseCategoryResponse200,
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      default: 'Error',
    },
    detail: {
      tags: ['expense_categories'],
      summary: 'Shows a Expens Category for editting',
      description: 'Displays a Expens Category by id',
      operationId: 'editExpenseCategory',
    },
  })
  .post('/api/v1/expense_categories/bulk', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: ApiModel.bulkExpenseCategorysQuery,
    headers: ApiModel.bulkExpenseCategorysHeaders,
    body: 'GenericBulkAction',
    response: {
      200: ApiModel.bulkExpenseCategorysResponse200,
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      default: 'Error',
    },
    detail: {
      tags: ['expense_categories'],
      summary: 'Performs bulk actions on an array of ExpenseCategorys',
      operationId: 'bulkExpenseCategorys',
    },
  })
  .get('/api/v1/expenses', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getExpensesQuery,
    headers: ApiModel.getExpensesHeaders,
    response: {
      200: ApiModel.getExpensesResponse200,
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      default: 'Error',
    },
    detail: {
      tags: ['expenses'],
      summary: 'Gets a list of expenses',
      description:
        'Lists expenses, search and filters allow fine grained lists to be generated.\n\n    Query parameters can be added to performed more fine grained filtering of the expenses, these are handled by the ExpenseFilters class which defines the methods available',
      operationId: 'getExpenses',
    },
  })
  .post('/api/v1/expenses', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: ApiModel.storeExpenseQuery,
    headers: ApiModel.storeExpenseHeaders,
    body: 'ExpenseRequest',
    response: {
      200: ApiModel.storeExpenseResponse200,
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      default: 'Error',
    },
    detail: {
      tags: ['expenses'],
      summary: 'Adds an expense',
      description: 'Adds a expense to a company',
      operationId: 'storeExpense',
    },
  })
  .get('/api/v1/expenses/:id', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: ApiModel.showExpenseParams,
    query: ApiModel.showExpenseQuery,
    headers: ApiModel.showExpenseHeaders,
    response: {
      200: ApiModel.showExpenseResponse200,
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      default: 'Error',
    },
    detail: {
      tags: ['expenses'],
      summary: 'Shows a expense',
      description: 'Displays a expense by id',
      operationId: 'showExpense',
    },
  })
  .put('/api/v1/expenses/:id', ({ params, query, headers, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.updateExpenseParams,
    query: ApiModel.updateExpenseQuery,
    headers: ApiModel.updateExpenseHeaders,
    body: 'ExpenseRequest',
    response: {
      200: ApiModel.updateExpenseResponse200,
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      default: 'Error',
    },
    detail: {
      tags: ['expenses'],
      summary: 'Updates a expense',
      description: 'Handles the updating of a expense by id',
      operationId: 'updateExpense',
    },
  })
  .delete('/api/v1/expenses/:id', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteExpenseParams,
    query: ApiModel.deleteExpenseQuery,
    headers: ApiModel.deleteExpenseHeaders,
    response: {
      200: ApiModel.deleteExpenseResponse200,
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      default: 'Error',
    },
    detail: {
      tags: ['expenses'],
      summary: 'Deletes a expense',
      description: 'Handles the deletion of a expense by id',
      operationId: 'deleteExpense',
    },
  })
  .get('/api/v1/expenses/:id/edit', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: ApiModel.editExpenseParams,
    query: ApiModel.editExpenseQuery,
    headers: ApiModel.editExpenseHeaders,
    response: {
      200: ApiModel.editExpenseResponse200,
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      default: 'Error',
    },
    detail: {
      tags: ['expenses'],
      summary: 'Shows a expense for editing',
      description: 'Displays a client by id',
      operationId: 'editExpense',
    },
  })
  .get('/api/v1/expenses/create', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getExpensesCreateQuery,
    headers: ApiModel.getExpensesCreateHeaders,
    response: {
      200: ApiModel.getExpensesCreateResponse200,
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      default: 'Error',
    },
    detail: {
      tags: ['expenses'],
      summary: 'Gets a new blank expense object',
      description: 'Returns a blank object with default values',
      operationId: 'getExpensesCreate',
    },
  })
  .post('/api/v1/expenses/bulk', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: ApiModel.bulkExpensesQuery,
    headers: ApiModel.bulkExpensesHeaders,
    body: 'GenericBulkAction',
    response: {
      200: ApiModel.bulkExpensesResponse200,
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      default: 'Error',
    },
    detail: {
      tags: ['expenses'],
      summary: 'Performs bulk actions on an array of expenses',
      operationId: 'bulkExpenses',
    },
  })
  .post('/api/v1/expenses/:id/upload', ({ params, query, headers, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.uploadExpenseParams,
    query: ApiModel.uploadExpenseQuery,
    headers: ApiModel.uploadExpenseHeaders,
    body: ApiModel.uploadExpenseBody,
    response: {
      200: ApiModel.uploadExpenseResponse200,
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      default: 'Error',
    },
    detail: {
      tags: ['expense'],
      summary: 'Uploads a document to a expense',
      description: 'Handles the uploading of a document to a expense',
      operationId: 'uploadExpense',
    },
  })
  .post('/api/v1/export', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.getExportHeaders,
    response: {
      200: ApiModel.getExportResponse200,
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      default: 'Error',
    },
    detail: {
      tags: ['export'],
      summary: 'Export data from the system',
      description: 'Export data from the system',
      operationId: 'getExport',
    },
  })
  .get('/api/v1/group_settings', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getGroupSettingsQuery,
    headers: ApiModel.getGroupSettingsHeaders,
    response: {
      200: ApiModel.getGroupSettingsResponse200,
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      default: 'Error',
    },
    detail: {
      tags: ['group_settings'],
      summary: 'Gets a list of group_settings',
      description:
        'Lists group_settings, search and filters allow fine grained lists to be generated.\n\n        Query parameters can be added to performed more fine grained filtering of the group_settings, these are handled by the GroupSettingFilters class which defines the methods available',
      operationId: 'getGroupSettings',
    },
  })
  .post('/api/v1/group_settings', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: ApiModel.storeGroupSettingQuery,
    headers: ApiModel.storeGroupSettingHeaders,
    body: 'GroupSetting',
    response: {
      200: ApiModel.storeGroupSettingResponse200,
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      default: 'Error',
    },
    detail: {
      tags: ['group_settings'],
      summary: 'Adds a GroupSetting',
      description: 'Adds an GroupSetting to the system',
      operationId: 'storeGroupSetting',
    },
  })
  .get('/api/v1/group_settings/create', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getGroupSettingsCreateQuery,
    headers: ApiModel.getGroupSettingsCreateHeaders,
    response: {
      200: ApiModel.getGroupSettingsCreateResponse200,
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      default: 'Error',
    },
    detail: {
      tags: ['group_settings'],
      summary: 'Gets a new blank GroupSetting object',
      description: 'Returns a blank object with default values',
      operationId: 'getGroupSettingsCreate',
    },
  })
  .get('/api/v1/group_settings/:id', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: ApiModel.showGroupSettingParams,
    query: ApiModel.showGroupSettingQuery,
    headers: ApiModel.showGroupSettingHeaders,
    response: {
      200: ApiModel.showGroupSettingResponse200,
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      default: 'Error',
    },
    detail: {
      tags: ['group_settings'],
      summary: 'Shows an GroupSetting',
      description: 'Displays an GroupSetting by id',
      operationId: 'showGroupSetting',
    },
  })
  .put('/api/v1/group_settings/:id', ({ params, query, headers, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.updateGroupSettingParams,
    query: ApiModel.updateGroupSettingQuery,
    headers: ApiModel.updateGroupSettingHeaders,
    body: 'GroupSetting',
    response: {
      200: ApiModel.updateGroupSettingResponse200,
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      default: 'Error',
    },
    detail: {
      tags: ['group_settings'],
      summary: 'Updates an GroupSetting',
      description: 'Handles the updating of an GroupSetting by id',
      operationId: 'updateGroupSetting',
    },
  })
  .delete('/api/v1/group_settings/:id', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteGroupSettingParams,
    query: ApiModel.deleteGroupSettingQuery,
    headers: ApiModel.deleteGroupSettingHeaders,
    response: {
      200: ApiModel.deleteGroupSettingResponse200,
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      default: 'Error',
    },
    detail: {
      tags: ['group_settings'],
      summary: 'Deletes a GroupSetting',
      description: 'Handles the deletion of an GroupSetting by id',
      operationId: 'deleteGroupSetting',
    },
  })
  .get('/api/v1/group_settings/:id/edit', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: ApiModel.editGroupSettingParams,
    query: ApiModel.editGroupSettingQuery,
    headers: ApiModel.editGroupSettingHeaders,
    response: {
      200: ApiModel.editGroupSettingResponse200,
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      default: 'Error',
    },
    detail: {
      tags: ['group_settings'],
      summary: 'Shows an GroupSetting for editting',
      description: 'Displays an GroupSetting by id',
      operationId: 'editGroupSetting',
    },
  })
  .post('/api/v1/group_settings/bulk', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: ApiModel.bulkGroupSettingsQuery,
    headers: ApiModel.bulkGroupSettingsHeaders,
    body: 'GenericBulkAction',
    response: {
      200: ApiModel.bulkGroupSettingsResponse200,
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      default: 'Error',
    },
    detail: {
      tags: ['group_settings'],
      summary: 'Performs bulk actions on an array of group_settings',
      operationId: 'bulkGroupSettings',
    },
  })
  .post('/api/v1/group_settings/:id/upload', ({ params, query, headers, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.uploadGroupSettingParams,
    query: ApiModel.uploadGroupSettingQuery,
    headers: ApiModel.uploadGroupSettingHeaders,
    body: ApiModel.uploadGroupSettingBody,
    response: {
      200: ApiModel.uploadGroupSettingResponse200,
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      default: 'Error',
    },
    detail: {
      tags: ['group_settings'],
      summary: 'Uploads a document to a group setting',
      description: 'Handles the uploading of a document to a group setting',
      operationId: 'uploadGroupSetting',
    },
  })
  .post('/api/v1/preimport', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: ApiModel.preimportQuery,
    headers: ApiModel.preimportHeaders,
    body: ApiModel.preimportBody,
    response: {
      200: ApiModel.preimportResponse200,
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      default: 'Error',
    },
    detail: {
      tags: ['imports'],
      summary: 'Pre Import CSV data',
      description:
        "The preimport endpoint is the first step when importing CSV data into Invoice Ninja. It validates your file(s) and returns the column headers found in each CSV, allowing you to map them to system fields before performing the actual import.\n\n**How it works**\n\n1. Set `import_type` to indicate the entity type (e.g. `invoice`, `quote`, `client`, `product`, `payment`, `vendor`, `expense`).\n2. Attach one or more CSV files using the `files[]` parameter, keyed by entity type:\n   - `files[invoice]` — invoice records\n   - `files[client]` — client records\n   - `files[product]` — product records\n   - `files[payment]` — payment records\n   - `files[vendor]` — vendor records\n   - `files[expense]` — expense records\n3. The response returns the detected column headers for each uploaded file so you can build a field mapping for the subsequent `/api/v1/import` call.\n\nYou may upload multiple entity files in a single request. Only include the entity types relevant to your import.\n\n**Example**\n\n```bash\ncurl -X POST 'https://invoiceninja.com/api/v1/preimport' \\\n  -H 'X-API-TOKEN: YOUR_API_TOKEN_HERE' \\\n  -H 'Accept: application/json' \\\n  -F 'import_type=invoice' \\\n  -F 'files[invoice]=@invoices.csv' \\\n  -F 'files[client]=@clients.csv'\n```\n",
      operationId: 'preimport',
    },
  })
  .post('/api/v1/import', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: ApiModel.postImportQuery,
    headers: ApiModel.postImportHeaders,
    body: ApiModel.postImportBody,
    response: {
      200: ApiModel.postImportResponse200,
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      default: 'Error',
    },
    detail: {
      tags: ['imports'],
      summary: 'Import CSV data',
      description:
        'The import endpoint executes the actual data import. Call this after `/api/v1/preimport` has returned the file hash, available fields, and column headers.\n\nUsing the data from the preimport response, construct a `column_map` that tells the system how each CSV column maps to a system field. The import runs asynchronously — you will receive an email notification once it completes.\n\n**Request body**\n\n- **hash** — The unique file reference returned by `/api/v1/preimport`.\n- **import_type** — The source format (e.g. `csv`, `freshbooks`, `invoice2go`, `invoicely`).\n- **skip_header** — Set to `true` to skip the first row of the CSV (the header row).\n- **column_map** — An object keyed by entity type (e.g. `invoice`, `client`). Each entity contains:\n  - **mapping** — An object where each key is the CSV column index (as a string) and each value is the target system field from the `available` array, or an empty string `""` to skip that column.\n\n---\n\n### Available mapping fields\n\nEach mapping value uses the format `entity.property`. The tables below list every available field per entity type.\n\n### Data Matching:\n\n#### Client Matching:\n  Matching a record to a client is performed by using the clients email address (first) or the clients (exact) name. If no match is found, a new client is created.\n\n#### Multi line item invoice/quote/credits/recurring invoice Matching:\n  If you need to import multiple line items into an invoice (other other entity) you will want to assign the same (unique) invoice number to each row in the csv file, the system will group together lines where the invoice number is the same and create line items for each row.\n\n#### Invoice fields (`files[invoice]`)\n\n| Field | Description |\n|---|---|\n| `invoice.number` | Invoice number |\n| `invoice.user_id` | Assigned user |\n| `invoice.amount` | Invoice amount |\n| `invoice.balance` | Outstanding balance |\n| `invoice.discount` | Discount value |\n| `invoice.po_number` | Purchase order number |\n| `invoice.date` | Invoice date |\n| `invoice.due_date` | Due date |\n| `invoice.terms` | Invoice terms |\n| `invoice.status` | Invoice status |\n| `invoice.public_notes` | Public notes (visible to client) |\n| `invoice.is_sent` | Whether the invoice has been sent |\n| `invoice.private_notes` | Private notes (internal only) |\n| `invoice.uses_inclusive_taxes` | Whether tax amounts are inclusive |\n| `invoice.tax_name1` | Tax name (tier 1) |\n| `invoice.tax_rate1` | Tax rate (tier 1) |\n| `invoice.tax_name2` | Tax name (tier 2) |\n| `invoice.tax_rate2` | Tax rate (tier 2) |\n| `invoice.tax_name3` | Tax name (tier 3) |\n| `invoice.tax_rate3` | Tax rate (tier 3) |\n| `invoice.is_amount_discount` | Whether discount is a fixed amount |\n| `invoice.footer` | Invoice footer |\n| `invoice.partial` | Partial/deposit amount |\n| `invoice.partial_due_date` | Partial payment due date |\n| `invoice.custom_value1` | Custom field 1 |\n| `invoice.custom_value2` | Custom field 2 |\n| `invoice.custom_value3` | Custom field 3 |\n| `invoice.custom_value4` | Custom field 4 |\n| `invoice.custom_surcharge1` | Custom surcharge 1 |\n| `invoice.custom_surcharge2` | Custom surcharge 2 |\n| `invoice.custom_surcharge3` | Custom surcharge 3 |\n| `invoice.custom_surcharge4` | Custom surcharge 4 |\n| `invoice.exchange_rate` | Currency exchange rate |\n| `client.name` | Client name |\n| `client.email` | Client email |\n| `payment.date` | Payment date |\n| `payment.amount` | Payment amount |\n| `payment.transaction_reference` | Payment transaction reference |\n| `item.quantity` | Line item quantity |\n| `item.cost` | Line item unit cost |\n| `item.product_key` | Line item product key |\n| `item.notes` | Line item description |\n| `item.discount` | Line item discount |\n| `item.is_amount_discount` | Whether line item discount is a fixed amount |\n| `item.tax_name1` | Line item tax name (tier 1) |\n| `item.tax_rate1` | Line item tax rate (tier 1) |\n| `item.tax_name2` | Line item tax name (tier 2) |\n| `item.tax_rate2` | Line item tax rate (tier 2) |\n| `item.tax_name3` | Line item tax name (tier 3) |\n| `item.tax_rate3` | Line item tax rate (tier 3) |\n| `item.custom_value1` | Line item custom field 1 |\n| `item.custom_value2` | Line item custom field 2 |\n| `item.custom_value3` | Line item custom field 3 |\n| `item.custom_value4` | Line item custom field 4 |\n| `item.type_id` | Line item type |\n\n#### Client fields (`files[client]`)\n\n| Field | Description |\n|---|---|\n| `client.name` | Client name |\n| `client.user_id` | Assigned user |\n| `client.balance` | Account balance |\n| `client.paid_to_date` | Total paid to date |\n| `client.currency_id` | Currency |\n| `client.website` | Website URL |\n| `client.private_notes` | Private notes |\n| `client.industry_id` | Industry |\n| `client.size_id` | Company size |\n| `client.address1` | Address line 1 |\n| `client.address2` | Address line 2 |\n| `client.city` | City |\n| `client.state` | State/province |\n| `client.postal_code` | Postal code |\n| `client.country_id` | Country |\n| `client.custom_value1` | Custom field 1 |\n| `client.custom_value2` | Custom field 2 |\n| `client.custom_value3` | Custom field 3 |\n| `client.custom_value4` | Custom field 4 |\n| `client.shipping_address1` | Shipping address line 1 |\n| `client.shipping_address2` | Shipping address line 2 |\n| `client.shipping_city` | Shipping city |\n| `client.shipping_state` | Shipping state/province |\n| `client.shipping_postal_code` | Shipping postal code |\n| `client.shipping_country_id` | Shipping country |\n| `client.payment_terms` | Default payment terms |\n| `client.vat_number` | VAT/tax number |\n| `client.id_number` | ID number |\n| `client.public_notes` | Public notes |\n| `client.phone` | Phone number |\n| `contact.first_name` | Contact first name |\n| `contact.last_name` | Contact last name |\n| `contact.email` | Contact email |\n| `contact.phone` | Contact phone |\n| `contact.custom_value1` | Contact custom field 1 |\n| `contact.custom_value2` | Contact custom field 2 |\n| `contact.custom_value3` | Contact custom field 3 |\n| `contact.custom_value4` | Contact custom field 4 |\n\n#### Product fields (`files[product]`)\n\n| Field | Description |\n|---|---|\n| `product.product_key` | Product key/name |\n| `product.notes` | Product description |\n| `product.cost` | Product cost |\n| `product.price` | Product price |\n| `product.quantity` | Default quantity |\n| `product.tax_name1` | Tax name (tier 1) |\n| `product.tax_rate1` | Tax rate (tier 1) |\n| `product.tax_name2` | Tax name (tier 2) |\n| `product.tax_rate2` | Tax rate (tier 2) |\n| `product.tax_name3` | Tax name (tier 3) |\n| `product.tax_rate3` | Tax rate (tier 3) |\n| `product.custom_value1` | Custom field 1 |\n| `product.custom_value2` | Custom field 2 |\n| `product.custom_value3` | Custom field 3 |\n| `product.custom_value4` | Custom field 4 |\n| `product.image_url` | Product image URL |\n| `product.in_stock_quantity` | In-stock quantity |\n| `product.tax_category` | Tax category |\n| `product.max_quantity` | Maximum quantity |\n\n#### Payment fields (`files[payment]`)\n\n| Field | Description |\n|---|---|\n| `payment.number` | Payment number |\n| `payment.user_id` | Assigned user |\n| `payment.amount` | Payment amount |\n| `payment.refunded` | Refunded amount |\n| `payment.applied` | Applied amount |\n| `payment.transaction_reference` | Transaction reference |\n| `payment.private_notes` | Private notes |\n| `payment.custom_value1` | Custom field 1 |\n| `payment.custom_value2` | Custom field 2 |\n| `payment.custom_value3` | Custom field 3 |\n| `payment.custom_value4` | Custom field 4 |\n| `payment.client_id` | Client |\n| `payment.invoice_number` | Invoice number |\n| `payment.date` | Payment date |\n| `payment.method` | Payment method |\n\n#### Vendor fields (`files[vendor]`)\n\n| Field | Description |\n|---|---|\n| `vendor.name` | Vendor name |\n| `vendor.phone` | Phone number |\n| `vendor.id_number` | ID number |\n| `vendor.vat_number` | VAT/tax number |\n| `vendor.website` | Website URL |\n| `vendor.first_name` | First name |\n| `vendor.last_name` | Last name |\n| `vendor.email` | Email address |\n| `vendor.currency_id` | Currency |\n| `vendor.public_notes` | Public notes |\n| `vendor.private_notes` | Private notes |\n| `vendor.address1` | Address line 1 |\n| `vendor.address2` | Address line 2 |\n| `vendor.city` | City |\n| `vendor.state` | State/province |\n| `vendor.postal_code` | Postal code |\n| `vendor.country_id` | Country |\n| `vendor.custom_value1` | Custom field 1 |\n| `vendor.custom_value2` | Custom field 2 |\n| `vendor.custom_value3` | Custom field 3 |\n| `vendor.custom_value4` | Custom field 4 |\n| `contact.first_name` | Contact first name |\n| `contact.last_name` | Contact last name |\n| `contact.email` | Contact email |\n| `contact.phone` | Contact phone |\n| `contact.custom_value1` | Contact custom field 1 |\n| `contact.custom_value2` | Contact custom field 2 |\n| `contact.custom_value3` | Contact custom field 3 |\n| `contact.custom_value4` | Contact custom field 4 |\n\n#### Expense fields (`files[expense]`)\n\n| Field | Description |\n|---|---|\n| `expense.vendor` | Vendor name |\n| `expense.client` | Client name |\n| `expense.project` | Project name |\n| `expense.category` | Expense category |\n| `expense.amount` | Expense amount |\n| `expense.currency` | Currency |\n| `expense.date` | Expense date |\n| `expense.payment_type` | Payment type |\n| `expense.payment_date` | Payment date |\n| `expense.transaction_reference` | Transaction reference |\n| `expense.public_notes` | Public notes |\n| `expense.private_notes` | Private notes |\n| `expense.tax_name1` | Tax name (tier 1) |\n| `expense.tax_rate1` | Tax rate (tier 1) |\n| `expense.tax_name2` | Tax name (tier 2) |\n| `expense.tax_rate2` | Tax rate (tier 2) |\n| `expense.tax_name3` | Tax name (tier 3) |\n| `expense.tax_rate3` | Tax rate (tier 3) |\n| `expense.uses_inclusive_taxes` | Whether tax amounts are inclusive |\n| `expense.custom_value1` | Custom field 1 |\n| `expense.custom_value2` | Custom field 2 |\n| `expense.custom_value3` | Custom field 3 |\n| `expense.custom_value4` | Custom field 4 |\n\n#### Quote fields (`files[quote]`)\n\n| Field | Description |\n|---|---|\n| `quote.number` | Quote number |\n| `quote.user_id` | Assigned user |\n| `quote.amount` | Quote amount |\n| `quote.balance` | Outstanding balance |\n| `quote.discount` | Discount value |\n| `quote.po_number` | Purchase order number |\n| `quote.date` | Quote date |\n| `quote.due_date` | Valid until date |\n| `quote.terms` | Quote terms |\n| `quote.status` | Quote status |\n| `quote.public_notes` | Public notes |\n| `quote.is_sent` | Whether the quote has been sent |\n| `quote.private_notes` | Private notes |\n| `quote.uses_inclusive_taxes` | Whether tax amounts are inclusive |\n| `quote.tax_name1` | Tax name (tier 1) |\n| `quote.tax_rate1` | Tax rate (tier 1) |\n| `quote.tax_name2` | Tax name (tier 2) |\n| `quote.tax_rate2` | Tax rate (tier 2) |\n| `quote.tax_name3` | Tax name (tier 3) |\n| `quote.tax_rate3` | Tax rate (tier 3) |\n| `quote.is_amount_discount` | Whether discount is a fixed amount |\n| `quote.footer` | Quote footer |\n| `quote.partial` | Partial/deposit amount |\n| `quote.partial_due_date` | Partial payment due date |\n| `quote.custom_value1` | Custom field 1 |\n| `quote.custom_value2` | Custom field 2 |\n| `quote.custom_value3` | Custom field 3 |\n| `quote.custom_value4` | Custom field 4 |\n| `quote.custom_surcharge1` | Custom surcharge 1 |\n| `quote.custom_surcharge2` | Custom surcharge 2 |\n| `quote.custom_surcharge3` | Custom surcharge 3 |\n| `quote.custom_surcharge4` | Custom surcharge 4 |\n| `quote.exchange_rate` | Currency exchange rate |\n| `client.name` | Client name |\n| `client.email` | Client email |\n| `payment.date` | Payment date |\n| `payment.amount` | Payment amount |\n| `payment.transaction_reference` | Transaction reference |\n| `item.*` | Same line item fields as invoices |\n\n#### Recurring invoice fields (`files[recurring_invoice]`)\n\nSupports all invoice fields above, plus:\n\n| Field | Description |\n|---|---|\n| `invoice.frequency_id` | Recurrence frequency |\n| `invoice.remaining_cycles` | Remaining billing cycles |\n| `invoice.auto_bill` | Auto-bill setting |\n| `invoice.next_send_date` | Next send date (replaces `invoice.date`) |\n\n#### Task fields (`files[task]`)\n\n| Field | Description |\n|---|---|\n| `task.number` | Task number |\n| `task.user_id` | Assigned user |\n| `task.rate` | Hourly rate |\n| `task.description` | Task description |\n| `task.billable` | Whether the task is billable |\n| `task.status` | Task status |\n| `task.start_date` | Start date |\n| `task.end_date` | End date |\n| `task.start_time` | Start time |\n| `task.end_time` | End time |\n| `task.duration` | Duration |\n| `task.custom_value1` | Custom field 1 |\n| `task.custom_value2` | Custom field 2 |\n| `task.custom_value3` | Custom field 3 |\n| `task.custom_value4` | Custom field 4 |\n| `task.notes` | Task notes |\n| `project.name` | Project name |\n| `client.name` | Client name |\n| `client.email` | Client email |\n\n#### Bank transaction fields (`files[bank_transaction]`)\n\n| Field | Description |\n|---|---|\n| `transaction.transaction_id` | Transaction ID |\n| `transaction.amount` | Transaction amount |\n| `transaction.currency` | Currency |\n| `transaction.account_type` | Account type |\n| `transaction.category` | Category |\n| `transaction.category_type` | Category type |\n| `transaction.date` | Transaction date |\n| `transaction.bank_account` | Bank account |\n| `transaction.description` | Description |\n| `transaction.base_type` | Base type |\n| `transaction.payment_type_Credit` | Credit amount |\n| `transaction.payment_type_Debit` | Debit amount |\n| `transaction.participant` | Participant reference |\n| `transaction.participant_name` | Participant name |\n\n---\n\n**Example**\n\n```bash\ncurl -X POST \'https://invoiceninja.com/api/v1/import\' \\\n  -H \'X-API-TOKEN: YOUR_API_TOKEN_HERE\' \\\n  -H \'Content-Type: application/json\' \\\n  -d \'{\n    "hash": "MvKeSwMnhAfgkzdYKgxM5ummxGbLIdNm",\n    "import_type": "csv",\n    "skip_header": true,\n    "column_map": {\n      "invoice": {\n        "mapping": {\n          "0": "client.name",\n          "1": "client.email",\n          "2": "",\n          "3": "invoice.number",\n          "4": "invoice.amount"\n        }\n      }\n    }\n  }\'\n```\n',
      operationId: 'postImport',
    },
  })
  .post('/api/v1/import_json', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.getImportJsonHeaders,
    response: {
      200: t.Void(),
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      default: 'Error',
    },
    detail: {
      tags: ['import'],
      summary: 'Import data from the system',
      description: 'Import data from the system',
      operationId: 'getImportJson',
    },
  })
  .post('/api/v1/confirm_purchase', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ApiModel.confirmApplePurchaseQuery,
    headers: ApiModel.confirmApplePurchaseHeaders,
    response: {
      200: t.Void(),
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      default: 'Error',
    },
    detail: {
      tags: ['postmark'],
      summary: 'Processing webhooks from Apple for in app purchases',
      description: 'Adds an credit to the system',
      operationId: 'confirmApplePurchase',
    },
  })
  .post('/api/v1/process_webhook', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ApiModel.processAppleWebhookQuery,
    headers: ApiModel.processAppleWebhookHeaders,
    response: {
      200: t.Void(),
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      default: 'Error',
    },
    detail: {
      tags: ['postmark'],
      summary: 'Processing event webhooks from Apple for in purchase / subscription status update',
      description: 'Adds an credit to the system',
      operationId: 'processAppleWebhook',
    },
  })
  .post('/api/v1/claim_license', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getClaimLicenseQuery,
    headers: ApiModel.getClaimLicenseHeaders,
    response: {
      200: t.Void(),
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      default: 'Error',
    },
    detail: {
      tags: ['claim_license'],
      summary: 'Attempts to claim a white label license',
      description: 'Attempts to claim a white label license',
      operationId: 'getClaimLicense',
    },
  })
  .post('/api/v1/logout', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getLogoutQuery,
    headers: ApiModel.getLogoutHeaders,
    response: {
      200: ApiModel.getLogoutResponse200,
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      default: 'Error',
    },
    detail: {
      tags: ['logout'],
      summary: 'Logs the user out of their current session',
      description: 'Logs the user out of their current session',
      operationId: 'getLogout',
    },
  })
  .post('/api/v1/companies/purge/:company', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postPurgeCompanyParams,
    headers: ApiModel.postPurgeCompanyHeaders,
    response: {
      200: t.Void(),
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      default: 'Error',
    },
    detail: {
      tags: ['migration'],
      summary: 'Attempts to purge a company record and all its child records',
      description: 'Attempts to purge a company record and all its child records',
      operationId: 'postPurgeCompany',
    },
  })
  .post('/api/v1/companies/purge_save_settings/:company', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postPurgeCompanySaveSettingsParams,
    headers: ApiModel.postPurgeCompanySaveSettingsHeaders,
    response: {
      200: t.Void(),
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      default: 'Error',
    },
    detail: {
      tags: ['migration'],
      summary:
        'Attempts to purge a companies child records but save the company record and its settings',
      description:
        'Attempts to purge a companies child records but save the company record and its settings',
      operationId: 'postPurgeCompanySaveSettings',
    },
  })
  .post('/api/v1/one_time_token', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.postOneTimeTokenHeaders,
    body: ApiModel.postOneTimeTokenBody,
    response: {
      200: ApiModel.postOneTimeTokenResponse200,
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      default: 'Error',
    },
    detail: {
      tags: ['one_time_token'],
      summary: 'Attempts to create a one time token',
      description: 'Attempts to create a one time token',
      operationId: 'postOneTimeToken',
    },
  })
  .get('/api/v1/payment_terms', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getPaymentTermsQuery,
    headers: ApiModel.getPaymentTermsHeaders,
    response: {
      200: ApiModel.getPaymentTermsResponse200,
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      default: 'Error',
    },
    detail: {
      tags: ['payment_terms'],
      summary: 'Gets a list of payment terms',
      description: 'Lists payment terms',
      operationId: 'getPaymentTerms',
    },
  })
  .post('/api/v1/payment_terms', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: ApiModel.storePaymentTermQuery,
    headers: ApiModel.storePaymentTermHeaders,
    body: 'PaymentTerm',
    response: {
      200: ApiModel.storePaymentTermResponse200,
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      default: 'Error',
    },
    detail: {
      tags: ['payment_terms'],
      summary: 'Adds a Payment',
      description: 'Adds a Payment Term to the system',
      operationId: 'storePaymentTerm',
    },
  })
  .get('/api/v1/payment_terms/create', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getPaymentTermsCreateQuery,
    headers: ApiModel.getPaymentTermsCreateHeaders,
    response: {
      200: ApiModel.getPaymentTermsCreateResponse200,
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      default: 'Error',
    },
    detail: {
      tags: ['payment_terms'],
      summary: 'Gets a new blank PaymentTerm object',
      description: 'Returns a blank object with default values',
      operationId: 'getPaymentTermsCreate',
    },
  })
  .get('/api/v1/payment_terms/:id', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: ApiModel.showPaymentTermParams,
    query: ApiModel.showPaymentTermQuery,
    headers: ApiModel.showPaymentTermHeaders,
    response: {
      200: ApiModel.showPaymentTermResponse200,
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      default: 'Error',
    },
    detail: {
      tags: ['payment_terms'],
      summary: 'Shows a Payment Term',
      description: 'Displays an Payment Term by id',
      operationId: 'showPaymentTerm',
    },
  })
  .put('/api/v1/payment_terms/:id', ({ params, query, headers, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.updatePaymentTermParams,
    query: ApiModel.updatePaymentTermQuery,
    headers: ApiModel.updatePaymentTermHeaders,
    body: 'PaymentTerm',
    response: {
      200: ApiModel.updatePaymentTermResponse200,
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      default: 'Error',
    },
    detail: {
      tags: ['payment_terms'],
      summary: 'Updates a Payment Term',
      description: 'Handles the updating of an Payment Termby id',
      operationId: 'updatePaymentTerm',
    },
  })
  .delete('/api/v1/payment_terms/:id', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deletePaymentTermParams,
    query: ApiModel.deletePaymentTermQuery,
    headers: ApiModel.deletePaymentTermHeaders,
    response: {
      200: ApiModel.deletePaymentTermResponse200,
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      default: 'Error',
    },
    detail: {
      tags: ['payment_termss'],
      summary: 'Deletes a Payment Term',
      description: 'Handles the deletion of an PaymentTerm by id',
      operationId: 'deletePaymentTerm',
    },
  })
  .get('/api/v1/payment_terms/:id/edit', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: ApiModel.editPaymentTermsParams,
    query: ApiModel.editPaymentTermsQuery,
    headers: ApiModel.editPaymentTermsHeaders,
    response: {
      200: ApiModel.editPaymentTermsResponse200,
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      default: 'Error',
    },
    detail: {
      tags: ['payment_terms'],
      summary: 'Shows an Payment Term for editting',
      description: 'Displays an Payment Term by id',
      operationId: 'editPaymentTerms',
    },
  })
  .post('/api/v1/payment_terms/bulk', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: ApiModel.bulkPaymentTermsQuery,
    headers: ApiModel.bulkPaymentTermsHeaders,
    body: 'GenericBulkAction',
    response: {
      200: ApiModel.bulkPaymentTermsResponse200,
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      default: 'Error',
    },
    detail: {
      tags: ['payment_terms'],
      summary: 'Performs bulk actions on an array of payment terms',
      operationId: 'bulkPaymentTerms',
    },
  })
  .get('/api/v1/ping', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.getPingHeaders,
    response: { 200: ApiModel.getPingResponse200, 401: 'AuthenticationError' },
    detail: {
      tags: ['ping'],
      summary: 'Attempts to ping the API',
      description: 'Attempts to ping the API',
      operationId: 'getPing',
    },
  })
  .get('/api/v1/health_check', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.getHealthCheckHeaders,
    response: { 200: ApiModel.getHealthCheckResponse200, 401: 'AuthenticationError' },
    detail: {
      tags: ['health_check'],
      summary: 'Attempts to get a health check from the API',
      description: 'Attempts to get a health check from the API',
      operationId: 'getHealthCheck',
    },
  })
  .get('/api/v1/last_error', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.getLastErrorHeaders,
    response: {
      200: ApiModel.getLastErrorResponse200,
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      default: 'Error',
    },
    detail: {
      tags: ['ping'],
      summary: 'Returns the last error',
      description: 'Returns the last error from the API',
      operationId: 'getLastError',
    },
  })
  .post('/api/v1/postmark_webhook', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ApiModel.postmarkWebhookQuery,
    headers: ApiModel.postmarkWebhookHeaders,
    response: {
      200: 'Credit',
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      default: 'Error',
    },
    detail: {
      tags: ['postmark'],
      summary: 'Processing webhooks from PostMark',
      description: 'Adds an credit to the system',
      operationId: 'postmarkWebhook',
    },
  })
  .post('/api/v1/preview', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.getPreviewHeaders,
    body: ApiModel.getPreviewBody,
    response: {
      200: t.Void(),
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      default: 'Error',
    },
    detail: {
      tags: ['preview'],
      summary: 'Returns a pdf preview',
      description: 'Returns a pdf preview.',
      operationId: 'getPreview',
    },
  })
  .post('/api/v1/preview/purchase_order', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.getPreviewPurchaseOrderHeaders,
    body: ApiModel.getPreviewPurchaseOrderBody,
    response: {
      200: t.Void(),
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      default: 'Error',
    },
    detail: {
      tags: ['preview'],
      summary: 'Returns a pdf preview for purchase order',
      description: 'Returns a pdf preview for purchase order.',
      operationId: 'getPreviewPurchaseOrder',
    },
  })
  .get('/api/v1/recurring_expenses', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getRecurringExpensesQuery,
    headers: ApiModel.getRecurringExpensesHeaders,
    response: {
      200: ApiModel.getRecurringExpensesResponse200,
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      default: 'Error',
    },
    detail: {
      tags: ['recurring_expenses'],
      summary: 'Gets a list of recurring_expenses',
      description:
        'Lists recurring_expenses, search and filters allow fine grained lists to be generated.\n\n    Query parameters can be added to performed more fine grained filtering of the recurring_expenses, these are handled by the RecurringExpenseFilters class which defines the methods available',
      operationId: 'getRecurringExpenses',
    },
  })
  .post('/api/v1/recurring_expenses', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: ApiModel.storeRecurringExpenseQuery,
    headers: ApiModel.storeRecurringExpenseHeaders,
    body: 'RecurringExpenseRequest',
    response: {
      200: ApiModel.storeRecurringExpenseResponse200,
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      default: 'Error',
    },
    detail: {
      tags: ['recurring_expenses'],
      summary: 'Adds a recurring expense',
      description: 'Adds a recurring expense to a company',
      operationId: 'storeRecurringExpense',
    },
  })
  .get('/api/v1/recurring_expenses/:id', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: ApiModel.showRecurringExpenseParams,
    query: ApiModel.showRecurringExpenseQuery,
    headers: ApiModel.showRecurringExpenseHeaders,
    response: {
      200: ApiModel.showRecurringExpenseResponse200,
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      default: 'Error',
    },
    detail: {
      tags: ['recurring_expenses'],
      summary: 'Shows a recurring expense',
      description: 'Displays a recurring expense by id',
      operationId: 'showRecurringExpense',
    },
  })
  .put('/api/v1/recurring_expenses/:id', ({ params, query, headers, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.updateRecurringExpenseParams,
    query: ApiModel.updateRecurringExpenseQuery,
    headers: ApiModel.updateRecurringExpenseHeaders,
    body: 'RecurringExpenseRequest',
    response: {
      200: ApiModel.updateRecurringExpenseResponse200,
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      default: 'Error',
    },
    detail: {
      tags: ['recurring_expenses'],
      summary: 'Updates a recurring expense',
      description: 'Handles the updating of a recurring expense by id',
      operationId: 'updateRecurringExpense',
    },
  })
  .delete('/api/v1/recurring_expenses/:id', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteRecurringExpenseParams,
    query: ApiModel.deleteRecurringExpenseQuery,
    headers: ApiModel.deleteRecurringExpenseHeaders,
    response: {
      200: ApiModel.deleteRecurringExpenseResponse200,
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      default: 'Error',
    },
    detail: {
      tags: ['recurring_expenses'],
      summary: 'Deletes a recurring expense',
      description: 'Handles the deletion of a recurring expense by id',
      operationId: 'deleteRecurringExpense',
    },
  })
  .get('/api/v1/recurring_expenses/:id/edit', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: ApiModel.editRecurringExpenseParams,
    query: ApiModel.editRecurringExpenseQuery,
    headers: ApiModel.editRecurringExpenseHeaders,
    response: {
      200: ApiModel.editRecurringExpenseResponse200,
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      default: 'Error',
    },
    detail: {
      tags: ['recurring_expenses'],
      summary: 'Shows a recurring expense for editting',
      description: 'Displays a recurring expense by id',
      operationId: 'editRecurringExpense',
    },
  })
  .get('/api/v1/recurring_expenses/create', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getRecurringExpensesCreateQuery,
    headers: ApiModel.getRecurringExpensesCreateHeaders,
    response: {
      200: ApiModel.getRecurringExpensesCreateResponse200,
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      default: 'Error',
    },
    detail: {
      tags: ['recurring_expenses'],
      summary: 'Gets a new blank recurring expense object',
      description: 'Returns a blank object with default values',
      operationId: 'getRecurringExpensesCreate',
    },
  })
  .post('/api/v1/recurring_expenses/bulk', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: ApiModel.bulkRecurringExpensesQuery,
    headers: ApiModel.bulkRecurringExpensesHeaders,
    body: 'GenericBulkAction',
    response: {
      200: ApiModel.bulkRecurringExpensesResponse200,
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      default: 'Error',
    },
    detail: {
      tags: ['recurring_expenses'],
      summary: 'Performs bulk actions on an array of recurring_expenses',
      operationId: 'bulkRecurringExpenses',
    },
  })
  .post('/api/v1/recurring_expenses/:id/upload', ({ params, query, headers, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.uploadRecurringExpenseParams,
    query: ApiModel.uploadRecurringExpenseQuery,
    headers: ApiModel.uploadRecurringExpenseHeaders,
    body: ApiModel.uploadRecurringExpenseBody,
    response: {
      200: ApiModel.uploadRecurringExpenseResponse200,
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      default: 'Error',
    },
    detail: {
      tags: ['recurring_expense'],
      summary: 'Uploads a document to a recurring_expense',
      description: 'Handles the uploading of a document to a recurring_expense',
      operationId: 'uploadRecurringExpense',
    },
  })
  .get('/api/v1/recurring_quotes', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getRecurringQuotesQuery,
    headers: ApiModel.getRecurringQuotesHeaders,
    response: {
      200: ApiModel.getRecurringQuotesResponse200,
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      default: 'Error',
    },
    detail: {
      tags: ['recurring_quotes'],
      summary: 'Gets a list of recurring_quotes',
      description:
        'Lists recurring_quotes, search and filters allow fine grained lists to be generated.\n\n        Query parameters can be added to performed more fine grained filtering of the recurring_quotes, these are handled by the RecurringQuoteFilters class which defines the methods available',
      operationId: 'getRecurringQuotes',
    },
  })
  .post('/api/v1/recurring_quotes', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: ApiModel.storeRecurringQuoteQuery,
    headers: ApiModel.storeRecurringQuoteHeaders,
    body: 'RecurringQuote',
    response: {
      200: ApiModel.storeRecurringQuoteResponse200,
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      default: 'Error',
    },
    detail: {
      tags: ['recurring_quotes'],
      summary: 'Adds a RecurringQuote',
      description: 'Adds an RecurringQuote to the system',
      operationId: 'storeRecurringQuote',
    },
  })
  .get('/api/v1/recurring_quotes/create', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getRecurringQuotesCreateQuery,
    headers: ApiModel.getRecurringQuotesCreateHeaders,
    response: {
      200: ApiModel.getRecurringQuotesCreateResponse200,
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      default: 'Error',
    },
    detail: {
      tags: ['recurring_quotes'],
      summary: 'Gets a new blank RecurringQuote object',
      description: 'Returns a blank object with default values',
      operationId: 'getRecurringQuotesCreate',
    },
  })
  .get('/api/v1/recurring_quotes/:id', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: ApiModel.showRecurringQuoteParams,
    query: ApiModel.showRecurringQuoteQuery,
    headers: ApiModel.showRecurringQuoteHeaders,
    response: {
      200: ApiModel.showRecurringQuoteResponse200,
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      default: 'Error',
    },
    detail: {
      tags: ['recurring_quotes'],
      summary: 'Shows an RecurringQuote',
      description: 'Displays an RecurringQuote by id',
      operationId: 'showRecurringQuote',
    },
  })
  .put('/api/v1/recurring_quotes/:id', ({ params, query, headers, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.updateRecurringQuoteParams,
    query: ApiModel.updateRecurringQuoteQuery,
    headers: ApiModel.updateRecurringQuoteHeaders,
    body: 'RecurringQuote',
    response: {
      200: ApiModel.updateRecurringQuoteResponse200,
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      default: 'Error',
    },
    detail: {
      tags: ['recurring_quotes'],
      summary: 'Updates an RecurringQuote',
      description: 'Handles the updating of an RecurringQuote by id',
      operationId: 'updateRecurringQuote',
    },
  })
  .delete('/api/v1/recurring_quotes/:id', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteRecurringQuoteParams,
    query: ApiModel.deleteRecurringQuoteQuery,
    headers: ApiModel.deleteRecurringQuoteHeaders,
    response: {
      200: ApiModel.deleteRecurringQuoteResponse200,
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      default: 'Error',
    },
    detail: {
      tags: ['recurring_quotes'],
      summary: 'Deletes a RecurringQuote',
      description: 'Handles the deletion of an RecurringQuote by id',
      operationId: 'deleteRecurringQuote',
    },
  })
  .get('/api/v1/recurring_quotes/:id/edit', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: ApiModel.editRecurringQuoteParams,
    query: ApiModel.editRecurringQuoteQuery,
    headers: ApiModel.editRecurringQuoteHeaders,
    response: {
      200: ApiModel.editRecurringQuoteResponse200,
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      default: 'Error',
    },
    detail: {
      tags: ['recurring_quotes'],
      summary: 'Shows an RecurringQuote for editting',
      description: 'Displays an RecurringQuote by id',
      operationId: 'editRecurringQuote',
    },
  })
  .post('/api/v1/recurring_quotes/:id/upload', ({ params, query, headers, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.uploadRecurringQuoteParams,
    query: ApiModel.uploadRecurringQuoteQuery,
    headers: ApiModel.uploadRecurringQuoteHeaders,
    body: ApiModel.uploadRecurringQuoteBody,
    response: {
      200: ApiModel.uploadRecurringQuoteResponse200,
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      429: 'RateLimiterError',
      '5XX': t.Void(),
      default: 'Error',
    },
    detail: {
      tags: ['Recurring Quotes'],
      summary: 'Add recurring quote document',
      description:
        'Uploads one or more documents and attaches them to the recurring quote, then returns the recurring quote',
      operationId: 'uploadRecurringQuote',
    },
  })
  .post('/api/v1/recurring_quotes/bulk', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: ApiModel.bulkRecurringQuotesQuery,
    headers: ApiModel.bulkRecurringQuotesHeaders,
    body: 'GenericBulkAction',
    response: {
      200: ApiModel.bulkRecurringQuotesResponse200,
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      default: 'Error',
    },
    detail: {
      tags: ['recurring_quotes'],
      summary: 'Performs bulk actions on an array of recurring_quotes',
      operationId: 'bulkRecurringQuotes',
    },
  })
  .post('/api/v1/reports/contacts', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getContactReportQuery,
    headers: ApiModel.getContactReportHeaders,
    body: 'GenericReportSchema',
    response: {
      200: ApiModel.getContactReportResponse200,
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      default: 'Error',
    },
    detail: {
      tags: ['reports'],
      summary: 'Contact reports',
      description: 'Export contact reports',
      operationId: 'getContactReport',
    },
  })
  .post('/api/v1/reports/clients', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getClientReportQuery,
    headers: ApiModel.getClientReportHeaders,
    body: 'GenericReportSchema',
    response: {
      200: ApiModel.getClientReportResponse200,
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      default: 'Error',
    },
    detail: {
      tags: ['reports'],
      summary: 'Client reports',
      description: 'Export client reports',
      operationId: 'getClientReport',
    },
  })
  .post('/api/v1/reports/credits', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.getCreditReportHeaders,
    body: 'GenericReportSchema',
    response: {
      200: ApiModel.getCreditReportResponse200,
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      default: 'Error',
    },
    detail: {
      tags: ['reports'],
      summary: 'Credit reports',
      description: 'Export credit reports',
      operationId: 'getCreditReport',
    },
  })
  .post('/api/v1/reports/documents', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getDocumentReportQuery,
    headers: ApiModel.getDocumentReportHeaders,
    body: 'GenericReportSchema',
    response: {
      200: ApiModel.getDocumentReportResponse200,
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      default: 'Error',
    },
    detail: {
      tags: ['reports'],
      summary: 'Document reports',
      description: 'Export document reports',
      operationId: 'getDocumentReport',
    },
  })
  .post('/api/v1/reports/expenses', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.getExpenseReportHeaders,
    body: 'GenericReportSchema',
    response: {
      200: ApiModel.getExpenseReportResponse200,
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      default: 'Error',
    },
    detail: {
      tags: ['reports'],
      summary: 'Expense reports',
      description: 'Export expense reports',
      operationId: 'getExpenseReport',
    },
  })
  .post('/api/v1/reports/invoice_items', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getInvoiceItemReportQuery,
    headers: ApiModel.getInvoiceItemReportHeaders,
    body: 'GenericReportSchema',
    response: {
      200: ApiModel.getInvoiceItemReportResponse200,
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      default: 'Error',
    },
    detail: {
      tags: ['reports'],
      summary: 'Invoice item reports',
      description: 'Export invoice item reports',
      operationId: 'getInvoiceItemReport',
    },
  })
  .post('/api/v1/reports/invoices', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getInvoiceReportQuery,
    headers: ApiModel.getInvoiceReportHeaders,
    body: 'GenericReportSchema',
    response: {
      200: ApiModel.getInvoiceReportResponse200,
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      default: 'Error',
    },
    detail: {
      tags: ['reports'],
      summary: 'Invoice reports',
      description: 'Export invoice reports',
      operationId: 'getInvoiceReport',
    },
  })
  .post('/api/v1/reports/payments', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getPaymentReportQuery,
    headers: ApiModel.getPaymentReportHeaders,
    body: 'GenericReportSchema',
    response: {
      200: ApiModel.getPaymentReportResponse200,
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      default: 'Error',
    },
    detail: {
      tags: ['reports'],
      summary: 'Payment reports',
      description: 'Export payment reports',
      operationId: 'getPaymentReport',
    },
  })
  .post('/api/v1/reports/products', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getProductReportQuery,
    headers: ApiModel.getProductReportHeaders,
    body: 'GenericReportSchema',
    response: {
      200: ApiModel.getProductReportResponse200,
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      default: 'Error',
    },
    detail: {
      tags: ['reports'],
      summary: 'Product reports',
      description: 'Export product reports',
      operationId: 'getProductReport',
    },
  })
  .post('/api/v1/reports/product_sales', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getProductSalesReportQuery,
    headers: ApiModel.getProductSalesReportHeaders,
    body: 'GenericReportSchema',
    response: {
      200: ApiModel.getProductSalesReportResponse200,
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      default: 'Error',
    },
    detail: {
      tags: ['reports'],
      summary: 'Product Salesreports',
      description: 'Export product sales reports',
      operationId: 'getProductSalesReport',
    },
  })
  .post('/api/v1/reports/profitloss', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getProfitLossReportQuery,
    headers: ApiModel.getProfitLossReportHeaders,
    body: 'GenericReportSchema',
    response: {
      200: ApiModel.getProfitLossReportResponse200,
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      default: 'Error',
    },
    detail: {
      tags: ['reports'],
      summary: 'Profit loss reports',
      description: 'Profit loss report',
      operationId: 'getProfitLossReport',
    },
  })
  .post('/api/v1/reports/quote_items', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getQuoteItemReportQuery,
    headers: ApiModel.getQuoteItemReportHeaders,
    body: 'GenericReportSchema',
    response: {
      200: ApiModel.getQuoteItemReportResponse200,
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      default: 'Error',
    },
    detail: {
      tags: ['reports'],
      summary: 'Quote item reports',
      description: 'Export Quote item reports',
      operationId: 'getQuoteItemReport',
    },
  })
  .post('/api/v1/reports/quotes', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getQuoteReportQuery,
    headers: ApiModel.getQuoteReportHeaders,
    body: 'GenericReportSchema',
    response: {
      200: ApiModel.getQuoteReportResponse200,
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      default: 'Error',
    },
    detail: {
      tags: ['reports'],
      summary: 'Quote reports',
      description: 'Export quote reports',
      operationId: 'getQuoteReport',
    },
  })
  .post('/api/v1/reports/recurring_invoices', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getRecurringInvoiceReportQuery,
    headers: ApiModel.getRecurringInvoiceReportHeaders,
    body: 'GenericReportSchema',
    response: {
      200: ApiModel.getRecurringInvoiceReportResponse200,
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      default: 'Error',
    },
    detail: {
      tags: ['reports'],
      summary: 'Recurring Invoice reports',
      description: 'Export recurring invoice reports',
      operationId: 'getRecurringInvoiceReport',
    },
  })
  .post('/api/v1/reports/tasks', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getTaskReportQuery,
    headers: ApiModel.getTaskReportHeaders,
    body: 'GenericReportSchema',
    response: {
      200: ApiModel.getTaskReportResponse200,
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      default: 'Error',
    },
    detail: {
      tags: ['reports'],
      summary: 'Task reports',
      description: 'Export task reports',
      operationId: 'getTaskReport',
    },
  })
  .post('/api/v1/reports/activities', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.getActivityReportHeaders,
    body: 'GenericReportSchema',
    response: {
      200: ApiModel.getActivityReportResponse200,
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      default: 'Error',
    },
    detail: {
      tags: ['reports'],
      summary: 'Activity reports',
      description: 'Export activity reports',
      operationId: 'getActivityReport',
    },
  })
  .post('/api/v1/reports/client_contacts', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.getClientContactReportHeaders,
    body: 'GenericReportSchema',
    response: {
      200: ApiModel.getClientContactReportResponse200,
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      default: 'Error',
    },
    detail: {
      tags: ['reports'],
      summary: 'Client contact reports',
      description: 'Export client contact reports',
      operationId: 'getClientContactReport',
    },
  })
  .post('/api/v1/reports/ar_detail_report', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.getARDetailReportHeaders,
    body: 'GenericReportSchema',
    response: {
      200: ApiModel.getARDetailReportResponse200,
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      default: 'Error',
    },
    detail: {
      tags: ['reports'],
      summary: 'AR detail report',
      description: 'Export AR detail report',
      operationId: 'getARDetailReport',
    },
  })
  .post('/api/v1/reports/ar_summary_report', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.getARSummaryReportHeaders,
    body: 'GenericReportSchema',
    response: {
      200: ApiModel.getARSummaryReportResponse200,
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      default: 'Error',
    },
    detail: {
      tags: ['reports'],
      summary: 'AR summary report',
      description: 'Export AR summary report',
      operationId: 'getARSummaryReport',
    },
  })
  .post('/api/v1/reports/client_balance_report', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.getClientBalanceReportHeaders,
    body: 'GenericReportSchema',
    response: {
      200: ApiModel.getClientBalanceReportResponse200,
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      default: 'Error',
    },
    detail: {
      tags: ['reports'],
      summary: 'Client balance report',
      description: 'Export client balance report',
      operationId: 'getClientBalanceReport',
    },
  })
  .post('/api/v1/reports/client_sales_report', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.getClientSalesReportHeaders,
    body: 'GenericReportSchema',
    response: {
      200: ApiModel.getClientSalesReportResponse200,
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      default: 'Error',
    },
    detail: {
      tags: ['reports'],
      summary: 'Client sales report',
      description: 'Export client sales report',
      operationId: 'getClientSalesReport',
    },
  })
  .post('/api/v1/reports/tax_summary_report', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.getTaxSummaryReportHeaders,
    body: 'GenericReportSchema',
    response: {
      200: ApiModel.getTaxSummaryReportResponse200,
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      default: 'Error',
    },
    detail: {
      tags: ['reports'],
      summary: 'Tax summary report',
      description: 'Export tax summary report',
      operationId: 'getTaxSummaryReport',
    },
  })
  .post('/api/v1/reports/tax_period_report', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.getTaxPeriodReportHeaders,
    body: 'GenericReportSchema',
    response: {
      200: ApiModel.getTaxPeriodReportResponse200,
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      default: 'Error',
    },
    detail: {
      tags: ['reports'],
      summary: 'Tax period report',
      description: 'Export tax period report',
      operationId: 'getTaxPeriodReport',
    },
  })
  .post('/api/v1/reports/user_sales_report', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.getUserSalesReportHeaders,
    body: 'GenericReportSchema',
    response: {
      200: ApiModel.getUserSalesReportResponse200,
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      default: 'Error',
    },
    detail: {
      tags: ['reports'],
      summary: 'User sales report',
      description: 'Export user sales report',
      operationId: 'getUserSalesReport',
    },
  })
  .post('/api/v1/reports/projects', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.getProjectReportHeaders,
    body: 'GenericReportSchema',
    response: {
      200: ApiModel.getProjectReportResponse200,
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      default: 'Error',
    },
    detail: {
      tags: ['reports'],
      summary: 'Project reports',
      description: 'Export project reports',
      operationId: 'getProjectReport',
    },
  })
  .post('/api/v1/reports/preview/:hash', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getReportPreviewParams,
    headers: ApiModel.getReportPreviewHeaders,
    body: ApiModel.getReportPreviewBody,
    response: {
      200: t.Void(),
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      default: 'Error',
    },
    detail: {
      tags: ['reports'],
      summary: 'Report preview',
      description: 'Preview a report by hash',
      operationId: 'getReportPreview',
    },
  })
  .post('/api/v1/exports/preview/:hash', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getExportPreviewParams,
    headers: ApiModel.getExportPreviewHeaders,
    body: ApiModel.getExportPreviewBody,
    response: {
      200: t.Void(),
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      default: 'Error',
    },
    detail: {
      tags: ['reports'],
      summary: 'Export preview',
      description: 'Preview an export by hash',
      operationId: 'getExportPreview',
    },
  })
  .post('/api/v1/self-update', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ApiModel.selfUpdateQuery,
    headers: ApiModel.selfUpdateHeaders,
    response: {
      200: t.Void(),
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      default: 'Error',
    },
    detail: {
      tags: ['update'],
      summary: 'Performs a system update',
      description: 'Performs a system update',
      operationId: 'selfUpdate',
    },
  })
  .post('/api/v1/self-update/check_version', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.selfUpdateCheckVersionHeaders,
    response: {
      200: t.Void(),
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      default: 'Error',
    },
    detail: {
      tags: ['update'],
      summary: 'Check for available update',
      description: 'Checks for an available system update',
      operationId: 'selfUpdateCheckVersion',
    },
  })
  .get('/api/v1/statics', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getStaticsQuery,
    headers: ApiModel.getStaticsHeaders,
    response: {
      200: ApiModel.getStaticsResponse200,
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      default: 'Error',
    },
    detail: {
      tags: ['statics'],
      summary: 'Gets a list of statics',
      description: 'Lists all statics',
      operationId: 'getStatics',
    },
  })
  .get('/api/v1/subscriptions', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getSubscriptionsQuery,
    headers: ApiModel.getSubscriptionsHeaders,
    response: {
      200: ApiModel.getSubscriptionsResponse200,
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      default: 'Error',
    },
    detail: {
      tags: ['subscriptions'],
      summary: 'Gets a list of subscriptions',
      description: 'Lists subscriptions.',
      operationId: 'getSubscriptions',
    },
  })
  .post('/api/v1/subscriptions', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: ApiModel.storeSubscriptionQuery,
    headers: ApiModel.storeSubscriptionHeaders,
    body: 'Subscription',
    response: {
      200: ApiModel.storeSubscriptionResponse200,
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      default: 'Error',
    },
    detail: {
      tags: ['subscriptions'],
      summary: 'Adds a subscriptions',
      description: 'Adds an subscriptions to the system',
      operationId: 'storeSubscription',
    },
  })
  .get('/api/v1/subscriptions/create', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getSubscriptionsCreateQuery,
    headers: ApiModel.getSubscriptionsCreateHeaders,
    response: {
      200: ApiModel.getSubscriptionsCreateResponse200,
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      default: 'Error',
    },
    detail: {
      tags: ['subscriptions'],
      summary: 'Gets a new blank subscriptions object',
      description: 'Returns a blank object with default values',
      operationId: 'getSubscriptionsCreate',
    },
  })
  .get('/api/v1/subscriptions/:id', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: ApiModel.showSubscriptionParams,
    query: ApiModel.showSubscriptionQuery,
    headers: ApiModel.showSubscriptionHeaders,
    response: {
      200: ApiModel.showSubscriptionResponse200,
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      default: 'Error',
    },
    detail: {
      tags: ['subscriptions'],
      summary: 'Shows an subscriptions',
      description: 'Displays an subscriptions by id',
      operationId: 'showSubscription',
    },
  })
  .put('/api/v1/subscriptions/:id', ({ params, query, headers, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.updateSubscriptionParams,
    query: ApiModel.updateSubscriptionQuery,
    headers: ApiModel.updateSubscriptionHeaders,
    body: 'Subscription',
    response: {
      200: ApiModel.updateSubscriptionResponse200,
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      default: 'Error',
    },
    detail: {
      tags: ['subscriptions'],
      summary: 'Updates an subscriptions',
      description: 'Handles the updating of an subscriptions by id',
      operationId: 'updateSubscription',
    },
  })
  .delete('/api/v1/subscriptions/:id', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteSubscriptionParams,
    query: ApiModel.deleteSubscriptionQuery,
    headers: ApiModel.deleteSubscriptionHeaders,
    response: {
      200: ApiModel.deleteSubscriptionResponse200,
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      default: 'Error',
    },
    detail: {
      tags: ['subscriptions'],
      summary: 'Deletes a subscriptions',
      description: 'Handles the deletion of an subscriptions by id',
      operationId: 'deleteSubscription',
    },
  })
  .get('/api/v1/subscriptions/:id/edit', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: ApiModel.editSubscriptionParams,
    query: ApiModel.editSubscriptionQuery,
    headers: ApiModel.editSubscriptionHeaders,
    response: {
      200: ApiModel.editSubscriptionResponse200,
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      default: 'Error',
    },
    detail: {
      tags: ['subscriptions'],
      summary: 'Shows an subscriptions for editting',
      description: 'Displays an subscriptions by id',
      operationId: 'editSubscription',
    },
  })
  .post('/api/v1/subscriptions/bulk', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: ApiModel.bulkSubscriptionsQuery,
    headers: ApiModel.bulkSubscriptionsHeaders,
    body: 'GenericBulkAction',
    response: {
      200: ApiModel.bulkSubscriptionsResponse200,
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      default: 'Error',
    },
    detail: {
      tags: ['subscriptions'],
      summary: 'Performs bulk actions on an array of subscriptions',
      operationId: 'bulkSubscriptions',
    },
  })
  .get('/api/v1/scheduler', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.getSchedulerHeaders,
    response: {
      200: t.Void(),
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      default: 'Error',
    },
    detail: {
      tags: ['scheduler'],
      summary: 'Get scheduler status',
      description: 'Returns the task scheduler status and job list',
      operationId: 'getScheduler',
    },
  })
  .post('/api/v1/support/messages/send', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.supportMessageHeaders,
    body: ApiModel.supportMessageBody,
    response: {
      200: ApiModel.supportMessageResponse200,
      400: 'InvalidInputError',
      401: 'AuthenticationError',
      default: 'Error',
    },
    detail: {
      tags: ['support'],
      summary: 'Sends a support message to Invoice Ninja team',
      description: 'Allows a user to send a support message to the Invoice Ninja Team',
      operationId: 'supportMessage',
    },
  })
  .get('/api/v1/system_logs', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getSystemLogsQuery,
    headers: ApiModel.getSystemLogsHeaders,
    response: {
      200: ApiModel.getSystemLogsResponse200,
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      default: 'Error',
    },
    detail: {
      tags: ['system_logs'],
      summary: 'Gets a list of system logs',
      description:
        'Lists system logs, search and filters allow fine grained lists to be generated.\n     *\n     *      Query parameters can be added to performed more fine grained filtering of the system logs, these are handled by the SystemLogFilters class which defines the methods available',
      operationId: 'getSystemLogs',
    },
  })
  .get('/api/v1/system_logs/:id', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: ApiModel.showSystemLogsParams,
    query: ApiModel.showSystemLogsQuery,
    headers: ApiModel.showSystemLogsHeaders,
    response: {
      200: 'SystemLog',
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      default: 'Error',
    },
    detail: {
      tags: ['system_logs'],
      summary: 'Shows a system_logs',
      description: 'Displays a system_logs by id',
      operationId: 'showSystemLogs',
    },
  })
  .get('/api/v1/task_schedulers', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.getTaskSchedulersHeaders,
    response: {
      200: ApiModel.getTaskSchedulersResponse200,
      401: 'AuthenticationError',
      default: 'Error',
    },
    detail: {
      tags: ['task_schedulers'],
      summary: 'Task Scheduler Index',
      description: 'Get all schedulers with associated jobs',
      operationId: 'getTaskSchedulers',
    },
  })
  .post('/api/v1/task_schedulers', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.createTaskSchedulerHeaders,
    body: 'TaskSchedulerSchema',
    response: {
      200: ApiModel.createTaskSchedulerResponse200,
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      default: 'Error',
    },
    detail: {
      tags: ['task_schedulers'],
      summary: 'Create task scheduler with job ',
      description:
        'Create task scheduler with a job (action(job) request should be sent via request also. Example: We want client report to be job which will be run\n     * multiple times, we should send the same parameters in the request as we would send if we wanted to get report, see example',
      operationId: 'createTaskScheduler',
    },
  })
  .get('/api/v1/task_schedulers/create', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getTaskSchedulerQuery,
    headers: ApiModel.getTaskSchedulerHeaders,
    response: {
      200: ApiModel.getTaskSchedulerResponse200,
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      default: 'Error',
    },
    detail: {
      tags: ['task_schedulers'],
      summary: 'Gets a new blank scheduler object',
      description: 'Returns a blank object with default values',
      operationId: 'getTaskScheduler',
    },
  })
  .get('/api/v1/task_schedulers/:id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ApiModel.showTaskSchedulerParams,
    headers: ApiModel.showTaskSchedulerHeaders,
    response: {
      200: ApiModel.showTaskSchedulerResponse200,
      401: 'AuthenticationError',
      default: 'Error',
    },
    detail: {
      tags: ['task_schedulers'],
      summary: 'Show given scheduler',
      description: 'Get scheduler with associated job',
      operationId: 'showTaskScheduler',
    },
  })
  .put('/api/v1/task_schedulers/:id', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.updateTaskSchedulerParams,
    headers: ApiModel.updateTaskSchedulerHeaders,
    body: 'TaskSchedulerSchema',
    response: {
      200: ApiModel.updateTaskSchedulerResponse200,
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      default: 'Error',
    },
    detail: {
      tags: ['task_schedulers'],
      summary: 'Update task scheduler ',
      description: 'Update task scheduler',
      operationId: 'updateTaskScheduler',
    },
  })
  .delete('/api/v1/task_schedulers/:id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ApiModel.destroyTaskSchedulerParams,
    headers: ApiModel.destroyTaskSchedulerHeaders,
    response: {
      200: ApiModel.destroyTaskSchedulerResponse200,
      401: 'AuthenticationError',
      default: 'Error',
    },
    detail: {
      tags: ['task_schedulers'],
      summary: 'Destroy Task Scheduler',
      description: 'Destroy task scheduler and its associated job',
      operationId: 'destroyTaskScheduler',
    },
  })
  .get('/api/v1/task_schedulers/:id/edit', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ApiModel.editTaskSchedulerParams,
    headers: ApiModel.editTaskSchedulerHeaders,
    response: {
      200: ApiModel.editTaskSchedulerResponse200,
      401: 'AuthenticationError',
      default: 'Error',
    },
    detail: {
      tags: ['task_schedulers'],
      summary: 'Shows a task scheduler for editing',
      description: 'Get scheduler with associated job',
      operationId: 'editTaskScheduler',
    },
  })
  .post('/api/v1/task_schedulers/bulk', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: ApiModel.bulkTaskSchedulerActionsQuery,
    headers: ApiModel.bulkTaskSchedulerActionsHeaders,
    body: 'GenericBulkAction',
    response: {
      200: ApiModel.bulkTaskSchedulerActionsResponse200,
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      default: 'Error',
    },
    detail: {
      tags: ['task_schedulers'],
      summary: 'Performs bulk actions on an array of task_schedulers',
      operationId: 'bulkTaskSchedulerActions',
    },
  })
  .get('/api/v1/task_statuses', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getTaskStatusesQuery,
    headers: ApiModel.getTaskStatusesHeaders,
    response: {
      200: ApiModel.getTaskStatusesResponse200,
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      default: 'Error',
    },
    detail: {
      tags: ['task_status'],
      summary: 'Gets a list of task statuses',
      description: 'Lists task statuses',
      operationId: 'getTaskStatuses',
    },
  })
  .post('/api/v1/task_statuses', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: ApiModel.storeTaskStatusQuery,
    headers: ApiModel.storeTaskStatusHeaders,
    body: 'TaskStatus',
    response: {
      200: ApiModel.storeTaskStatusResponse200,
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      default: 'Error',
    },
    detail: {
      tags: ['task_status'],
      summary: 'Adds a TaskStatus',
      description: 'Adds a TaskStatusto the system',
      operationId: 'storeTaskStatus',
    },
  })
  .get('/api/v1/task_statuses/create', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getTaskStatussCreateQuery,
    headers: ApiModel.getTaskStatussCreateHeaders,
    response: {
      200: ApiModel.getTaskStatussCreateResponse200,
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      default: 'Error',
    },
    detail: {
      tags: ['task_status'],
      summary: 'Gets a new blank TaskStatus object',
      description: 'Returns a blank object with default values',
      operationId: 'getTaskStatussCreate',
    },
  })
  .get('/api/v1/task_statuses/:id', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: ApiModel.showTaskStatusParams,
    query: ApiModel.showTaskStatusQuery,
    headers: ApiModel.showTaskStatusHeaders,
    response: {
      200: ApiModel.showTaskStatusResponse200,
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      default: 'Error',
    },
    detail: {
      tags: ['task_status'],
      summary: 'Shows a TaskStatus Term',
      description: 'Displays an TaskStatusby id',
      operationId: 'showTaskStatus',
    },
  })
  .put('/api/v1/task_statuses/:id', ({ params, query, headers, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.updateTaskStatusParams,
    query: ApiModel.updateTaskStatusQuery,
    headers: ApiModel.updateTaskStatusHeaders,
    body: 'TaskStatus',
    response: {
      200: ApiModel.updateTaskStatusResponse200,
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      default: 'Error',
    },
    detail: {
      tags: ['task_status'],
      summary: 'Updates a TaskStatus Term',
      description: 'Handles the updating of an TaskStatus Termby id',
      operationId: 'updateTaskStatus',
    },
  })
  .delete('/api/v1/task_statuses/:id', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteTaskStatusParams,
    query: ApiModel.deleteTaskStatusQuery,
    headers: ApiModel.deleteTaskStatusHeaders,
    response: {
      200: ApiModel.deleteTaskStatusResponse200,
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      default: 'Error',
    },
    detail: {
      tags: ['task_status'],
      summary: 'Deletes a TaskStatus Term',
      description: 'Handles the deletion of an TaskStatus by id',
      operationId: 'deleteTaskStatus',
    },
  })
  .get('/api/v1/task_statuses/:id/edit', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: ApiModel.editTaskStatussParams,
    query: ApiModel.editTaskStatussQuery,
    headers: ApiModel.editTaskStatussHeaders,
    response: {
      200: ApiModel.editTaskStatussResponse200,
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      default: 'Error',
    },
    detail: {
      tags: ['task_status'],
      summary: 'Shows an TaskStatusfor editting',
      description: 'Displays an TaskStatusby id',
      operationId: 'editTaskStatuss',
    },
  })
  .post('/api/v1/task_statuses/bulk', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: ApiModel.bulkTaskStatussQuery,
    headers: ApiModel.bulkTaskStatussHeaders,
    body: 'GenericBulkAction',
    response: {
      200: ApiModel.bulkTaskStatussResponse200,
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      default: 'Error',
    },
    detail: {
      tags: ['task_status'],
      summary: 'Performs bulk actions on an array of task statuses',
      operationId: 'bulkTaskStatuss',
    },
  })
  .get('/api/v1/tax_rates', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getTaxRatesQuery,
    response: {
      200: ApiModel.getTaxRatesResponse200,
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      default: 'Error',
    },
    detail: {
      tags: ['tax_rates'],
      summary: 'Gets a list of tax_rates',
      description: 'Lists tax rates',
      operationId: 'getTaxRates',
    },
  })
  .post('/api/v1/tax_rates', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.storeTaxRateHeaders,
    body: 'TaxRateRequest',
    response: {
      200: ApiModel.storeTaxRateResponse200,
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      default: 'Error',
    },
    detail: {
      tags: ['tax_rates'],
      summary: 'Adds a tax rate',
      description: 'Adds a tax rate to the company. Administrator only.',
      operationId: 'storeTaxRate',
    },
  })
  .get('/api/v1/tax_rates/create', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.getTaxRateCreateHeaders,
    response: {
      200: ApiModel.getTaxRateCreateResponse200,
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      default: 'Error',
    },
    detail: {
      tags: ['tax_rates'],
      summary: 'Gets a new blank Tax Rate object',
      description: 'Returns a blank object with default values',
      operationId: 'getTaxRateCreate',
    },
  })
  .get('/api/v1/tax_rates/:id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ApiModel.showTaxRateParams,
    headers: ApiModel.showTaxRateHeaders,
    response: {
      200: ApiModel.showTaxRateResponse200,
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      default: 'Error',
    },
    detail: {
      tags: ['tax_rates'],
      summary: 'Shows a Tax Rate',
      description: 'Displays an TaxRate by id',
      operationId: 'showTaxRate',
    },
  })
  .put('/api/v1/tax_rates/:id', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.updateTaxRateParams,
    headers: ApiModel.updateTaxRateHeaders,
    body: 'TaxRate',
    response: {
      200: ApiModel.updateTaxRateResponse200,
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      default: 'Error',
    },
    detail: {
      tags: ['tax_rates'],
      summary: 'Updates a tax rate',
      description: 'Handles the updating of a tax rate by id',
      operationId: 'updateTaxRate',
    },
  })
  .delete('/api/v1/tax_rates/:id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteTaxRateParams,
    headers: ApiModel.deleteTaxRateHeaders,
    response: {
      200: ApiModel.deleteTaxRateResponse200,
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      default: 'Error',
    },
    detail: {
      tags: ['tax_rates'],
      summary: 'Deletes a TaxRate',
      description: 'Handles the deletion of an TaxRate by id',
      operationId: 'deleteTaxRate',
    },
  })
  .get('/api/v1/tax_rates/:id/edit', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ApiModel.editTaxRateParams,
    headers: ApiModel.editTaxRateHeaders,
    response: {
      200: ApiModel.editTaxRateResponse200,
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      default: 'Error',
    },
    detail: {
      tags: ['tax_rates'],
      summary: 'Shows a Tax Rate for editting',
      description: 'Displays a Tax Rate by id',
      operationId: 'editTaxRate',
    },
  })
  .post('/api/v1/tax_rates/bulk', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: ApiModel.bulkTaxRatesQuery,
    headers: ApiModel.bulkTaxRatesHeaders,
    body: 'GenericBulkAction',
    response: {
      200: ApiModel.bulkTaxRatesResponse200,
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      default: 'Error',
    },
    detail: {
      tags: ['tax_rates'],
      summary: 'Performs bulk actions on an array of TaxRates',
      operationId: 'bulkTaxRates',
    },
  })
  .post('/api/v1/templates', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getShowTemplateQuery,
    headers: ApiModel.getShowTemplateHeaders,
    body: ApiModel.getShowTemplateBody,
    response: {
      200: ApiModel.getShowTemplateResponse200,
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      default: 'Error',
    },
    detail: {
      tags: ['templates'],
      summary: 'Returns a entity template with the template variables replaced with the Entities',
      description:
        'Returns a entity template with the template variables replaced with the Entities',
      operationId: 'getShowTemplate',
    },
  })
  .post('/api/v1/templates/preview/:hash', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getTemplatePreviewParams,
    headers: ApiModel.getTemplatePreviewHeaders,
    body: ApiModel.getTemplatePreviewBody,
    response: {
      200: t.Void(),
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      default: 'Error',
    },
    detail: {
      tags: ['templates'],
      summary: 'Preview template by hash',
      description: 'Returns a template preview for the given hash',
      operationId: 'getTemplatePreview',
    },
  })
  .post('/api/v1/search', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.postSearchHeaders,
    body: ApiModel.postSearchBody,
    response: {
      200: ApiModel.postSearchResponse200,
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      default: 'Error',
    },
    detail: {
      tags: ['search'],
      summary: 'Search',
      description: 'Performs a search across entities',
      operationId: 'postSearch',
    },
  })
  .get('/api/v1/tokens', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getTokensQuery,
    headers: ApiModel.getTokensHeaders,
    response: {
      200: ApiModel.getTokensResponse200,
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      default: 'Error',
    },
    detail: {
      tags: ['tokens'],
      summary: 'Gets a list of company tokens',
      description:
        'Lists company tokens.\n     *\n     *   Query parameters can be added to performed more fine grained filtering of the tokens, these are handled by the TokenFilters class which defines the methods available',
      operationId: 'getTokens',
    },
  })
  .post('/api/v1/tokens', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: ApiModel.storeTokenQuery,
    headers: ApiModel.storeTokenHeaders,
    body: 'CompanyToken',
    response: {
      200: ApiModel.storeTokenResponse200,
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      default: 'Error',
    },
    detail: {
      tags: ['tokens'],
      summary: 'Adds a token',
      description: 'Adds an token to a company',
      operationId: 'storeToken',
    },
  })
  .get('/api/v1/tokens/:id', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: ApiModel.showTokenParams,
    query: ApiModel.showTokenQuery,
    headers: ApiModel.showTokenHeaders,
    response: {
      200: ApiModel.showTokenResponse200,
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      default: 'Error',
    },
    detail: {
      tags: ['tokens'],
      summary: 'Shows a token',
      description: 'Displays a token by id',
      operationId: 'showToken',
    },
  })
  .put('/api/v1/tokens/:id', ({ params, query, headers, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.updateTokenParams,
    query: ApiModel.updateTokenQuery,
    headers: ApiModel.updateTokenHeaders,
    body: 'CompanyToken',
    response: {
      200: ApiModel.updateTokenResponse200,
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      default: 'Error',
    },
    detail: {
      tags: ['tokens'],
      summary: 'Updates a token',
      description: 'Handles the updating of a token by id',
      operationId: 'updateToken',
    },
  })
  .delete('/api/v1/tokens/:id', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteTokenParams,
    query: ApiModel.deleteTokenQuery,
    headers: ApiModel.deleteTokenHeaders,
    response: {
      200: ApiModel.deleteTokenResponse200,
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      default: 'Error',
    },
    detail: {
      tags: ['tokens'],
      summary: 'Deletes a token',
      description: 'Handles the deletion of a token by id',
      operationId: 'deleteToken',
    },
  })
  .get('/api/v1/tokens/:id/edit', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: ApiModel.editTokenParams,
    query: ApiModel.editTokenQuery,
    headers: ApiModel.editTokenHeaders,
    response: {
      200: ApiModel.editTokenResponse200,
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      default: 'Error',
    },
    detail: {
      tags: ['tokens'],
      summary: 'Shows a token for editting',
      description: 'Displays a token by id',
      operationId: 'editToken',
    },
  })
  .get('/api/v1/tokens/create', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getTokensCreateQuery,
    headers: ApiModel.getTokensCreateHeaders,
    response: {
      200: ApiModel.getTokensCreateResponse200,
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      default: 'Error',
    },
    detail: {
      tags: ['tokens'],
      summary: 'Gets a new blank token object',
      description: 'Returns a blank object with default values',
      operationId: 'getTokensCreate',
    },
  })
  .post('/api/v1/tokens/bulk', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: ApiModel.bulkTokensQuery,
    headers: ApiModel.bulkTokensHeaders,
    body: 'GenericBulkAction',
    response: {
      200: ApiModel.bulkTokensResponse200,
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      default: 'Error',
    },
    detail: {
      tags: ['tokens'],
      summary: 'Performs bulk actions on an array of tokens',
      operationId: 'bulkTokens',
    },
  })
  .get('/api/v1/users', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getUsersQuery,
    headers: ApiModel.getUsersHeaders,
    response: {
      200: ApiModel.getUsersResponse200,
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      default: 'Error',
    },
    detail: {
      tags: ['users'],
      summary: 'Gets a list of users',
      description:
        'Lists users, search and filters allow fine grained lists to be generated.\n\n    Query parameters can be added to performed more fine grained filtering of the users, these are handled by the UserFilters class which defines the methods available',
      operationId: 'getUsers',
    },
  })
  .post('/api/v1/users', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: ApiModel.storeUserQuery,
    headers: ApiModel.storeUserHeaders,
    body: 'UserRequest',
    response: {
      200: ApiModel.storeUserResponse200,
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      default: 'Error',
    },
    detail: {
      tags: ['users'],
      summary: 'Adds a User',
      description: 'Adds an User to the system',
      operationId: 'storeUser',
    },
  })
  .get('/api/v1/users/create', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getUsersCreateQuery,
    headers: ApiModel.getUsersCreateHeaders,
    response: {
      200: ApiModel.getUsersCreateResponse200,
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      default: 'Error',
    },
    detail: {
      tags: ['users'],
      summary: 'Gets a new blank User object',
      description: 'Returns a blank object with default values',
      operationId: 'getUsersCreate',
    },
  })
  .get('/api/v1/users/:user', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: ApiModel.showUserParams,
    query: ApiModel.showUserQuery,
    headers: ApiModel.showUserHeaders,
    response: {
      200: ApiModel.showUserResponse200,
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      default: 'Error',
    },
    detail: {
      tags: ['users'],
      summary: 'Shows an User',
      description: 'Displays an User by id',
      operationId: 'showUser',
    },
  })
  .put('/api/v1/users/:user', ({ params, query, headers, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.updateUserParams,
    query: ApiModel.updateUserQuery,
    headers: ApiModel.updateUserHeaders,
    body: 'UserRequest',
    response: {
      200: ApiModel.updateUserResponse200,
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      default: 'Error',
    },
    detail: {
      tags: ['users'],
      summary: 'Updates an User',
      description: 'Handles the updating of an User by id',
      operationId: 'updateUser',
    },
  })
  .post('/api/v1/users/bulk', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: ApiModel.bulkUsersQuery,
    headers: ApiModel.bulkUsersHeaders,
    body: 'GenericBulkAction',
    response: {
      200: ApiModel.bulkUsersResponse200,
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      default: 'Error',
    },
    detail: {
      tags: ['users'],
      summary: 'Performs bulk actions on an array of users',
      operationId: 'bulkUsers',
    },
  })
  .delete('/api/v1/users/:user/detach_from_company', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: ApiModel.detachUserParams,
    query: ApiModel.detachUserQuery,
    headers: ApiModel.detachUserHeaders,
    response: {
      200: ApiModel.detachUserResponse200,
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      default: 'Error',
    },
    detail: {
      tags: ['users'],
      summary: 'Detach an existing user to a company',
      description: 'Detach an existing user from a company',
      operationId: 'detachUser',
    },
  })
  .post('/api/v1/users/:user/invite', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: ApiModel.inviteUserParams,
    query: ApiModel.inviteUserQuery,
    headers: ApiModel.inviteUserHeaders,
    response: {
      200: ApiModel.inviteUserResponse200,
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      default: 'Error',
    },
    detail: {
      tags: ['users'],
      summary: 'Reconfirm an existing user to a company',
      description: 'Reconfirm an existing user from a company',
      operationId: 'inviteUser',
    },
  })
  .post('/api/v1/user/:user/reconfirm', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: ApiModel.inviteUserReconfirmParams,
    query: ApiModel.inviteUserReconfirmQuery,
    headers: ApiModel.inviteUserReconfirmHeaders,
    response: {
      200: ApiModel.inviteUserReconfirmResponse200,
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      default: 'Error',
    },
    detail: {
      tags: ['users'],
      summary: 'Reconfirm an existing user to a company',
      description: 'Reconfirm an existing user from a company',
      operationId: 'inviteUserReconfirm',
    },
  })
  .get('/api/v1/webhooks', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getWebhooksQuery,
    headers: ApiModel.getWebhooksHeaders,
    response: {
      200: ApiModel.getWebhooksResponse200,
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      default: 'Error',
    },
    detail: {
      tags: ['webhooks'],
      summary: 'Gets a list of Webhooks',
      description:
        'Lists Webhooks, search and filters allow fine grained lists to be generated.\n     *\n     *      Query parameters can be added to performed more fine grained filtering of the Webhooks, these are handled by the WebhookFilters class which defines the methods available',
      operationId: 'getWebhooks',
    },
  })
  .post('/api/v1/webhooks', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: ApiModel.storeWebhookQuery,
    headers: ApiModel.storeWebhookHeaders,
    body: 'Webhook',
    response: {
      200: ApiModel.storeWebhookResponse200,
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      default: 'Error',
    },
    detail: {
      tags: ['webhooks'],
      summary: 'Adds a Webhook',
      description: 'Adds an Webhook to a company',
      operationId: 'storeWebhook',
    },
  })
  .get('/api/v1/webhooks/:webhook', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: ApiModel.showWebhookParams,
    query: ApiModel.showWebhookQuery,
    headers: ApiModel.showWebhookHeaders,
    response: {
      200: ApiModel.showWebhookResponse200,
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      default: 'Error',
    },
    detail: {
      tags: ['webhooks'],
      summary: 'Shows a Webhook',
      description: 'Displays a Webhook by id',
      operationId: 'showWebhook',
    },
  })
  .put('/api/v1/webhooks/:webhook', ({ params, query, headers, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.updateWebhookParams,
    query: ApiModel.updateWebhookQuery,
    headers: ApiModel.updateWebhookHeaders,
    body: 'Webhook',
    response: {
      200: ApiModel.updateWebhookResponse200,
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      default: 'Error',
    },
    detail: {
      tags: ['webhooks'],
      summary: 'Updates a Webhook',
      description: 'Handles the updating of a Webhook by id',
      operationId: 'updateWebhook',
    },
  })
  .delete('/api/v1/webhooks/:webhook', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteWebhookParams,
    query: ApiModel.deleteWebhookQuery,
    headers: ApiModel.deleteWebhookHeaders,
    response: {
      200: ApiModel.deleteWebhookResponse200,
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      default: 'Error',
    },
    detail: {
      tags: ['Webhooks'],
      summary: 'Deletes a Webhook',
      description: 'Handles the deletion of a Webhook by id',
      operationId: 'deleteWebhook',
    },
  })
  .get('/api/v1/webhooks/:webhook/edit', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: ApiModel.editWebhookParams,
    query: ApiModel.editWebhookQuery,
    headers: ApiModel.editWebhookHeaders,
    response: {
      200: ApiModel.editWebhookResponse200,
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      default: 'Error',
    },
    detail: {
      tags: ['webhooks'],
      summary: 'Shows a Webhook for editting',
      description: 'Displays a Webhook by id',
      operationId: 'editWebhook',
    },
  })
  .get('/api/v1/webhooks/create', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getWebhooksCreateQuery,
    headers: ApiModel.getWebhooksCreateHeaders,
    response: {
      200: ApiModel.getWebhooksCreateResponse200,
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      default: 'Error',
    },
    detail: {
      tags: ['webhooks'],
      summary: 'Gets a new blank Webhook object',
      description: 'Returns a blank object with default values',
      operationId: 'getWebhooksCreate',
    },
  })
  .post('/api/v1/webhooks/bulk', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: ApiModel.bulkWebhooksQuery,
    headers: ApiModel.bulkWebhooksHeaders,
    body: 'GenericBulkAction',
    response: {
      200: ApiModel.bulkWebhooksResponse200,
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      default: 'Error',
    },
    detail: {
      tags: ['webhooks'],
      summary: 'Performs bulk actions on an array of Webhooks',
      operationId: 'bulkWebhooks',
    },
  })
  .post('/api/v1/reports/vendors', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.postReportsVendorsHeaders,
    body: ApiModel.postReportsVendorsBody,
    response: {
      200: ApiModel.postReportsVendorsResponse200,
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      default: 'Error',
    },
    detail: {
      tags: ['reports'],
      summary: 'Vendor report',
      description:
        'Generates the vendor report. Returns a hash to fetch the result from /api/v1/reports/preview/{hash}, or emails the report when send_email is true.',
      operationId: 'postReportsVendors',
    },
  })
  .post('/api/v1/reports/purchase_orders', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.postReportsPurchaseOrdersHeaders,
    body: ApiModel.postReportsPurchaseOrdersBody,
    response: {
      200: ApiModel.postReportsPurchaseOrdersResponse200,
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      default: 'Error',
    },
    detail: {
      tags: ['reports'],
      summary: 'Purchase order report',
      description:
        'Generates the purchase order report. Returns a hash to fetch the result from /api/v1/reports/preview/{hash}, or emails the report when send_email is true.',
      operationId: 'postReportsPurchaseOrders',
    },
  })
  .post('/api/v1/reports/purchase_order_items', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.postReportsPurchaseOrderItemsHeaders,
    body: ApiModel.postReportsPurchaseOrderItemsBody,
    response: {
      200: ApiModel.postReportsPurchaseOrderItemsResponse200,
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      default: 'Error',
    },
    detail: {
      tags: ['reports'],
      summary: 'Purchase order item report',
      description:
        'Generates the purchase order line item report. Returns a hash to fetch the result from /api/v1/reports/preview/{hash}, or emails the report when send_email is true.',
      operationId: 'postReportsPurchaseOrderItems',
    },
  })
  .post('/api/v1/reports/recurring_invoice_items', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.postReportsRecurringInvoiceItemsHeaders,
    body: ApiModel.postReportsRecurringInvoiceItemsBody,
    response: {
      200: ApiModel.postReportsRecurringInvoiceItemsResponse200,
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      default: 'Error',
    },
    detail: {
      tags: ['reports'],
      summary: 'Recurring invoice item report',
      description:
        'Generates the recurring invoice line item report. Returns a hash to fetch the result from /api/v1/reports/preview/{hash}, or emails the report when send_email is true.',
      operationId: 'postReportsRecurringInvoiceItems',
    },
  })
  .post('/api/v1/reports/locations', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.postReportsLocationsHeaders,
    body: ApiModel.postReportsLocationsBody,
    response: {
      200: ApiModel.postReportsLocationsResponse200,
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      default: 'Error',
    },
    detail: {
      tags: ['reports'],
      summary: 'Location report',
      description:
        'Generates the location report. Returns a hash to fetch the result from /api/v1/reports/preview/{hash}, or emails the report when send_email is true.',
      operationId: 'postReportsLocations',
    },
  })
  .post('/api/v1/reports/client_locations', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.postReportsClientLocationsHeaders,
    body: ApiModel.postReportsClientLocationsBody,
    response: {
      200: ApiModel.postReportsClientLocationsResponse200,
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      default: 'Error',
    },
    detail: {
      tags: ['reports'],
      summary: 'Client location report',
      description:
        'Generates the location report for client locations. Returns a hash to fetch the result from /api/v1/reports/preview/{hash}, or emails the report when send_email is true.',
      operationId: 'postReportsClientLocations',
    },
  })
  .get('/api/v1/subscriptions/steps', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.getSubscriptionsStepsHeaders,
    response: {
      200: ApiModel.getSubscriptionsStepsResponse200,
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      default: 'Error',
    },
    detail: {
      tags: ['subscriptions'],
      summary: 'List subscription purchase steps',
      description:
        'Returns the steps available for a subscription purchase flow and the steps each one depends on.',
      operationId: 'getSubscriptionsSteps',
    },
  })
  .post('/api/v1/refresh_react', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.postRefreshReactHeaders,
    body: ApiModel.postRefreshReactBody,
    response: {
      200: ApiModel.postRefreshReactResponse200,
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      default: 'Error',
    },
    detail: {
      tags: ['refresh_react'],
      summary: 'Refresh the session for the web app',
      description:
        'Returns the same payload as /api/v1/refresh for the web app, creating a system token for each company where one is missing. Pass current_company=true to return only the current company.',
      operationId: 'postRefreshReact',
    },
  })
  .post('/api/v1/login/precheck', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.postLoginPrecheckHeaders,
    body: ApiModel.postLoginPrecheckBody,
    response: {
      200: ApiModel.postLoginPrecheckResponse200,
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      default: 'Error',
    },
    detail: {
      tags: ['login'],
      summary: 'Check the login methods for an email',
      description:
        'Returns the login methods available for an email address (password, and totp when two factor authentication is enabled), and whether an API secret is required. Responses are padded to a minimum duration, so known and unknown email addresses take the same time.',
      operationId: 'postLoginPrecheck',
    },
  })
  .post('/api/v1/company_gateways/:company_gateway/clone', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postCompanyGatewaysCompanyGatewayCloneParams,
    headers: ApiModel.postCompanyGatewaysCompanyGatewayCloneHeaders,
    response: {
      200: ApiModel.postCompanyGatewaysCompanyGatewayCloneResponse200,
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      default: 'Error',
    },
    detail: {
      tags: ['company_gateways'],
      summary: 'Clone a company gateway',
      description:
        'Creates a copy of the company gateway with "(Clone)" and a timestamp appended to its label, and returns the copy.',
      operationId: 'postCompanyGatewaysCompanyGatewayClone',
    },
  })
  .post('/api/v1/webhooks/:webhook/retry', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postWebhooksWebhookRetryParams,
    headers: ApiModel.postWebhooksWebhookRetryHeaders,
    body: ApiModel.postWebhooksWebhookRetryBody,
    response: {
      200: ApiModel.postWebhooksWebhookRetryResponse200,
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      default: 'Error',
    },
    detail: {
      tags: ['webhooks'],
      summary: 'Resend a webhook',
      description: 'Sends the webhook again for the record given by entity and entity_id.',
      operationId: 'postWebhooksWebhookRetry',
    },
  })
  .post('/api/v1/filters/:entity', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postFiltersEntityParams,
    headers: ApiModel.postFiltersEntityHeaders,
    response: {
      200: ApiModel.postFiltersEntityResponse200,
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      default: 'Error',
    },
    detail: {
      tags: ['filters'],
      summary: 'List bulk actions for an entity',
      description:
        'Returns the bulk actions available for an entity type, such as mark_paid or email for invoices.',
      operationId: 'postFiltersEntity',
    },
  })
  .post('/api/v1/live_preview', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.postLivePreviewHeaders,
    body: ApiModel.postLivePreviewBody,
    response: {
      200: t.Void(),
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      default: 'Error',
    },
    detail: {
      tags: ['live_preview'],
      summary: 'Preview an unsaved entity',
      description:
        'Renders the PDF of an invoice, quote, credit, purchase order or recurring invoice from the request body without saving it.',
      operationId: 'postLivePreview',
    },
  })
  .get('/api/v1/companies/:company/logo', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getCompaniesCompanyLogoParams,
    headers: ApiModel.getCompaniesCompanyLogoHeaders,
    response: {
      200: t.Void(),
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      default: 'Error',
    },
    detail: {
      tags: ['companies'],
      summary: 'Company logo',
      description:
        'Returns the logo image of the current company, or the Invoice Ninja logo when none is set.',
      operationId: 'getCompaniesCompanyLogo',
    },
  })
  .get('/api/v1/documents/:document/download', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getDocumentsDocumentDownloadParams,
    headers: ApiModel.getDocumentsDocumentDownloadHeaders,
    response: {
      200: t.Void(),
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      default: 'Error',
    },
    detail: {
      tags: ['documents'],
      summary: 'Download a document',
      description: 'Returns the file of the document.',
      operationId: 'getDocumentsDocumentDownload',
    },
  })
  .put('/api/v1/company_users/:user', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.putCompanyUsersUserParams,
    headers: ApiModel.putCompanyUsersUserHeaders,
    body: ApiModel.putCompanyUsersUserBody,
    response: {
      200: ApiModel.putCompanyUsersUserResponse200,
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      default: 'Error',
    },
    detail: {
      tags: ['company_users'],
      summary: 'Update a company user',
      description: 'Updates the company user of a user in the current company and returns it.',
      operationId: 'putCompanyUsersUser',
    },
  })
  .put('/api/v1/company_users/:user/flutter_settings', ({ params, query, headers, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.putCompanyUsersUserFlutterSettingsParams,
    query: ApiModel.putCompanyUsersUserFlutterSettingsQuery,
    headers: ApiModel.putCompanyUsersUserFlutterSettingsHeaders,
    body: ApiModel.putCompanyUsersUserFlutterSettingsBody,
    response: {
      200: ApiModel.putCompanyUsersUserFlutterSettingsResponse200,
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      default: 'Error',
    },
    detail: {
      tags: ['company_users'],
      summary: 'Update the flutter settings of a company user',
      description:
        'Applies a patch to the flutter_settings of the authenticated user in the current company and returns the user.\nEach key of flutter_settings is a dot separated path into the stored object; a null value removes that path.\nPaths not named are left as they are, so devices that change different paths do not overwrite each other.\n',
      operationId: 'putCompanyUsersUserFlutterSettings',
    },
  })
  .get('/api/v1/credits', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getCreditsQuery,
    headers: ApiModel.getCreditsHeaders,
    response: {
      200: ApiModel.getCreditsResponse200,
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      429: 'RateLimiterError',
      '5XX': t.Void(),
      default: 'Error',
    },
    detail: {
      tags: ['credits'],
      summary: 'List credits',
      description:
        'Lists credits, search and filters allow fine grained lists to be generated.\n     *\n     *      Query parameters can be added to performed more fine grained filtering of the credits, these are handled by the CreditFilters class which defines the methods available',
      operationId: 'getCredits',
    },
  })
  .post('/api/v1/credits', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: ApiModel.storeCreditQuery,
    headers: ApiModel.storeCreditHeaders,
    body: 'CreditRequest',
    response: {
      200: ApiModel.storeCreditResponse200,
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      429: 'RateLimiterError',
      '5XX': t.Void(),
      default: 'Error',
    },
    detail: {
      tags: ['credits'],
      summary: 'Create credit',
      description: 'Adds an credit to the system',
      operationId: 'storeCredit',
    },
  })
  .get('/api/v1/credits/:credit', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: ApiModel.showCreditParams,
    query: ApiModel.showCreditQuery,
    headers: ApiModel.showCreditHeaders,
    response: {
      200: ApiModel.showCreditResponse200,
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      429: 'RateLimiterError',
      '5XX': t.Void(),
      default: 'Error',
    },
    detail: {
      tags: ['credits'],
      summary: 'Show credit',
      description: 'Displays an credit by id',
      operationId: 'showCredit',
    },
  })
  .put('/api/v1/credits/:credit', ({ params, query, headers, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.updateCreditParams,
    query: ApiModel.updateCreditQuery,
    headers: ApiModel.updateCreditHeaders,
    body: 'CreditRequest',
    response: {
      200: ApiModel.updateCreditResponse200,
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      429: 'RateLimiterError',
      '5XX': t.Void(),
      default: 'Error',
    },
    detail: {
      tags: ['Credits'],
      summary: 'Update credit',
      description: 'Handles the updating of an Credit by id',
      operationId: 'updateCredit',
    },
  })
  .delete('/api/v1/credits/:credit', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteCreditParams,
    query: ApiModel.deleteCreditQuery,
    headers: ApiModel.deleteCreditHeaders,
    response: {
      200: ApiModel.deleteCreditResponse200,
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      429: 'RateLimiterError',
      '5XX': t.Void(),
      default: 'Error',
    },
    detail: {
      tags: ['credits'],
      summary: 'Delete credit',
      description: 'Handles the deletion of an credit by id',
      operationId: 'deleteCredit',
    },
  })
  .get('/api/v1/credits/:credit/edit', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: ApiModel.editCreditParams,
    query: ApiModel.editCreditQuery,
    headers: ApiModel.editCreditHeaders,
    response: {
      200: ApiModel.editCreditResponse200,
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      429: 'RateLimiterError',
      '5XX': t.Void(),
      default: 'Error',
    },
    detail: {
      tags: ['credits'],
      summary: 'Edit credit',
      description: 'Displays an credit by id',
      operationId: 'editCredit',
    },
  })
  .get('/api/v1/credits/create', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getCreditsCreateQuery,
    headers: ApiModel.getCreditsCreateHeaders,
    response: {
      200: ApiModel.getCreditsCreateResponse200,
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      429: 'RateLimiterError',
      '5XX': t.Void(),
      default: 'Error',
    },
    detail: {
      tags: ['credits'],
      summary: 'Blank credit',
      description: 'Returns a blank object with default values',
      operationId: 'getCreditsCreate',
    },
  })
  .post('/api/v1/credits/bulk', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: ApiModel.bulkCreditsQuery,
    headers: ApiModel.bulkCreditsHeaders,
    body: 'GenericBulkAction',
    response: {
      200: ApiModel.bulkCreditsResponse200,
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      429: 'RateLimiterError',
      '5XX': t.Void(),
      default: 'Error',
    },
    detail: { tags: ['credits'], summary: 'Bulk credit actions', operationId: 'bulkCredits' },
  })
  .get('/api/v1/credit/:invitation_key/download', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: ApiModel.downloadCreditParams,
    query: ApiModel.downloadCreditQuery,
    headers: ApiModel.downloadCreditHeaders,
    response: {
      200: t.Void(),
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      429: 'RateLimiterError',
      '5XX': t.Void(),
      default: 'Error',
    },
    detail: {
      tags: ['quotes'],
      summary: 'Download quote PDF',
      description: 'Downloads a specific quote',
      operationId: 'downloadCredit',
    },
  })
  .post('/api/v1/credits/:credit/upload', ({ params, query, headers, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.uploadCreditsParams,
    query: ApiModel.uploadCreditsQuery,
    headers: ApiModel.uploadCreditsHeaders,
    body: ApiModel.uploadCreditsBody,
    response: {
      200: ApiModel.uploadCreditsResponse200,
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      429: 'RateLimiterError',
      '5XX': t.Void(),
      default: 'Error',
    },
    detail: {
      tags: ['credits'],
      summary: 'Upload a credit document',
      description: 'Handles the uploading of a document to a credit',
      operationId: 'uploadCredits',
    },
  })
  .get('/api/v1/credits/:credit/:action', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ApiModel.actionCreditParams,
    headers: ApiModel.actionCreditHeaders,
    response: {
      200: ApiModel.actionCreditResponse200,
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
    },
    detail: {
      tags: ['credits'],
      summary: 'Perform a credit action',
      description:
        'Requires edit access to the credit. Actions include mark_paid, clone_to_credit, mark_sent, archive, restore, delete, email and send_email. Download returns a PDF rather than JSON. This GET endpoint can mutate records and send mail.',
      operationId: 'actionCredit',
    },
  })
  .get('/api/v1/documents/:document', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ApiModel.showDocumentParams,
    headers: ApiModel.showDocumentHeaders,
    response: {
      200: ApiModel.showDocumentResponse200,
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      default: 'Error',
    },
    detail: {
      tags: ['documents'],
      summary: 'Show document metadata',
      description:
        'Returns a document. Requires view access to the document through its related entity.',
      operationId: 'showDocument',
    },
  })
  .put('/api/v1/documents/:document', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.updateDocumentParams,
    headers: ApiModel.updateDocumentHeaders,
    body: 'DocumentUpdateRequest',
    response: {
      200: ApiModel.updateDocumentResponse200,
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      default: 'Error',
    },
    detail: {
      tags: ['documents'],
      summary: 'Update document metadata',
      description:
        'Updates a document and returns it. Requires edit access to the document. Updates metadata and touches its related entity.',
      operationId: 'updateDocument',
    },
  })
  .delete('/api/v1/documents/:document', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteDocumentsDocumentParams,
    headers: ApiModel.deleteDocumentsDocumentHeaders,
    response: {
      200: ApiModel.deleteDocumentsDocumentResponse200,
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      default: 'Error',
    },
    detail: {
      tags: ['documents'],
      summary: 'Delete a document',
      description: 'Deletes a document.',
      operationId: 'deleteDocumentsDocument',
    },
  })
  .get('/api/v1/documents/:document/edit', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ApiModel.editDocumentParams,
    headers: ApiModel.editDocumentHeaders,
    response: {
      200: ApiModel.editDocumentResponse200,
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
    },
    detail: {
      tags: ['documents'],
      summary: 'Get document metadata for editing',
      description: 'Requires edit access to the document.',
      operationId: 'editDocument',
    },
  })
  .post('/api/v1/documents/bulk', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.bulkDocumentHeaders,
    body: 'DocumentBulkRequest',
    response: {
      200: ApiModel.bulkDocumentResponse200,
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
    },
    detail: {
      tags: ['documents'],
      summary: 'Apply an action to documents',
      description:
        'Archive, restore and delete require edit access to each related entity. Download requires document view access and queues ZIP delivery.',
      operationId: 'bulkDocument',
    },
  })
  .get('/api/v1/tags', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getTagsQuery,
    headers: ApiModel.getTagsHeaders,
    response: {
      200: ApiModel.getTagsResponse200,
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      429: 'RateLimiterError',
      default: 'Error',
    },
    detail: {
      tags: ['tags'],
      summary: 'List tags',
      description:
        'Lists company tags for a single taggable entity type.\n\n`entity_type` is required so task tags and project tags never bleed into the same picker.\n',
      operationId: 'getTags',
    },
  })
  .post('/api/v1/tags', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.storeTagHeaders,
    body: 'TagRequest',
    response: {
      200: ApiModel.storeTagResponse200,
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      429: 'RateLimiterError',
      default: 'Error',
    },
    detail: {
      tags: ['tags'],
      summary: 'Create tag',
      description: 'Creates a tag catalog entry for a supported entity type.',
      operationId: 'storeTag',
    },
  })
  .get('/api/v1/tags/create', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.getTagsCreateHeaders,
    response: {
      200: ApiModel.getTagsCreateResponse200,
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      429: 'RateLimiterError',
      default: 'Error',
    },
    detail: {
      tags: ['tags'],
      summary: 'Blank tag',
      description: 'Returns a blank tag object with default values.',
      operationId: 'getTagsCreate',
    },
  })
  .get('/api/v1/tags/:id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ApiModel.showTagParams,
    headers: ApiModel.showTagHeaders,
    response: {
      200: ApiModel.showTagResponse200,
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      404: t.Void(),
      429: 'RateLimiterError',
      default: 'Error',
    },
    detail: {
      tags: ['tags'],
      summary: 'Show tag',
      description: 'Displays a tag by id.',
      operationId: 'showTag',
    },
  })
  .put('/api/v1/tags/:id', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.updateTagParams,
    headers: ApiModel.updateTagHeaders,
    body: ApiModel.updateTagBody,
    response: {
      200: ApiModel.updateTagResponse200,
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      404: t.Void(),
      422: 'ValidationError',
      429: 'RateLimiterError',
      default: 'Error',
    },
    detail: {
      tags: ['tags'],
      summary: 'Update tag',
      description:
        'Updates a tag name or color. `entity_type` is immutable and should not be sent.',
      operationId: 'updateTag',
    },
  })
  .delete('/api/v1/tags/:id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteTagParams,
    headers: ApiModel.deleteTagHeaders,
    response: {
      200: ApiModel.deleteTagResponse200,
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      404: t.Void(),
      429: 'RateLimiterError',
      default: 'Error',
    },
    detail: {
      tags: ['tags'],
      summary: 'Delete tag',
      description: 'Soft-deletes a tag catalog entry and cascades its pivot assignments.',
      operationId: 'deleteTag',
    },
  })
  .get('/api/v1/tags/:id/edit', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ApiModel.editTagParams,
    headers: ApiModel.editTagHeaders,
    response: {
      200: ApiModel.editTagResponse200,
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      404: t.Void(),
      429: 'RateLimiterError',
      default: 'Error',
    },
    detail: {
      tags: ['tags'],
      summary: 'Edit tag',
      description: 'Displays a tag by id for editing.',
      operationId: 'editTag',
    },
  })
  .post('/api/v1/tags/bulk', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: ApiModel.bulkTagsQuery,
    headers: ApiModel.bulkTagsHeaders,
    body: 'TagBulkAction',
    response: {
      200: ApiModel.bulkTagsResponse200,
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      429: 'RateLimiterError',
      default: 'Error',
    },
    detail: {
      tags: ['tags'],
      summary: 'Bulk tag actions',
      description: 'Archives, restores, or deletes multiple tags.',
      operationId: 'bulkTags',
    },
  })
  .get('/api/v1/locations', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getLocationsQuery,
    headers: ApiModel.getLocationsHeaders,
    response: {
      200: ApiModel.getLocationsResponse200,
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      429: 'RateLimiterError',
      default: 'Error',
    },
    detail: {
      tags: ['locations'],
      summary: 'List locations',
      description:
        '##  GET /api/v1/locations\n\nLocations are additional addresses that are applicable to a client. This is useful when a client has multiple addresses for shipping, billing, etc.\n\nWhen retrieving a list of locations you can chain query parameters to filter the dataset. For example:\n\n```html\n/api/v1/locations?name=warehouse*\n```\n\nSorting uses `column|asc` or `column|desc`. Use a single `sort` parameter for one column, or repeated `sort[]` parameters for multi-level ordering (first is primary):\n\n```html\n/api/v1/locations?sort=id|desc\n/api/v1/locations?sort[]=id|desc&sort[]=name|asc\n```\n\nFor pagination, use per_page and page parameters:\n\n```html\n/api/v1/locations?per_page=15&page=2\n```\n\nThe default per_page value is 20.\n',
      operationId: 'getLocations',
    },
  })
  .post('/api/v1/locations', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: ApiModel.storeLocationQuery,
    headers: ApiModel.storeLocationHeaders,
    body: 'LocationRequest',
    response: {
      200: ApiModel.storeLocationResponse200,
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      429: 'RateLimiterError',
      default: 'Error',
    },
    detail: {
      tags: ['locations'],
      summary: 'Create location',
      description: '##  POST /api/v1/locations\n\nAdds a location to a company\n',
      operationId: 'storeLocation',
    },
  })
  .get('/api/v1/locations/:id', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: ApiModel.showLocationParams,
    query: ApiModel.showLocationQuery,
    headers: ApiModel.showLocationHeaders,
    response: {
      200: ApiModel.showLocationResponse200,
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      429: 'RateLimiterError',
      default: 'Error',
    },
    detail: {
      tags: ['locations'],
      summary: 'Show location',
      description: '##  GET /api/v1/locations/{id}\n\nDisplays a location by id\n',
      operationId: 'showLocation',
    },
  })
  .put('/api/v1/locations/:id', ({ params, query, headers, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.updateLocationParams,
    query: ApiModel.updateLocationQuery,
    headers: ApiModel.updateLocationHeaders,
    body: 'LocationRequest',
    response: {
      200: ApiModel.updateLocationResponse200,
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      429: 'RateLimiterError',
      default: 'Error',
    },
    detail: {
      tags: ['locations'],
      summary: 'Update location',
      description: '##  PUT /api/v1/locations/{id}\n\nHandles the updating of a location by id\n',
      operationId: 'updateLocation',
    },
  })
  .delete('/api/v1/locations/:id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteLocationParams,
    headers: ApiModel.deleteLocationHeaders,
    response: {
      200: ApiModel.deleteLocationResponse200,
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      429: 'RateLimiterError',
      default: 'Error',
    },
    detail: {
      tags: ['locations'],
      summary: 'Delete location',
      description:
        '##  DELETE /api/v1/locations/{id}\n\nHandles the deletion of a location by id\n',
      operationId: 'deleteLocation',
    },
  })
  .get('/api/v1/locations/:id/edit', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: ApiModel.editLocationParams,
    query: ApiModel.editLocationQuery,
    headers: ApiModel.editLocationHeaders,
    response: {
      200: ApiModel.editLocationResponse200,
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      429: 'RateLimiterError',
      default: 'Error',
    },
    detail: {
      tags: ['locations'],
      summary: 'Edit location',
      description:
        '##  GET /api/v1/locations/{id}/edit\n\nDisplays a location by id for editing. Requires edit access to the location.\n',
      operationId: 'editLocation',
    },
  })
  .get('/api/v1/locations/create', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getLocationsCreateQuery,
    headers: ApiModel.getLocationsCreateHeaders,
    response: {
      200: ApiModel.getLocationsCreateResponse200,
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      429: 'RateLimiterError',
      default: 'Error',
    },
    detail: {
      tags: ['locations'],
      summary: 'Blank Location',
      description:
        '##  GET /api/v1/locations/create\n\nReturns a blank object with default values\n',
      operationId: 'getLocationsCreate',
    },
  })
  .post('/api/v1/locations/bulk', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: ApiModel.bulkLocationsQuery,
    headers: ApiModel.bulkLocationsHeaders,
    body: 'GenericBulkAction',
    response: {
      200: ApiModel.bulkLocationsResponse200,
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      429: 'RateLimiterError',
      default: 'Error',
    },
    detail: {
      tags: ['locations'],
      summary: 'Bulk location actions',
      description:
        "##  POST /api/v1/locations/bulk\n\nBulk actions allow to make changes to multiple locations in a single request. The following actions are supported:\n\n- archive\n- restore\n- delete\n\nAll of these actions require an array of location ids to perform the requested action on ie.\n\n\"ids\":['id1','id2']\n",
      operationId: 'bulkLocations',
    },
  })
  .get('/api/v1/recurring_invoices', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getRecurringInvoicesQuery,
    headers: ApiModel.getRecurringInvoicesHeaders,
    response: {
      200: ApiModel.getRecurringInvoicesResponse200,
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      429: 'RateLimiterError',
      '5XX': t.Void(),
      default: 'Error',
    },
    detail: {
      tags: ['Recurring Invoices'],
      summary: 'List recurring invoices',
      description:
        '## GET /api/v1/recurring_invoices\n\nLists invoices with the option to chain multiple query parameters allowing fine grained filtering of the list.  \n',
      operationId: 'getRecurringInvoices',
    },
  })
  .post('/api/v1/recurring_invoices', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: ApiModel.storeRecurringInvoiceQuery,
    headers: ApiModel.storeRecurringInvoiceHeaders,
    body: 'RecurringInvoiceRequest',
    response: {
      200: ApiModel.storeRecurringInvoiceResponse200,
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      429: 'RateLimiterError',
      '5XX': t.Void(),
      default: 'Error',
    },
    detail: {
      tags: ['Recurring Invoices'],
      summary: 'Create recurring invoice',
      description: '## POST /api/v1/recurring_invoices\n\nAdds a Recurring Invoice to the system\n',
      operationId: 'storeRecurringInvoice',
    },
  })
  .get('/api/v1/recurring_invoices/:id', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: ApiModel.showRecurringInvoiceParams,
    query: ApiModel.showRecurringInvoiceQuery,
    headers: ApiModel.showRecurringInvoiceHeaders,
    response: {
      200: ApiModel.showRecurringInvoiceResponse200,
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      429: 'RateLimiterError',
      '5XX': t.Void(),
      default: 'Error',
    },
    detail: {
      tags: ['Recurring Invoices'],
      summary: 'Show recurring invoice',
      description: 'Displays an RecurringInvoice by id',
      operationId: 'showRecurringInvoice',
    },
  })
  .put('/api/v1/recurring_invoices/:id', ({ params, query, headers, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.updateRecurringInvoiceParams,
    query: ApiModel.updateRecurringInvoiceQuery,
    headers: ApiModel.updateRecurringInvoiceHeaders,
    body: 'RecurringInvoiceRequest',
    response: {
      200: ApiModel.updateRecurringInvoiceResponse200,
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      429: 'RateLimiterError',
      '5XX': t.Void(),
      default: 'Error',
    },
    detail: {
      tags: ['Recurring Invoices'],
      summary: 'Update recurring invoice',
      description: 'Handles the updating of an RecurringInvoice by id',
      operationId: 'updateRecurringInvoice',
    },
  })
  .delete('/api/v1/recurring_invoices/:id', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteRecurringInvoiceParams,
    query: ApiModel.deleteRecurringInvoiceQuery,
    headers: ApiModel.deleteRecurringInvoiceHeaders,
    response: {
      200: ApiModel.deleteRecurringInvoiceResponse200,
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      429: 'RateLimiterError',
      '5XX': t.Void(),
      default: 'Error',
    },
    detail: {
      tags: ['Recurring Invoices'],
      summary: 'Delete recurring invoice',
      description: 'Handles the deletion of an RecurringInvoice by id',
      operationId: 'deleteRecurringInvoice',
    },
  })
  .get('/api/v1/recurring_invoices/:id/edit', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: ApiModel.editRecurringInvoiceParams,
    query: ApiModel.editRecurringInvoiceQuery,
    headers: ApiModel.editRecurringInvoiceHeaders,
    response: {
      200: ApiModel.editRecurringInvoiceResponse200,
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      429: 'RateLimiterError',
      '5XX': t.Void(),
      default: 'Error',
    },
    detail: {
      tags: ['Recurring Invoices'],
      summary: 'Edit recurring invoice',
      description: 'Displays an RecurringInvoice by id',
      operationId: 'editRecurringInvoice',
    },
  })
  .get('/api/v1/recurring_invoices/create', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getRecurringInvoicesCreateQuery,
    headers: ApiModel.getRecurringInvoicesCreateHeaders,
    response: {
      200: ApiModel.getRecurringInvoicesCreateResponse200,
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      429: 'RateLimiterError',
      '5XX': t.Void(),
      default: 'Error',
    },
    detail: {
      tags: ['Recurring Invoices'],
      summary: 'Blank recurring invoice',
      description: 'Returns a blank object with default values',
      operationId: 'getRecurringInvoicesCreate',
    },
  })
  .post('/api/v1/recurring_invoices/bulk', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: ApiModel.bulkRecurringInvoicesQuery,
    headers: ApiModel.bulkRecurringInvoicesHeaders,
    body: ApiModel.bulkRecurringInvoicesBody,
    response: {
      200: ApiModel.bulkRecurringInvoicesResponse200,
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      429: 'RateLimiterError',
      '5XX': t.Void(),
      default: 'Error',
    },
    detail: {
      tags: ['Recurring Invoices'],
      summary: 'Bulk recurring invoice actions',
      description: 'There are multiple actions that are available including:\n',
      operationId: 'bulkRecurringInvoices',
    },
  })
  .post('/api/v1/recurring_invoices/:id/upload', ({ params, query, headers, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.uploadRecurringInvoiceParams,
    query: ApiModel.uploadRecurringInvoiceQuery,
    headers: ApiModel.uploadRecurringInvoiceHeaders,
    body: ApiModel.uploadRecurringInvoiceBody,
    response: {
      200: ApiModel.uploadRecurringInvoiceResponse200,
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      429: 'RateLimiterError',
      '5XX': t.Void(),
      default: 'Error',
    },
    detail: {
      tags: ['Recurring Invoices'],
      summary: 'Add recurring invoice document',
      description: 'Handles the uploading of a document to a recurring_invoice',
      operationId: 'uploadRecurringInvoice',
    },
  })
  .get('/api/v1/tasks', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getTasksQuery,
    headers: ApiModel.getTasksHeaders,
    response: {
      200: ApiModel.getTasksResponse200,
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      429: 'RateLimiterError',
      '5XX': t.Void(),
      default: 'Error',
    },
    detail: {
      tags: ['tasks'],
      summary: 'List tasks',
      description:
        'Lists tasks, search and filters allow fine grained lists to be generated.\n     *\n     *   Query parameters can be added to performed more fine grained filtering of the tasks, these are handled by the TaskFilters class which defines the methods available',
      operationId: 'getTasks',
    },
  })
  .post('/api/v1/tasks', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: ApiModel.storeTaskQuery,
    headers: ApiModel.storeTaskHeaders,
    body: 'TaskRequest',
    response: {
      200: ApiModel.storeTaskResponse200,
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      429: 'RateLimiterError',
      '5XX': t.Void(),
      default: 'Error',
    },
    detail: {
      tags: ['tasks'],
      summary: 'Create task',
      description: 'Adds an task to a company',
      operationId: 'storeTask',
    },
  })
  .get('/api/v1/tasks/:id', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: ApiModel.showTaskParams,
    query: ApiModel.showTaskQuery,
    headers: ApiModel.showTaskHeaders,
    response: {
      200: ApiModel.showTaskResponse200,
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      429: 'RateLimiterError',
      '5XX': t.Void(),
      default: 'Error',
    },
    detail: {
      tags: ['tasks'],
      summary: 'Show task',
      description: 'Displays a task by id',
      operationId: 'showTask',
    },
  })
  .put('/api/v1/tasks/:id', ({ params, query, headers, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.updateTaskParams,
    query: ApiModel.updateTaskQuery,
    headers: ApiModel.updateTaskHeaders,
    body: 'TaskRequest',
    response: {
      200: ApiModel.updateTaskResponse200,
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      429: 'RateLimiterError',
      '5XX': t.Void(),
      default: 'Error',
    },
    detail: {
      tags: ['tasks'],
      summary: 'Update task',
      description: 'Handles the updating of a task by id',
      operationId: 'updateTask',
    },
  })
  .delete('/api/v1/tasks/:id', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteTaskParams,
    query: ApiModel.deleteTaskQuery,
    headers: ApiModel.deleteTaskHeaders,
    response: {
      200: ApiModel.deleteTaskResponse200,
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      429: 'RateLimiterError',
      '5XX': t.Void(),
      default: 'Error',
    },
    detail: {
      tags: ['tasks'],
      summary: 'Delete task',
      description: 'Handles the deletion of a task by id',
      operationId: 'deleteTask',
    },
  })
  .get('/api/v1/tasks/:id/edit', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: ApiModel.editTaskParams,
    query: ApiModel.editTaskQuery,
    headers: ApiModel.editTaskHeaders,
    response: {
      200: ApiModel.editTaskResponse200,
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      429: 'RateLimiterError',
      '5XX': t.Void(),
      default: 'Error',
    },
    detail: {
      tags: ['tasks'],
      summary: 'Edit task',
      description: 'Displays a task by id',
      operationId: 'editTask',
    },
  })
  .get('/api/v1/tasks/create', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getTasksCreateQuery,
    headers: ApiModel.getTasksCreateHeaders,
    response: {
      200: ApiModel.getTasksCreateResponse200,
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      429: 'RateLimiterError',
      '5XX': t.Void(),
      default: 'Error',
    },
    detail: {
      tags: ['tasks'],
      summary: 'Blank task',
      description: 'Returns a blank task with default values',
      operationId: 'getTasksCreate',
    },
  })
  .post('/api/v1/tasks/bulk', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: ApiModel.bulkTasksQuery,
    headers: ApiModel.bulkTasksHeaders,
    body: 'GenericBulkAction',
    response: {
      200: ApiModel.bulkTasksResponse200,
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      429: 'RateLimiterError',
      '5XX': t.Void(),
      default: 'Error',
    },
    detail: { tags: ['tasks'], summary: 'Bulk task actions', operationId: 'bulkTasks' },
  })
  .post('/api/v1/tasks/:id/upload', ({ params, query, headers, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.uploadTaskParams,
    query: ApiModel.uploadTaskQuery,
    headers: ApiModel.uploadTaskHeaders,
    body: ApiModel.uploadTaskBody,
    response: {
      200: ApiModel.uploadTaskResponse200,
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      429: 'RateLimiterError',
      '5XX': t.Void(),
      default: 'Error',
    },
    detail: {
      tags: ['tasks'],
      summary: 'Uploads a task document',
      description: 'Handles the uploading of a document to a task',
      operationId: 'uploadTask',
    },
  })
  .post('/api/v1/tasks/sort', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: ApiModel.sortTasksQuery,
    headers: ApiModel.sortTasksHeaders,
    body: 'TaskSortRequest',
    response: {
      200: ApiModel.sortTasksResponse200,
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      429: 'RateLimiterError',
      '5XX': t.Void(),
      default: 'Error',
    },
    detail: {
      tags: ['tasks'],
      summary: 'Sort tasks on KanBan',
      description: 'Sorts tasks after drag and drop on the KanBan.',
      operationId: 'sortTasks',
    },
  })
  .post('/api/v1/designs/set/default', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.setDefaultDesignHeaders,
    body: 'DesignDefaultRequest',
    response: {
      200: ApiModel.setDefaultDesignResponse200,
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      default: 'Error',
    },
    detail: {
      tags: ['designs'],
      summary: 'Apply a default design',
      description:
        'Sets a design as the default for an entity at the company, group or client settings level. Administrator only. Updates existing entities at company, group settings or client scope.',
      operationId: 'setDefaultDesign',
    },
  })
  .get('/api/v1/quotes', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getQuotesQuery,
    headers: ApiModel.getQuotesHeaders,
    response: {
      200: ApiModel.getQuotesResponse200,
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      429: 'RateLimiterError',
      '5XX': t.Void(),
      default: 'Error',
    },
    detail: {
      tags: ['quotes'],
      summary: 'List quotes',
      description:
        '## GET /api/v1/quotes\n\nLists quotes, search and filters allow fine grained lists to be generated.\n\nQuery parameters can be added to performed more fine grained filtering of the quotes, these are handled by the QuoteFilters class which defines the methods available\n',
      operationId: 'getQuotes',
    },
  })
  .post('/api/v1/quotes', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: ApiModel.storeQuoteQuery,
    headers: ApiModel.storeQuoteHeaders,
    body: 'QuoteRequest',
    response: {
      200: ApiModel.storeQuoteResponse200,
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      429: 'RateLimiterError',
      '5XX': t.Void(),
      default: 'Error',
    },
    detail: {
      tags: ['quotes'],
      summary: 'Create quote',
      description:
        '## POST /api/v1/quotes\nCreates an quote for a client.\n\nTriggered actions are available when updating or creating an quote.\n\nThese are query parameters that can be chained in order to perform additional actions on the entity, these include:\n\n```\n?send_email=true [Saves and sends the quote]\n?mark_sent=true [Saves and marks the quote as sent]\n?approve=true [Saves and approves the quote]\n?convert=true [Saves and converts the quote to an invoice]\n?save_default_footer=true [Saves the current footer as the default footer]\n?save_default_terms=true [Saves the current terms as the default terms]\n\n```\n',
      operationId: 'storeQuote',
    },
  })
  .get('/api/v1/quotes/:id', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: ApiModel.showQuoteParams,
    query: ApiModel.showQuoteQuery,
    headers: ApiModel.showQuoteHeaders,
    response: {
      200: ApiModel.showQuoteResponse200,
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      429: 'RateLimiterError',
      '5XX': t.Void(),
      default: 'Error',
    },
    detail: {
      tags: ['quotes'],
      summary: 'Show quote',
      description: '## GET /api/v1/quotes/{id}\n\nDisplays an Quote by id\n',
      operationId: 'showQuote',
    },
  })
  .put('/api/v1/quotes/:id', ({ params, query, headers, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.updateQuoteParams,
    query: ApiModel.updateQuoteQuery,
    headers: ApiModel.updateQuoteHeaders,
    body: 'QuoteRequest',
    response: {
      200: ApiModel.updateQuoteResponse200,
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      429: 'RateLimiterError',
      '5XX': t.Void(),
      default: 'Error',
    },
    detail: {
      tags: ['quotes'],
      summary: 'Update quote',
      description:
        '## PUT /api/v1/quotes/{id}\n\nHandles the updating of an Quote by id.\n\nTriggered actions are available when updating or creating an quote.\n\nThese are query parameters that can be chained in order to perform additional actions on the entity, these include:\n\n```\n?send_email=true [Saves and sends the quote]\n?mark_sent=true [Saves and marks the quote as sent]\n?approve=true [Saves and approves the quote]\n?convert=true [Saves and converts the quote to an invoice]\n?save_default_footer=true [Saves the current footer as the default footer]\n?save_default_terms=true [Saves the current terms as the default terms]\n\n```\n',
      operationId: 'updateQuote',
    },
  })
  .delete('/api/v1/quotes/:id', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteQuoteParams,
    query: ApiModel.deleteQuoteQuery,
    headers: ApiModel.deleteQuoteHeaders,
    response: {
      200: ApiModel.deleteQuoteResponse200,
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      429: 'RateLimiterError',
      '5XX': t.Void(),
      default: 'Error',
    },
    detail: {
      tags: ['quotes'],
      summary: 'Delete quote',
      description: '## DELETE /api/v1/quotes/{id}\n\nHandles the deletion of an Quote by id.\n',
      operationId: 'deleteQuote',
    },
  })
  .get('/api/v1/quotes/:id/edit', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: ApiModel.editQuoteParams,
    query: ApiModel.editQuoteQuery,
    headers: ApiModel.editQuoteHeaders,
    response: {
      200: ApiModel.editQuoteResponse200,
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      429: 'RateLimiterError',
      '5XX': t.Void(),
      default: 'Error',
    },
    detail: {
      tags: ['quotes'],
      summary: 'Edit quote',
      description: '## GET /api/v1/quotes/{id}/edit\n\nDisplays an Quote by id for editting\n',
      operationId: 'editQuote',
    },
  })
  .get('/api/v1/quotes/create', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getQuotesCreateQuery,
    headers: ApiModel.getQuotesCreateHeaders,
    response: {
      200: ApiModel.getQuotesCreateResponse200,
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      429: 'RateLimiterError',
      '5XX': t.Void(),
      default: 'Error',
    },
    detail: {
      tags: ['quotes'],
      summary: 'Blank quote',
      description: '## GET /api/v1/quotes/create\n\nReturns a blank object with default values\n',
      operationId: 'getQuotesCreate',
    },
  })
  .post('/api/v1/quotes/bulk', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: ApiModel.bulkQuotesQuery,
    headers: ApiModel.bulkQuotesHeaders,
    body: ApiModel.bulkQuotesBody,
    response: {
      200: ApiModel.bulkQuotesResponse200,
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      429: 'RateLimiterError',
      '5XX': t.Void(),
      default: 'Error',
    },
    detail: {
      tags: ['quotes'],
      summary: 'Bulk quote actions',
      description: '## POST /api/v1/quotes/bulk\n\nPerforms bulk actions on an array of quotes\n',
      operationId: 'bulkQuotes',
    },
  })
  .get('/api/v1/quotes/:id/:action', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: ApiModel.actionQuoteParams,
    query: ApiModel.actionQuoteQuery,
    headers: ApiModel.actionQuoteHeaders,
    response: {
      200: ApiModel.actionQuoteResponse200,
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      429: 'RateLimiterError',
      '5XX': t.Void(),
      default: 'Error',
    },
    detail: {
      tags: ['quotes'],
      summary: 'Performs a custom action on an Quote',
      description:
        'Performs a custom action on an Quote.\n\n    The current range of actions are as follows\n    - clone_to_quote\n    - history\n    - delivery_note\n    - mark_paid\n    - download\n    - archive\n    - delete\n    - convert\n    - convert_to_invoice\n    - email',
      operationId: 'actionQuote',
    },
  })
  .get('/api/v1/quote/:invitation_key/download', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: ApiModel.downloadQuoteParams,
    query: ApiModel.downloadQuoteQuery,
    headers: ApiModel.downloadQuoteHeaders,
    response: {
      200: t.Void(),
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      429: 'RateLimiterError',
      '5XX': t.Void(),
      default: 'Error',
    },
    detail: {
      tags: ['quotes'],
      summary: 'Download quote PDF',
      description: 'Downloads a specific quote',
      operationId: 'downloadQuote',
    },
  })
  .post('/api/v1/quotes/:id/upload', ({ params, query, headers, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.uploadQuoteParams,
    query: ApiModel.uploadQuoteQuery,
    headers: ApiModel.uploadQuoteHeaders,
    body: ApiModel.uploadQuoteBody,
    response: {
      200: ApiModel.uploadQuoteResponse200,
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      429: 'RateLimiterError',
      '5XX': t.Void(),
      default: 'Error',
    },
    detail: {
      tags: ['quotes'],
      summary: 'Upload a quote document',
      description: 'Handles the uploading of a document to a quote',
      operationId: 'uploadQuote',
    },
  })
  .get('/api/v1/invoices', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getInvoicesQuery,
    headers: ApiModel.getInvoicesHeaders,
    response: {
      200: ApiModel.getInvoicesResponse200,
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      429: 'RateLimiterError',
      '5XX': t.Void(),
      default: 'Error',
    },
    detail: {
      tags: ['invoices'],
      summary: 'List invoices',
      description:
        '##  GET /api/v1/invoices\n\nLists invoices with the option to chain multiple query parameters allowing fine grained filtering of the list.  \n',
      operationId: 'getInvoices',
    },
  })
  .post('/api/v1/invoices', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: ApiModel.storeInvoiceQuery,
    headers: ApiModel.storeInvoiceHeaders,
    body: 'InvoiceRequest',
    response: {
      200: ApiModel.storeInvoiceResponse200,
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      429: 'RateLimiterError',
      '5XX': t.Void(),
      default: 'Error',
    },
    detail: {
      tags: ['invoices'],
      summary: 'Create invoice',
      description:
        '## POST /api/v1/invoices\nCreates an invoice for a client.\n\nTriggered actions are available when updating or creating an invoice.\n\nThese are query parameters that can be chained in order to perform additional actions on the entity, these include:\n\n  ```\n  ?send_email=true [Saves and sends the invoice]\n  ?mark_sent=true [Saves and marks the invoice as sent]\n  ?paid=true [Saves and marks the invoice as paid]\n  ?amount_paid=100 [Saves and marks the invoice as paid with the given amount]\n  ?cancel=true [Saves and marks the invoice as cancelled]\n  ?save_default_footer=true [Saves the current footer as the default footer]\n  ?save_default_terms=true [Saves the current terms as the default terms]\n  ?retry_e_send=true [Saves and retries the e-send for the invoice]\n  ?redirect=https://example.com [Saves and redirects to the given url]\n  ```\n',
      operationId: 'storeInvoice',
    },
  })
  .get('/api/v1/invoices/:invoice', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: ApiModel.showInvoiceParams,
    query: ApiModel.showInvoiceQuery,
    headers: ApiModel.showInvoiceHeaders,
    response: {
      200: ApiModel.showInvoiceResponse200,
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      429: 'RateLimiterError',
      '5XX': t.Void(),
      default: 'Error',
    },
    detail: {
      tags: ['invoices'],
      summary: 'Show invoice',
      description: '## GET /api/v1/invoices/{id}\n\nDisplays an invoice by id\n',
      operationId: 'showInvoice',
    },
  })
  .put('/api/v1/invoices/:invoice', ({ params, query, headers, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.updateInvoiceParams,
    query: ApiModel.updateInvoiceQuery,
    headers: ApiModel.updateInvoiceHeaders,
    body: 'InvoiceRequest',
    response: {
      200: ApiModel.updateInvoiceResponse200,
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      429: 'RateLimiterError',
      '5XX': t.Void(),
      default: 'Error',
    },
    detail: {
      tags: ['invoices'],
      summary: 'Update invoice',
      description:
        '## PUT /api/v1/invoices/{id}\nHandles the updating of an invoice by id.\n\nTriggered actions are available when updating or creating an invoice.  \nThese are query parameters that can be chained in order to perform additional actions on the entity, these include:\n\n  ```\n  ?send_email=true [Saves and sends the invoice]\n  ?mark_sent=true [Saves and marks the invoice as sent]\n  ?paid=true [Saves and marks the invoice as paid]\n  ?amount_paid=100 [Saves and marks the invoice as paid with the given amount]\n  ?cancel=true [Saves and marks the invoice as cancelled]\n  ?save_default_footer=true [Saves the current footer as the default footer]\n  ?save_default_terms=true [Saves the current terms as the default terms]\n  ?retry_e_send=true [Saves and retries the e-send for the invoice]\n  ?redirect=https://example.com [Saves and redirects to the given url]\n  ```\n',
      operationId: 'updateInvoice',
    },
  })
  .delete('/api/v1/invoices/:invoice', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteInvoiceParams,
    query: ApiModel.deleteInvoiceQuery,
    headers: ApiModel.deleteInvoiceHeaders,
    response: {
      200: ApiModel.deleteInvoiceResponse200,
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      429: 'RateLimiterError',
      '5XX': t.Void(),
      default: 'Error',
    },
    detail: {
      tags: ['invoices'],
      summary: 'Delete invoice',
      description: '## DELETE /api/v1/invoices/{id}\n\nHandles the deletion of an invoice by id.\n',
      operationId: 'deleteInvoice',
    },
  })
  .get('/api/v1/invoices/:invoice/edit', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: ApiModel.editInvoiceParams,
    query: ApiModel.editInvoiceQuery,
    headers: ApiModel.editInvoiceHeaders,
    response: {
      200: ApiModel.editInvoiceResponse200,
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      429: 'RateLimiterError',
      '5XX': t.Void(),
      default: 'Error',
    },
    detail: {
      tags: ['invoices'],
      summary: 'Edit invoice',
      description: '## GET /api/v1/invoices/{id}/edit\n\nDisplays an invoice by id for editting\n',
      operationId: 'editInvoice',
    },
  })
  .get('/api/v1/invoices/create', () => { throw new Error('Not implemented') }, {
    response: {
      200: ApiModel.getInvoiceCreateResponse200,
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      429: 'RateLimiterError',
      '5XX': t.Void(),
      default: 'Error',
    },
    detail: {
      tags: ['invoices'],
      summary: 'Blank invoice',
      description: '## GET /api/v1/invoices/create\n\nReturns a blank object with default values\n',
      operationId: 'getInvoiceCreate',
    },
  })
  .post('/api/v1/invoices/bulk', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: ApiModel.bulkInvoicesQuery,
    headers: ApiModel.bulkInvoicesHeaders,
    body: ApiModel.bulkInvoicesBody,
    response: {
      200: ApiModel.bulkInvoicesResponse200,
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      429: 'RateLimiterError',
      '5XX': t.Void(),
      default: 'Error',
    },
    detail: {
      tags: ['invoices'],
      summary: 'Bulk invoice actions',
      description:
        '## POST /api/v1/invoices/bulk\n\nThere are multiple actions that are available including:  \n',
      operationId: 'bulkInvoices',
    },
  })
  .get('/api/v1/invoices/:invoice/:action', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: ApiModel.actionInvoiceParams,
    query: ApiModel.actionInvoiceQuery,
    headers: ApiModel.actionInvoiceHeaders,
    response: {
      200: ApiModel.actionInvoiceResponse200,
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      429: 'RateLimiterError',
      '5XX': t.Void(),
      default: 'Error',
    },
    detail: {
      tags: ['invoices'],
      summary: 'Custom invoice action',
      description:
        'Performs a custom action on an invoice.  \nThe current range of actions are as follows  \n- clone_to_invoice  \n- clone_to_quote  \n- history  \n- delivery_note  \n- mark_paid  \n- download  \n- archive  \n- delete  \n- email  \n',
      operationId: 'actionInvoice',
    },
  })
  .get('/api/v1/invoice/:invitation_key/download', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: ApiModel.downloadInvoiceByInvitationParams,
    query: ApiModel.downloadInvoiceByInvitationQuery,
    headers: ApiModel.downloadInvoiceByInvitationHeaders,
    response: {
      200: t.Void(),
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      429: 'RateLimiterError',
      '5XX': t.Void(),
      default: 'Error',
    },
    detail: {
      tags: ['invoices'],
      summary: 'Download invoice PDF',
      description:
        "## GET /api/v1/invoice/{invitation_key}/download\n\nDownloads the invoice PDF by an invitation key: the key in the link a client contact receives.\nTo download by the invoice's hashed id, use /api/v1/invoices/{id}/download.\n",
      operationId: 'downloadInvoiceByInvitation',
    },
  })
  .get('/api/v1/invoices/:invoice/download', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ApiModel.downloadInvoiceParams,
    headers: ApiModel.downloadInvoiceHeaders,
    response: {
      200: t.Void(),
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      404: t.Void(),
      429: 'RateLimiterError',
      '5XX': t.Void(),
      default: 'Error',
    },
    detail: {
      tags: ['invoices'],
      summary: 'Download invoice PDF by id',
      description:
        "## GET /api/v1/invoices/{id}/download\n\nDownloads the invoice PDF by the invoice's hashed id.\nTo download with the invitation key from a client contact's link instead, use /api/v1/invoice/{invitation_key}/download.\n",
      operationId: 'downloadInvoice',
    },
  })
  .get('/api/v1/invoices/:invoice/delivery_note', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getInvoiceDeliveryNoteParams,
    query: ApiModel.getInvoiceDeliveryNoteQuery,
    headers: ApiModel.getInvoiceDeliveryNoteHeaders,
    response: {
      200: t.Void(),
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      429: 'RateLimiterError',
      '5XX': t.Void(),
      default: 'Error',
    },
    detail: {
      tags: ['invoices'],
      summary: 'Download delivery note',
      description:
        '## GET /api/v1/invoices/{id}/delivery_note\n\nDownloads a specific invoice delivery notes\n',
      operationId: 'getInvoiceDeliveryNote',
    },
  })
  .post('/api/v1/invoices/:invoice/upload', ({ params, query, headers, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.uploadInvoiceDocumentParams,
    query: ApiModel.uploadInvoiceDocumentQuery,
    headers: ApiModel.uploadInvoiceDocumentHeaders,
    body: ApiModel.uploadInvoiceDocumentBody,
    response: {
      200: ApiModel.uploadInvoiceDocumentResponse200,
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      429: 'RateLimiterError',
      '5XX': t.Void(),
      default: 'Error',
    },
    detail: {
      tags: ['invoices'],
      summary: 'Add invoice document',
      description:
        '## POST /api/v1/invoices/{id}/upload\n\nHandles the uploading of a document to a invoice\n',
      operationId: 'uploadInvoiceDocument',
    },
  })
  .post('/api/v1/invoices/:invoice/payment_schedule', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.setInvoicePaymentScheduleParams,
    headers: ApiModel.setInvoicePaymentScheduleHeaders,
    body: 'InvoicePaymentScheduleRequest',
    response: {
      200: ApiModel.setInvoicePaymentScheduleResponse200,
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      default: 'Error',
    },
    detail: {
      tags: ['invoices'],
      summary: 'Create an invoice payment schedule',
      description:
        'Creates a payment schedule for the invoice from the schedule in the request body, and returns the invoice. Requires edit access to the invoice. Creates a payment scheduler using the existing scheduler repository.',
      operationId: 'setInvoicePaymentSchedule',
    },
  })
  .delete('/api/v1/invoices/:invoice/payment_schedule', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteInvoicePaymentScheduleParams,
    headers: ApiModel.deleteInvoicePaymentScheduleHeaders,
    response: {
      200: ApiModel.deleteInvoicePaymentScheduleResponse200,
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
    },
    detail: {
      tags: ['invoices'],
      summary: 'Delete an invoice payment schedule',
      description:
        'Requires edit access to the invoice. Deletes its payment scheduler and resets partial payment fields.',
      operationId: 'deleteInvoicePaymentSchedule',
    },
  })
  .post('/api/v1/invoices/update_reminders', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.updateInvoiceRemindersHeaders,
    response: {
      200: ApiModel.updateInvoiceRemindersResponse200,
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      default: 'Error',
    },
    detail: {
      tags: ['invoices'],
      summary: 'Recalculate company invoice reminders',
      description:
        'Queues a job that recalculates the next reminder date of every open invoice of the company. Administrator only. Dispatches the existing reminder update job for the authenticated company.',
      operationId: 'updateInvoiceReminders',
    },
  })
  .get('/api/v1/projects', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getProjectsQuery,
    headers: ApiModel.getProjectsHeaders,
    response: {
      200: ApiModel.getProjectsResponse200,
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      429: 'RateLimiterError',
      '5XX': t.Void(),
      default: 'Error',
    },
    detail: {
      tags: ['projects'],
      summary: 'List projects',
      description: 'Lists projects',
      operationId: 'getProjects',
    },
  })
  .post('/api/v1/projects', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: ApiModel.storeProjectQuery,
    headers: ApiModel.storeProjectHeaders,
    body: 'ProjectRequest',
    response: {
      200: ApiModel.storeProjectResponse200,
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      429: 'RateLimiterError',
      '5XX': t.Void(),
      default: 'Error',
    },
    detail: {
      tags: ['projects'],
      summary: 'Create project',
      description: 'Adds an project to a company',
      operationId: 'storeProject',
    },
  })
  .get('/api/v1/projects/:id', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: ApiModel.showProjectParams,
    query: ApiModel.showProjectQuery,
    headers: ApiModel.showProjectHeaders,
    response: {
      200: ApiModel.showProjectResponse200,
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      429: 'RateLimiterError',
      '5XX': t.Void(),
      default: 'Error',
    },
    detail: {
      tags: ['projects'],
      summary: 'Show project',
      description: 'Displays a project by id',
      operationId: 'showProject',
    },
  })
  .put('/api/v1/projects/:id', ({ params, query, headers, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.updateProjectParams,
    query: ApiModel.updateProjectQuery,
    headers: ApiModel.updateProjectHeaders,
    body: 'ProjectRequest',
    response: {
      200: ApiModel.updateProjectResponse200,
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      429: 'RateLimiterError',
      '5XX': t.Void(),
      default: 'Error',
    },
    detail: {
      tags: ['projects'],
      summary: 'Update project',
      description: 'Handles the updating of a project by id',
      operationId: 'updateProject',
    },
  })
  .delete('/api/v1/projects/:id', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteProjectParams,
    query: ApiModel.deleteProjectQuery,
    headers: ApiModel.deleteProjectHeaders,
    response: {
      200: ApiModel.deleteProjectResponse200,
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      429: 'RateLimiterError',
      '5XX': t.Void(),
      default: 'Error',
    },
    detail: {
      tags: ['projects'],
      summary: 'Delete project',
      description: 'Handles the deletion of a project by id',
      operationId: 'deleteProject',
    },
  })
  .get('/api/v1/projects/:id/edit', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: ApiModel.editProjectParams,
    query: ApiModel.editProjectQuery,
    headers: ApiModel.editProjectHeaders,
    response: {
      200: ApiModel.editProjectResponse200,
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      429: 'RateLimiterError',
      '5XX': t.Void(),
      default: 'Error',
    },
    detail: {
      tags: ['projects'],
      summary: 'Edit project',
      description: 'Displays a project by id',
      operationId: 'editProject',
    },
  })
  .get('/api/v1/projects/create', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getProjectsCreateQuery,
    headers: ApiModel.getProjectsCreateHeaders,
    response: {
      200: ApiModel.getProjectsCreateResponse200,
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      429: 'RateLimiterError',
      '5XX': t.Void(),
      default: 'Error',
    },
    detail: {
      tags: ['projects'],
      summary: 'Blank project',
      description: 'Returns a blank object with default values',
      operationId: 'getProjectsCreate',
    },
  })
  .post('/api/v1/projects/bulk', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: ApiModel.bulkProjectsQuery,
    headers: ApiModel.bulkProjectsHeaders,
    body: 'GenericBulkAction',
    response: {
      200: ApiModel.bulkProjectsResponse200,
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      429: 'RateLimiterError',
      '5XX': t.Void(),
      default: 'Error',
    },
    detail: { tags: ['projects'], summary: 'Bulk project actions', operationId: 'bulkProjects' },
  })
  .post('/api/v1/projects/:id/upload', ({ params, query, headers, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.uploadProjectParams,
    query: ApiModel.uploadProjectQuery,
    headers: ApiModel.uploadProjectHeaders,
    body: ApiModel.uploadProjectBody,
    response: {
      200: ApiModel.uploadProjectResponse200,
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      429: 'RateLimiterError',
      '5XX': t.Void(),
      default: 'Error',
    },
    detail: {
      tags: ['projects'],
      summary: 'Uploads a project document',
      description: 'Handles the uploading of a document to a project',
      operationId: 'uploadProject',
    },
  })
  .get('/api/v1/vendors', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getVendorsQuery,
    headers: ApiModel.getVendorsHeaders,
    response: {
      200: ApiModel.getVendorsResponse200,
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      429: 'RateLimiterError',
      '5XX': t.Void(),
      default: 'Error',
    },
    detail: {
      tags: ['vendors'],
      summary: 'List vendors',
      description:
        'Lists vendors, search and filters allow fine grained lists to be generated.\n\n    Query parameters can be added to performed more fine grained filtering of the vendors, these are handled by the VendorFilters class which defines the methods available',
      operationId: 'getVendors',
    },
  })
  .post('/api/v1/vendors', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: ApiModel.storeVendorQuery,
    headers: ApiModel.storeVendorHeaders,
    body: 'VendorRequest',
    response: {
      200: ApiModel.storeVendorResponse200,
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      429: 'RateLimiterError',
      '5XX': t.Void(),
      default: 'Error',
    },
    detail: {
      tags: ['vendors'],
      summary: 'Create vendor',
      description: 'Adds a vendor to a company',
      operationId: 'storeVendor',
    },
  })
  .get('/api/v1/vendors/:id', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: ApiModel.showVendorParams,
    query: ApiModel.showVendorQuery,
    headers: ApiModel.showVendorHeaders,
    response: {
      200: ApiModel.showVendorResponse200,
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      429: 'RateLimiterError',
      '5XX': t.Void(),
      default: 'Error',
    },
    detail: {
      tags: ['vendors'],
      summary: 'Show vendor',
      description: 'Displays a vendor by id',
      operationId: 'showVendor',
    },
  })
  .put('/api/v1/vendors/:id', ({ params, query, headers, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.updateVendorParams,
    query: ApiModel.updateVendorQuery,
    headers: ApiModel.updateVendorHeaders,
    body: 'VendorRequest',
    response: {
      200: ApiModel.updateVendorResponse200,
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      429: 'RateLimiterError',
      '5XX': t.Void(),
      default: 'Error',
    },
    detail: {
      tags: ['vendors'],
      summary: 'Update vendor',
      description: 'Handles the updating of a vendor by id',
      operationId: 'updateVendor',
    },
  })
  .delete('/api/v1/vendors/:id', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteVendorParams,
    query: ApiModel.deleteVendorQuery,
    headers: ApiModel.deleteVendorHeaders,
    response: {
      200: ApiModel.deleteVendorResponse200,
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      429: 'RateLimiterError',
      '5XX': t.Void(),
      default: 'Error',
    },
    detail: {
      tags: ['vendors'],
      summary: 'Delete vendor',
      description: 'Handles the deletion of a vendor by id',
      operationId: 'deleteVendor',
    },
  })
  .get('/api/v1/vendors/:id/edit', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: ApiModel.editVendorParams,
    query: ApiModel.editVendorQuery,
    headers: ApiModel.editVendorHeaders,
    response: {
      200: ApiModel.editVendorResponse200,
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      429: 'RateLimiterError',
      '5XX': t.Void(),
      default: 'Error',
    },
    detail: {
      tags: ['vendors'],
      summary: 'Edit vendor',
      description: 'Displays a vendor by id',
      operationId: 'editVendor',
    },
  })
  .get('/api/v1/vendors/create', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getVendorsCreateQuery,
    headers: ApiModel.getVendorsCreateHeaders,
    response: {
      200: ApiModel.getVendorsCreateResponse200,
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      429: 'RateLimiterError',
      '5XX': t.Void(),
      default: 'Error',
    },
    detail: {
      tags: ['vendors'],
      summary: 'Blank vendor',
      description: 'Returns a blank vendor with default values',
      operationId: 'getVendorsCreate',
    },
  })
  .post('/api/v1/vendors/bulk', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: ApiModel.bulkVendorsQuery,
    headers: ApiModel.bulkVendorsHeaders,
    body: 'GenericBulkAction',
    response: {
      200: ApiModel.bulkVendorsResponse200,
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      429: 'RateLimiterError',
      '5XX': t.Void(),
      default: 'Error',
    },
    detail: { tags: ['vendors'], summary: 'Bulk vendor actions', operationId: 'bulkVendors' },
  })
  .post('/api/v1/vendors/:id/upload', ({ params, query, headers, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.uploadVendorParams,
    query: ApiModel.uploadVendorQuery,
    headers: ApiModel.uploadVendorHeaders,
    body: ApiModel.uploadVendorBody,
    response: {
      200: ApiModel.uploadVendorResponse200,
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      429: 'RateLimiterError',
      '5XX': t.Void(),
      default: 'Error',
    },
    detail: {
      tags: ['vendors'],
      summary: 'Uploads a vendor document',
      description: 'Handles the uploading of a document to a vendor',
      operationId: 'uploadVendor',
    },
  })
  .get('/api/v1/payments', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getPaymentsQuery,
    headers: ApiModel.getPaymentsHeaders,
    response: {
      200: ApiModel.getPaymentsResponse200,
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      429: 'RateLimiterError',
      '5XX': t.Void(),
      default: 'Error',
    },
    detail: {
      tags: ['payments'],
      summary: 'List payments',
      description:
        'Lists payments, search and filters allow fine grained lists to be generated.\n\n        Query parameters can be added to performed more fine grained filtering of the payments, these are handled by the PaymentFilters class which defines the methods available',
      operationId: 'getPayments',
    },
  })
  .post('/api/v1/payments', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: ApiModel.storePaymentQuery,
    headers: ApiModel.storePaymentHeaders,
    body: 'PaymentRequest',
    response: {
      200: ApiModel.storePaymentResponse200,
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      429: 'RateLimiterError',
      '5XX': t.Void(),
      default: 'Error',
    },
    detail: {
      tags: ['payments'],
      summary: 'Create payment',
      description: 'Adds an Payment to the system',
      operationId: 'storePayment',
    },
  })
  .get('/api/v1/payments/:id', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: ApiModel.showPaymentParams,
    query: ApiModel.showPaymentQuery,
    headers: ApiModel.showPaymentHeaders,
    response: {
      200: ApiModel.showPaymentResponse200,
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      429: 'RateLimiterError',
      '5XX': t.Void(),
      default: 'Error',
    },
    detail: {
      tags: ['payments'],
      summary: 'Show payment',
      description: 'Displays an Payment by id',
      operationId: 'showPayment',
    },
  })
  .put('/api/v1/payments/:id', ({ params, query, headers, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.updatePaymentParams,
    query: ApiModel.updatePaymentQuery,
    headers: ApiModel.updatePaymentHeaders,
    body: 'PaymentRequest',
    response: {
      200: ApiModel.updatePaymentResponse200,
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      429: 'RateLimiterError',
      '5XX': t.Void(),
      default: 'Error',
    },
    detail: {
      tags: ['payments'],
      summary: 'Update payment',
      description: 'Handles the updating of an Payment by id',
      operationId: 'updatePayment',
    },
  })
  .delete('/api/v1/payments/:id', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deletePaymentParams,
    query: ApiModel.deletePaymentQuery,
    headers: ApiModel.deletePaymentHeaders,
    response: {
      200: ApiModel.deletePaymentResponse200,
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      429: 'RateLimiterError',
      '5XX': t.Void(),
      default: 'Error',
    },
    detail: {
      tags: ['payments'],
      summary: 'Delete payment',
      description: 'Handles the deletion of an Payment by id',
      operationId: 'deletePayment',
    },
  })
  .get('/api/v1/payments/:id/edit', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: ApiModel.editPaymentParams,
    query: ApiModel.editPaymentQuery,
    headers: ApiModel.editPaymentHeaders,
    response: {
      200: ApiModel.editPaymentResponse200,
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      429: 'RateLimiterError',
      '5XX': t.Void(),
      default: 'Error',
    },
    detail: {
      tags: ['payments'],
      summary: 'Edit payment',
      description: 'Displays an Payment by id',
      operationId: 'editPayment',
    },
  })
  .get('/api/v1/payments/create', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getPaymentsCreateQuery,
    headers: ApiModel.getPaymentsCreateHeaders,
    response: {
      200: ApiModel.getPaymentsCreateResponse200,
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      429: 'RateLimiterError',
      '5XX': t.Void(),
      default: 'Error',
    },
    detail: {
      tags: ['payments'],
      summary: 'Blank payment',
      description: 'Returns a blank object with default values',
      operationId: 'getPaymentsCreate',
    },
  })
  .post('/api/v1/payments/refund', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: ApiModel.storeRefundQuery,
    headers: ApiModel.storeRefundHeaders,
    body: 'Payment',
    response: {
      200: ApiModel.storeRefundResponse200,
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      429: 'RateLimiterError',
      '5XX': t.Void(),
      default: 'Error',
    },
    detail: {
      tags: ['payments'],
      summary: 'Refund payment',
      description: 'Adds an Refund to the system',
      operationId: 'storeRefund',
    },
  })
  .post('/api/v1/payments/bulk', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: ApiModel.bulkPaymentsQuery,
    headers: ApiModel.bulkPaymentsHeaders,
    body: 'GenericBulkAction',
    response: {
      200: ApiModel.bulkPaymentsResponse200,
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      429: 'RateLimiterError',
      '5XX': t.Void(),
      default: 'Error',
    },
    detail: { tags: ['payments'], summary: 'Bulk payment actions', operationId: 'bulkPayments' },
  })
  .post('/api/v1/payments/:id/upload', ({ params, query, headers, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.uploadPaymentParams,
    query: ApiModel.uploadPaymentQuery,
    headers: ApiModel.uploadPaymentHeaders,
    body: ApiModel.uploadPaymentBody,
    response: {
      200: ApiModel.uploadPaymentResponse200,
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      429: 'RateLimiterError',
      '5XX': t.Void(),
      default: 'Error',
    },
    detail: {
      tags: ['payments'],
      summary: 'Upload a payment document',
      description: 'Handles the uploading of a document to a payment',
      operationId: 'uploadPayment',
    },
  })
  .post('/api/v1/emails/clientHistory/:client', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getClientEmailHistoryParams,
    headers: ApiModel.getClientEmailHistoryHeaders,
    response: {
      200: ApiModel.getClientEmailHistoryResponse200,
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
    },
    detail: {
      tags: ['emails'],
      summary: 'Get client email history',
      description: 'Read-only POST. Requires view access to the client.',
      operationId: 'getClientEmailHistory',
    },
  })
  .post('/api/v1/emails/entityHistory', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.getEntityEmailHistoryHeaders,
    body: 'EntityEmailHistoryRequest',
    response: {
      200: ApiModel.getEntityEmailHistoryResponse200,
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
    },
    detail: {
      tags: ['emails'],
      summary: 'Get entity email history',
      description: 'Read-only POST. The entity must belong to the authenticated company.',
      operationId: 'getEntityEmailHistory',
    },
  })
  .get('/api/v1/clients', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getClientsQuery,
    headers: ApiModel.getClientsHeaders,
    response: {
      200: ApiModel.getClientsResponse200,
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      429: 'RateLimiterError',
      default: 'Error',
    },
    detail: {
      tags: ['clients'],
      summary: 'List clients\n',
      description:
        '###  GET /api/v1/clients  \nWhen retrieving a list of clients you can also chain query parameters in order to filter the dataset that is returned. For example, you can send a request to the following URL to retrieve clients that have a balance greater than 1000\n  \n```\n/api/v1/clients?balance=gt:1000\n``` \n\nYou can also sort the results by adding a sort parameter. The following example will sort the results by the client name in descending order\n\n```\n/api/v1/clients?sort=name|desc\n```\n\nYou can also combine multiple filters together. The following example will return clients that have a balance greater than 1000 and are not deleted and have a name that starts with "Bob"\n\n```\n/api/v1/clients?balance=gt:1000&name=Bob\n```\n\nIf you wish to retrieve child relations, you can also combine the query parameter `?include=` with a comma separated list of relationships\n\n```\n/api/v1/clients?include=activities,ledger,system_logs\'\n```\n\nThe per_page and page variables allow pagination of the list of clients. The following example will return the second page of clients with 15 clients per page\n\n```\n/api/v1/clients?per_page=15&page=2\n```\n\nThe default per_page value is 20.\n',
      operationId: 'getClients',
    },
  })
  .post('/api/v1/clients', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: ApiModel.storeClientQuery,
    headers: ApiModel.storeClientHeaders,
    body: 'ClientRequest',
    response: {
      200: ApiModel.storeClientResponse200,
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      429: 'RateLimiterError',
      default: 'Error',
    },
    detail: {
      tags: ['clients'],
      summary: 'Create client',
      description:
        '\n##  POST /api/v1/clients  \nAdds a client to a company\n  \n> 🚨 Important    \nWhen creating (or updating) a client you must include the child contacts with all mutating requests. Client contacts cannot be modified in isolation.\n',
      operationId: 'storeClient',
    },
  })
  .get('/api/v1/clients/:client', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: ApiModel.showClientParams,
    query: ApiModel.showClientQuery,
    headers: ApiModel.showClientHeaders,
    response: {
      200: ApiModel.showClientResponse200,
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      429: 'RateLimiterError',
      default: 'Error',
    },
    detail: {
      tags: ['clients'],
      summary: 'Show client',
      description: '##  GET /api/v1/clients/{id}\n\nDisplays a client by id\n',
      operationId: 'showClient',
    },
  })
  .put('/api/v1/clients/:client', ({ params, query, headers, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.updateClientParams,
    query: ApiModel.updateClientQuery,
    headers: ApiModel.updateClientHeaders,
    body: 'ClientRequest',
    response: {
      200: ApiModel.updateClientResponse200,
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      429: 'RateLimiterError',
      default: 'Error',
    },
    detail: {
      tags: ['clients'],
      summary: 'Update client',
      description:
        '##  PUT /api/v1/clients/{id}\n\nHandles the updating of a client by id\n\n> 🚨 Important    \nWhen creating (or updating) a client you must include the child contacts with all mutating requests. Client contacts cannot be modified in isolation.\n',
      operationId: 'updateClient',
    },
  })
  .delete('/api/v1/clients/:client', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteClientParams,
    query: ApiModel.deleteClientQuery,
    headers: ApiModel.deleteClientHeaders,
    response: {
      200: ApiModel.deleteClientResponse200,
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      429: 'RateLimiterError',
      default: 'Error',
    },
    detail: {
      tags: ['clients'],
      summary: 'Delete client',
      description:
        '##  DELETE /api/v1/clients/{id}\n\nHandles the deletion of a client by id\n\n> ❗ Note\nDeleting a client does not purge the client from the system. The delete action will remove the clients data from all \nviews in the application but keep it on file in case it needs to be restored.\n\nA Client can be later restored reversing this action.  \n\nTo permanently wipe a client and all of their records from the system, use the [/purge route](/#tag/clients/POST/api/v1/clients/{id}/purge)\n',
      operationId: 'deleteClient',
    },
  })
  .get('/api/v1/clients/:client/edit', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: ApiModel.editClientParams,
    query: ApiModel.editClientQuery,
    headers: ApiModel.editClientHeaders,
    response: {
      200: ApiModel.editClientResponse200,
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      429: 'RateLimiterError',
      default: 'Error',
    },
    detail: {
      tags: ['clients'],
      summary: 'Edit Client',
      description:
        '##  GET /api/v1/clients/{id}/edit\nDisplays a client by id, essentially an alias of the show route\n',
      operationId: 'editClient',
    },
  })
  .get('/api/v1/clients/create', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getClientsCreateQuery,
    headers: ApiModel.getClientsCreateHeaders,
    response: {
      200: ApiModel.getClientsCreateResponse200,
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      429: 'RateLimiterError',
      default: 'Error',
    },
    detail: {
      tags: ['clients'],
      summary: 'Blank Client',
      description:
        '##  GET /api/v1/clients/create  \n\nReturns a blank object with default values\n',
      operationId: 'getClientsCreate',
    },
  })
  .post('/api/v1/clients/bulk', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: ApiModel.bulkClientsQuery,
    headers: ApiModel.bulkClientsHeaders,
    body: 'GenericBulkAction',
    response: {
      200: ApiModel.bulkClientsResponse200,
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      429: 'RateLimiterError',
      default: 'Error',
    },
    detail: {
      tags: ['clients'],
      summary: 'Bulk client actions',
      description:
        "##  POST /api/v1/clients/bulk\n\nBulk actions allow to make changes to multiple clients in a single request the following actions are supported\n\n- archive\n- restore\n- delete\n- template _requires template,template_id properties also_\n- assign_group _requires group_settings_id also_\n- bulk_update _requires column,new_value also_\n\nAll of these actions require an array of client ids to perform the requested action on ie.\n\n\"ids\":['id1','id2']\n\nactions such as template, assign_group and bulk_update also require additional properties to be passed in the request\n\n- template\n\nThe template bulk action allows the creation of a custom template using the provided template_id to be run against the array of clients provided.\n\n- assign_group\n\nAllows setting multiple clients to a single group\n\n- bulk_update\n\nAllows updating certain columns on the client model in bulk. the current list of supported columns that can be updated archived_at:\n\n- public_notes\n- industry_id\n- size_id\n- country_id\n- custom_value1\n- custom_value2\n- custom_value3\n- custom_value4\n",
      operationId: 'bulkClients',
    },
  })
  .post('/api/v1/clients/:client/upload', ({ params, query, headers, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.uploadClientParams,
    query: ApiModel.uploadClientQuery,
    headers: ApiModel.uploadClientHeaders,
    body: ApiModel.uploadClientBody,
    response: {
      200: ApiModel.uploadClientResponse200,
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      429: 'RateLimiterError',
      default: 'Error',
    },
    detail: {
      tags: ['clients'],
      summary: 'Add client document',
      description:
        '##  POST /api/v1/clients/{id}/upload\n\nHandles the uploading of a document to a client, please note due to a quirk in REST you will need to use a _method parameter with value of POST\n',
      operationId: 'uploadClient',
    },
  })
  .post('/api/v1/clients/:client/purge', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ApiModel.purgeClientParams,
    headers: ApiModel.purgeClientHeaders,
    response: {
      200: ApiModel.purgeClientResponse200,
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      429: 'RateLimiterError',
      default: 'Error',
    },
    detail: {
      tags: ['clients'],
      summary: 'Purge client',
      description:
        '##  POST /api/v1/clients/{id}/purge\n\nHandles purging a client.\n\n> ❗ Note\nThis is a destructive action.\nThis action will remove all data associated with the client and cannot be undone.\n',
      operationId: 'purgeClient',
    },
  })
  .post(
    '/api/v1/clients/:client/:mergeable_client_hashed_id/merge',
    ({ params, query, headers }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.mergeClientParams,
      query: ApiModel.mergeClientQuery,
      headers: ApiModel.mergeClientHeaders,
      response: {
        200: t.Void(),
        401: 'AuthenticationError',
        403: 'AuthorizationError',
        422: 'ValidationError',
        429: 'RateLimiterError',
        default: 'Error',
      },
      detail: {
        tags: ['clients'],
        summary: 'Merge client',
        description:
          '##  POST /api/v1/clients/{id}/{mergeable_client_hashed_id}/merge\n\nHandles merging 2 clients\n\nThe id parameter is the client that will be the primary client after the merge has completed. \n\nThe mergeable_client_hashed_id is the client that will be merged into the primary client, this clients records will be updated and associated with the primary client.\n\n> 🚨 **Important**    \nThis action requires elevated permissions, please note the X-API-PASSWORD header requirements for this route.\n',
        operationId: 'mergeClient',
      },
    },
  )
  .post('/api/v1/client_statement', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: ApiModel.clientStatementQuery,
    headers: ApiModel.clientStatementHeaders,
    body: ApiModel.clientStatementBody,
    response: {
      200: t.Void(),
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      429: 'RateLimiterError',
      '5XX': t.Void(),
      default: 'Error',
    },
    detail: {
      tags: ['clients'],
      summary: 'Client statement PDF',
      description:
        '##  POST /api/v1/client_statement\n\nReturn a PDF of the client statement\n\nYou may also pass the query parameter `?send_email=true` to send the statement via email to the client.\n',
      operationId: 'clientStatement',
    },
  })
  .post('/api/v1/reactivate_email/:bounce_id', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: ApiModel.reactivateEmailParams,
    query: ApiModel.reactivateEmailQuery,
    headers: ApiModel.reactivateEmailHeaders,
    response: {
      200: t.Void(),
      400: t.Void(),
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      429: 'RateLimiterError',
      '5XX': t.Void(),
      default: 'Error',
    },
    detail: {
      tags: ['clients'],
      summary: 'Removes email suppression of a user in the system',
      description:
        '##  POST /api/v1/reactivate_email/{bounce_id}\n\nEmails are suppressed by PostMark, when they receive a Hard bounce / Spam Complaint. This endpoint allows you to remove the suppression and send emails to the user again.\n',
      operationId: 'reactivateEmail',
    },
  })
  .post('/api/v1/clients/:client/updateTaxData', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: ApiModel.updateClientTaxDataParams,
    query: ApiModel.updateClientTaxDataQuery,
    headers: ApiModel.updateClientTaxDataHeaders,
    response: {
      200: t.Void(),
      400: t.Void(),
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      429: 'RateLimiterError',
      '5XX': t.Void(),
      default: 'Error',
    },
    detail: {
      tags: ['clients'],
      summary: 'Update tax data',
      description:
        '##  POST /api/v1/clients/{client}/updateTaxData\n\nUpdates the clients tax data - if their address has changed\n',
      operationId: 'updateClientTaxData',
    },
  })
  .post('/api/v1/clients/:client/documents', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getClientDocumentsParams,
    query: ApiModel.getClientDocumentsQuery,
    headers: ApiModel.getClientDocumentsHeaders,
    response: {
      200: ApiModel.getClientDocumentsResponse200,
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
    },
    detail: {
      tags: ['clients'],
      summary: 'List client documents',
      description: 'Read-only POST. Requires view access to the client.',
      operationId: 'getClientDocuments',
    },
  })
  .post('/api/v1/clients/:client/show_settings', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getClientSettingsMapParams,
    headers: ApiModel.getClientSettingsMapHeaders,
    response: {
      200: ApiModel.getClientSettingsMapResponse200,
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      default: 'Error',
    },
    detail: {
      tags: ['clients'],
      summary: 'Get resolved client settings map',
      description:
        'Returns the settings set on the client itself and the settings inherited only from its group, with their labels and values. Read-only POST. Requires view access to the client. Returns the effective settings map and its sources.',
      operationId: 'getClientSettingsMap',
    },
  })
  .get('/api/v1/clients/:client/vat_status', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getClientVatStatusParams,
    headers: ApiModel.getClientVatStatusHeaders,
    response: {
      200: ApiModel.getClientVatStatusResponse200,
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
    },
    detail: {
      tags: ['clients'],
      summary: 'Get cached client VAT status',
      description:
        'Requires view access to the client. A completed cached status is consumed by this request.',
      operationId: 'getClientVatStatus',
    },
  })
  .get('/api/v1/purchase_orders', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getPurchaseOrdersQuery,
    headers: ApiModel.getPurchaseOrdersHeaders,
    response: {
      200: ApiModel.getPurchaseOrdersResponse200,
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      429: 'RateLimiterError',
      '5XX': t.Void(),
      default: 'Error',
    },
    detail: {
      tags: ['Purchase Orders'],
      summary: 'List purchase orders',
      description:
        'Lists purchase orders, search and filters allow fine grained lists to be generated.\n     *\n     *      Query parameters can be added to performed more fine grained filtering of the purchase orders, these are handled by the PurchaseOrderFilters class which defines the methods available',
      operationId: 'getPurchaseOrders',
    },
  })
  .post('/api/v1/purchase_orders', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: ApiModel.storePurchaseOrderQuery,
    headers: ApiModel.storePurchaseOrderHeaders,
    body: 'PurchaseOrderRequest',
    response: {
      200: ApiModel.storePurchaseOrderResponse200,
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      429: 'RateLimiterError',
      '5XX': t.Void(),
      default: 'Error',
    },
    detail: {
      tags: ['Purchase Orders'],
      summary: 'Create purchase order',
      description: 'Adds a purchase order to the system',
      operationId: 'storePurchaseOrder',
    },
  })
  .get('/api/v1/purchase_orders/:id', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: ApiModel.showPurchaseOrderParams,
    query: ApiModel.showPurchaseOrderQuery,
    headers: ApiModel.showPurchaseOrderHeaders,
    response: {
      200: ApiModel.showPurchaseOrderResponse200,
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      429: 'RateLimiterError',
      '5XX': t.Void(),
      default: 'Error',
    },
    detail: {
      tags: ['Purchase Orders'],
      summary: 'Show purchase order',
      description: 'Displays an purchase order by id',
      operationId: 'showPurchaseOrder',
    },
  })
  .put('/api/v1/purchase_orders/:id', ({ params, query, headers, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.updatePurchaseOrderParams,
    query: ApiModel.updatePurchaseOrderQuery,
    headers: ApiModel.updatePurchaseOrderHeaders,
    body: 'PurchaseOrderRequest',
    response: {
      200: ApiModel.updatePurchaseOrderResponse200,
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      429: 'RateLimiterError',
      '5XX': t.Void(),
      default: 'Error',
    },
    detail: {
      tags: ['Purchase Orders'],
      summary: 'Update purchase order',
      description: 'Handles the updating of a purchase order by id',
      operationId: 'updatePurchaseOrder',
    },
  })
  .delete('/api/v1/purchase_orders/:id', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deletePurchaseOrderParams,
    query: ApiModel.deletePurchaseOrderQuery,
    headers: ApiModel.deletePurchaseOrderHeaders,
    response: {
      200: ApiModel.deletePurchaseOrderResponse200,
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      429: 'RateLimiterError',
      '5XX': t.Void(),
      default: 'Error',
    },
    detail: {
      tags: ['Purchase Orders'],
      summary: 'Delete purchase order',
      description: 'Handles the deletion of an purchase orders by id',
      operationId: 'deletePurchaseOrder',
    },
  })
  .get('/api/v1/purchase_orders/:id/edit', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: ApiModel.editPurchaseOrderParams,
    query: ApiModel.editPurchaseOrderQuery,
    headers: ApiModel.editPurchaseOrderHeaders,
    response: {
      200: ApiModel.editPurchaseOrderResponse200,
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      429: 'RateLimiterError',
      '5XX': t.Void(),
      default: 'Error',
    },
    detail: {
      tags: ['Purchase Orders'],
      summary: 'Edit purchase order',
      description: 'Displays an purchase order by id',
      operationId: 'editPurchaseOrder',
    },
  })
  .get('/api/v1/purchase_orders/create', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getPurchaseOrderCreateQuery,
    headers: ApiModel.getPurchaseOrderCreateHeaders,
    response: {
      200: ApiModel.getPurchaseOrderCreateResponse200,
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      429: 'RateLimiterError',
      '5XX': t.Void(),
      default: 'Error',
    },
    detail: {
      tags: ['Purchase Orders'],
      summary: 'Blank purchase order',
      description: 'Returns a blank object with default values',
      operationId: 'getPurchaseOrderCreate',
    },
  })
  .post('/api/v1/purchase_orders/bulk', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: ApiModel.bulkPurchaseOrderssQuery,
    headers: ApiModel.bulkPurchaseOrderssHeaders,
    body: 'GenericBulkAction',
    response: {
      200: ApiModel.bulkPurchaseOrderssResponse200,
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      429: 'RateLimiterError',
      '5XX': t.Void(),
      default: 'Error',
    },
    detail: {
      tags: ['Purchase Orders'],
      summary: 'Bulk purchase order action',
      operationId: 'bulkPurchaseOrderss',
    },
  })
  .get('/api/v1/purchase_orders/:id/:action', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: ApiModel.actionPurchaseOrderParams,
    query: ApiModel.actionPurchaseOrderQuery,
    headers: ApiModel.actionPurchaseOrderHeaders,
    response: {
      200: ApiModel.actionPurchaseOrderResponse200,
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      429: 'RateLimiterError',
      '5XX': t.Void(),
      default: 'Error',
    },
    detail: {
      tags: ['Purchase Orders'],
      summary: 'Custom purchase order actions',
      description:
        'Performs a custom action on an purchase order.\n     *\n     *        The current range of actions are as follows\n     *        - mark_paid\n     *        - download\n     *        - archive\n     *        - delete\n     *        - email',
      operationId: 'actionPurchaseOrder',
    },
  })
  .post('/api/v1/purchase_orders/:id/upload', ({ params, query, headers, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.uploadPurchaseOrderParams,
    query: ApiModel.uploadPurchaseOrderQuery,
    headers: ApiModel.uploadPurchaseOrderHeaders,
    body: ApiModel.uploadPurchaseOrderBody,
    response: {
      200: ApiModel.uploadPurchaseOrderResponse200,
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      429: 'RateLimiterError',
      '5XX': t.Void(),
      default: 'Error',
    },
    detail: {
      tags: ['Purchase Orders'],
      summary: 'Uploads a purchase order document',
      description: 'Handles the uploading of a document to a purchase_order',
      operationId: 'uploadPurchaseOrder',
    },
  })
  .get('/api/v1/purchase_order/:invitation_key/download', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: ApiModel.downloadPurchaseOrderParams,
    query: ApiModel.downloadPurchaseOrderQuery,
    headers: ApiModel.downloadPurchaseOrderHeaders,
    response: {
      200: t.Void(),
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      429: 'RateLimiterError',
      '5XX': t.Void(),
      default: 'Error',
    },
    detail: {
      tags: ['Purchase Orders'],
      summary: 'Download a purchase order PDF',
      description: 'Downloads a specific purchase order',
      operationId: 'downloadPurchaseOrder',
    },
  })
  .post('/api/v1/charts/chart_summary', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.getChartSummaryHeaders,
    body: 'ChartDateRequest',
    response: {
      200: ApiModel.getChartSummaryResponse200,
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      default: 'Error',
    },
    detail: {
      tags: ['charts'],
      summary: 'Get dashboard chart summary',
      description:
        'Returns the invoice, outstanding, payment and expense series for the dashboard chart between start_date and end_date, per currency id and aggregated under key 999. Requires administrator access or view_dashboard permission. Results retain the current user visibility scope.',
      operationId: 'getChartSummary',
    },
  })
  .post('/api/v1/charts/entity_totals', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.getChartEntityTotalsHeaders,
    body: ApiModel.getChartEntityTotalsBody,
    response: {
      200: ApiModel.getChartEntityTotalsResponse200,
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      default: 'Error',
    },
    detail: {
      tags: ['charts'],
      summary: 'Get entity totals',
      description:
        'Returns the amount and record count of an entity list per currency id. Archived and deleted records are excluded, as are records of archived or deleted clients and purchase orders of archived or deleted vendors. Results retain the current user visibility scope of the entity list. Client totals require permission to view client balances.',
      operationId: 'getChartEntityTotals',
    },
  })
  .post('/api/v1/charts/analytics_summary', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.getAnalyticsSummaryHeaders,
    body: 'ChartDateRequest',
    response: {
      200: ApiModel.getAnalyticsSummaryResponse200,
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      default: 'Error',
    },
    detail: {
      tags: ['charts'],
      summary: 'Get analytics summary',
      description:
        'Returns the time series for the analytics charts between start_date and end_date, per currency id and aggregated under key 999. Requires administrator access or view_dashboard permission. Results retain the current user visibility scope.',
      operationId: 'getAnalyticsSummary',
    },
  })
  .post('/api/v1/charts/analytics_totals', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.getAnalyticsTotalsHeaders,
    body: 'ChartDateRequest',
    response: {
      200: ApiModel.getAnalyticsTotalsResponse200,
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      default: 'Error',
    },
    detail: {
      tags: ['charts'],
      summary: 'Get analytics totals',
      description:
        'Returns the KPI totals for the analytics dashboard cards between start_date and end_date, per currency id and aggregated under key 999. Requires administrator access or view_dashboard permission. Results retain the current user visibility scope.',
      operationId: 'getAnalyticsTotals',
    },
  })
  .post('/api/v1/charts/cashflow_forecast', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.getCashflowForecastHeaders,
    body: 'ChartForecastRequest',
    response: {
      200: ApiModel.getCashflowForecastResponse200,
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      default: 'Error',
    },
    detail: {
      tags: ['charts'],
      summary: 'Get cash flow forecast',
      description:
        'Returns the projected inflows and outflows between start_date and end_date, grouped by bucket_type (monthly by default). Requires administrator access or view_dashboard permission. Results retain the current user visibility scope.',
      operationId: 'getCashflowForecast',
    },
  })
  .post('/api/v1/charts/client_payment_analytics', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.getClientPaymentAnalyticsHeaders,
    body: 'ChartDateRequest',
    response: {
      200: ApiModel.getClientPaymentAnalyticsResponse200,
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      default: 'Error',
    },
    detail: {
      tags: ['charts'],
      summary: 'Get client payment analytics',
      description:
        'Returns payment scorecards per client, including a payment risk score. Requires administrator access or view_dashboard permission. Results retain the current user visibility scope.',
      operationId: 'getClientPaymentAnalytics',
    },
  })
  .post('/api/v1/charts/project_analytics/:project', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getProjectAnalyticsParams,
    headers: ApiModel.getProjectAnalyticsHeaders,
    body: 'ChartDateRequest',
    response: {
      200: ApiModel.getProjectAnalyticsResponse200,
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      default: 'Error',
    },
    detail: {
      tags: ['charts'],
      summary: 'Get project analytics',
      description:
        'Returns the execution and financial datasets for the charts of a project. Draft invoices are included when include_drafts is true. Requires view access to an undeleted project. Results retain the current user visibility scope.',
      operationId: 'getProjectAnalytics',
    },
  })
  .post('/api/v1/charts/project_burnup/:project', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getProjectBurnupParams,
    headers: ApiModel.getProjectBurnupHeaders,
    body: 'ProjectBurnupRequest',
    response: {
      200: ApiModel.getProjectBurnupResponse200,
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      default: 'Error',
    },
    detail: {
      tags: ['charts'],
      summary: 'Get project burnup',
      description:
        'Returns the cumulative logged time, invoiced, paid and expense series of a project between start_date and end_date, grouped by bucket_type (daily by default). Requires view access to an undeleted project. Results retain the current user visibility scope.',
      operationId: 'getProjectBurnup',
    },
  })
  .get('/api/v1/products', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getProductsQuery,
    headers: ApiModel.getProductsHeaders,
    response: {
      200: ApiModel.getProductsResponse200,
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      429: 'RateLimiterError',
      '5XX': t.Void(),
      default: 'Error',
    },
    detail: {
      tags: ['products'],
      summary: 'List products',
      description:
        '##  GET /api/v1/products\nLists products within your company.\n\nYou can search and filter the result set using query parameters. These can be chained together allowing fine grained lists to be generated.    \n',
      operationId: 'getProducts',
    },
  })
  .post('/api/v1/products', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: ApiModel.storeProductQuery,
    headers: ApiModel.storeProductHeaders,
    body: 'ProductRequest',
    response: {
      200: ApiModel.storeProductResponse200,
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      429: 'RateLimiterError',
      '5XX': t.Void(),
      default: 'Error',
    },
    detail: {
      tags: ['products'],
      summary: 'Create Product',
      description: '##  POST /api/v1/products\nAdds a product to a company\n',
      operationId: 'storeProduct',
    },
  })
  .get('/api/v1/products/:id', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: ApiModel.showProductParams,
    query: ApiModel.showProductQuery,
    headers: ApiModel.showProductHeaders,
    response: {
      200: ApiModel.showProductResponse200,
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      429: 'RateLimiterError',
      '5XX': t.Void(),
      default: 'Error',
    },
    detail: {
      tags: ['products'],
      summary: 'Show product',
      description: '##  GET /api/v1/products/{id}\nDisplays a product by id\n',
      operationId: 'showProduct',
    },
  })
  .put('/api/v1/products/:id', ({ params, query, headers, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.updateProductParams,
    query: ApiModel.updateProductQuery,
    headers: ApiModel.updateProductHeaders,
    body: 'ProductRequest',
    response: {
      200: ApiModel.updateProductResponse200,
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      429: 'RateLimiterError',
      '5XX': t.Void(),
      default: 'Error',
    },
    detail: {
      tags: ['products'],
      summary: 'Update product',
      description: '##  PUT /api/v1/products/{id}\nHandles the updating of a product by id\n',
      operationId: 'updateProduct',
    },
  })
  .delete('/api/v1/products/:id', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteProductParams,
    query: ApiModel.deleteProductQuery,
    headers: ApiModel.deleteProductHeaders,
    response: {
      200: ApiModel.deleteProductResponse200,
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      429: 'RateLimiterError',
      '5XX': t.Void(),
      default: 'Error',
    },
    detail: {
      tags: ['products'],
      summary: 'Delete product',
      description: '##  DELETE /api/v1/products/{id}\nHandles the deletion of a product by id\n',
      operationId: 'deleteProduct',
    },
  })
  .get('/api/v1/products/:id/edit', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: ApiModel.editProductParams,
    query: ApiModel.editProductQuery,
    headers: ApiModel.editProductHeaders,
    response: {
      200: ApiModel.editProductResponse200,
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      429: 'RateLimiterError',
      '5XX': t.Void(),
      default: 'Error',
    },
    detail: {
      tags: ['products'],
      summary: 'Edit product',
      description: '##  GET /api/v1/products/{id}/edit\nDisplays an Product by id\n',
      operationId: 'editProduct',
    },
  })
  .get('/api/v1/products/create', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getProductsCreateQuery,
    headers: ApiModel.getProductsCreateHeaders,
    response: {
      200: ApiModel.getProductsCreateResponse200,
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      429: 'RateLimiterError',
      '5XX': t.Void(),
      default: 'Error',
    },
    detail: {
      tags: ['products'],
      summary: 'Blank product',
      description:
        '##  GET /api/v1/products/create\nReturns a blank product object with default values\n',
      operationId: 'getProductsCreate',
    },
  })
  .post('/api/v1/products/bulk', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: ApiModel.bulkProductsQuery,
    headers: ApiModel.bulkProductsHeaders,
    body: 'ProductBulkAction',
    response: {
      200: ApiModel.bulkProductsResponse200,
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      429: 'RateLimiterError',
      '5XX': t.Void(),
      default: 'Error',
    },
    detail: {
      tags: ['products'],
      summary: 'Bulk product actions',
      description:
        '##  POST /api/v1/products/bulk\nArchive / Restore / Delete  / Set tax id in bulk\n',
      operationId: 'bulkProducts',
    },
  })
  .post('/api/v1/products/:id/upload', ({ params, query, headers, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.uploadProductParams,
    query: ApiModel.uploadProductQuery,
    headers: ApiModel.uploadProductHeaders,
    body: ApiModel.uploadProductBody,
    response: {
      200: ApiModel.uploadProductResponse200,
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      429: 'RateLimiterError',
      '5XX': t.Void(),
      default: 'Error',
    },
    detail: {
      tags: ['products'],
      summary: 'Add product document',
      description:
        '##  POST /api/v1/products/{id}/upload\nHandles the uploading of a document to a product"\n',
      operationId: 'uploadProduct',
    },
  })
