import { Elysia, t } from 'elysia'
import {
  AccessInvitationSchema,
  AccountSchema,
  AccountCategorySchema,
  ApiResponseSchema,
  AppSchema,
  AttachmentSchema,
  BalanceSchema,
  BankDetailsSchema,
  CashflowSourceSchema,
  ContactOrganizationSchema,
  ContactPersonSchema,
  EstablishmentIdentitySchema,
  ExportEntitySchema,
  InvoiceSchema,
  OrganizationIdentitySchema,
  PaymentSchema,
  PersonIdentitySchema,
  PolicyProfileSchema,
  ProductSchema,
  ProductCategorySchema,
  ProductStockSchema,
  ProductStocksMovementSchema,
  PurchaseSchema,
  QuoteSchema,
  RecurringInvoiceSchema,
  RelationshipSchema,
  RuleSchema,
  SEPAMandateSchema,
  SalesDocumentContractSchema,
  SalesDocumentModelSchema,
  SalesLineSchema,
  SinaoOrganizationSchema,
  SubscriptionSchema,
  TransactionSchema,
  UserSchema,
  UserPolicySchema,
} from '../../components/schemas'
import { AppsModel } from './model'

export const apps = new Elysia()
  .model({
    AccessInvitation: AccessInvitationSchema,
    Account: AccountSchema,
    AccountCategory: AccountCategorySchema,
    ApiResponse: ApiResponseSchema,
    App: AppSchema,
    Attachment: AttachmentSchema,
    Balance: BalanceSchema,
    BankDetails: BankDetailsSchema,
    CashflowSource: CashflowSourceSchema,
    ContactOrganization: ContactOrganizationSchema,
    ContactPerson: ContactPersonSchema,
    EstablishmentIdentity: EstablishmentIdentitySchema,
    ExportEntity: ExportEntitySchema,
    Invoice: InvoiceSchema,
    OrganizationIdentity: OrganizationIdentitySchema,
    Payment: PaymentSchema,
    PersonIdentity: PersonIdentitySchema,
    PolicyProfile: PolicyProfileSchema,
    Product: ProductSchema,
    ProductCategory: ProductCategorySchema,
    ProductStock: ProductStockSchema,
    ProductStocksMovement: ProductStocksMovementSchema,
    Purchase: PurchaseSchema,
    Quote: QuoteSchema,
    RecurringInvoice: RecurringInvoiceSchema,
    Relationship: RelationshipSchema,
    Rule: RuleSchema,
    SEPAMandate: SEPAMandateSchema,
    SalesDocumentContract: SalesDocumentContractSchema,
    SalesDocumentModel: SalesDocumentModelSchema,
    SalesLine: SalesLineSchema,
    SinaoOrganization: SinaoOrganizationSchema,
    Subscription: SubscriptionSchema,
    Transaction: TransactionSchema,
    User: UserSchema,
    UserPolicy: UserPolicySchema,
  })
  .get('/apps', ({ query }) => { throw new Error('Not implemented') }, {
    query: AppsModel.appListQuery,
    response: { 200: AppsModel.appListResponse200, 400: t.Void() },
    detail: {
      tags: ['Applications'],
      summary: 'List apps',
      description: 'Get all apps',
      operationId: 'app.list',
      security: [{}],
    },
  })
  .post('/apps', ({ query }) => { throw new Error('Not implemented') }, {
    query: AppsModel.appCreateQuery,
    response: { 200: 'App', 422: t.Void() },
    detail: {
      tags: ['hidden'],
      summary: 'Create an app',
      description: 'Create a new `App` with their organization profile',
      operationId: 'app.create',
      security: [{}, {}],
    },
  })
  .get('/apps/access/invite/:accessToken', ({ params }) => { throw new Error('Not implemented') }, {
    params: AppsModel.appPoliciesRegistrationGetParams,
    response: { 200: 'AccessInvitation', 404: t.Void() },
    detail: {
      tags: ['hidden'],
      summary: 'Get invitation informations',
      description: 'Get infos of an invitation request. Returns an `AccessInvitation` object',
      operationId: 'app.policies.registration.get',
    },
  })
  .delete('/apps/access/invite/:accessToken', ({ params }) => { throw new Error('Not implemented') }, {
    params: AppsModel.appPoliciesRegistrationDeleteParams,
    response: { 200: 'ApiResponse', 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['hidden'],
      summary: 'Delete an invitation from token',
      description: 'Remove an invitation from token',
      operationId: 'app.policies.registration.delete',
    },
  })
  .post('/apps/access/invite/:accessToken/register', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AppsModel.appPoliciesRegistrationRegisterParams,
    query: AppsModel.appPoliciesRegistrationRegisterQuery,
    response: { 200: 'User', 400: t.Void(), 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['hidden'],
      summary: 'Create an User by invitation',
      description: 'Registration for an invited user',
      operationId: 'app.policies.registration.register',
      security: [{}],
    },
  })
  .get('/apps/:appId', ({ params }) => { throw new Error('Not implemented') }, {
    params: AppsModel.appGetParams,
    response: { 200: 'App', 400: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Applications'],
      summary: 'Get an app',
      description: 'Get app informations',
      operationId: 'app.get',
      security: [{}, { always_allowed: [] }],
    },
  })
  .get('/apps/:appId/access', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AppsModel.appPoliciesListParams,
    query: AppsModel.appPoliciesListQuery,
    response: { 200: AppsModel.appPoliciesListResponse200, 404: t.Void() },
    detail: {
      tags: ['hidden'],
      summary: 'Get policies for an app',
      description: 'Get all policies for an app. Manage access for users',
      operationId: 'app.policies.list',
      security: [{}],
    },
  })
  .get('/apps/:appId/access/invite', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AppsModel.appPoliciesInvitationsListParams,
    query: AppsModel.appPoliciesInvitationsListQuery,
    response: { 200: AppsModel.appPoliciesInvitationsListResponse200, 404: t.Void() },
    detail: {
      tags: ['hidden'],
      summary: 'List invitations',
      description: 'Get all sent invitations',
      operationId: 'app.policies.invitations.list',
      security: [{}],
    },
  })
  .post('/apps/:appId/access/invite', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AppsModel.appPoliciesInvitationsCreateParams,
    query: AppsModel.appPoliciesInvitationsCreateQuery,
    response: { 200: 'AccessInvitation', 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['hidden'],
      summary: 'Invite an user',
      description: 'Invites a user to access the organization panel',
      operationId: 'app.policies.invitations.create',
      security: [{}, {}, { is_admin: [] }],
    },
  })
  .delete('/apps/:appId/access/invite/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: AppsModel.appPoliciesInvitationsDeleteParams,
    response: { 200: 'ApiResponse', 404: t.Void() },
    detail: {
      tags: ['hidden'],
      summary: 'Delete an invitation',
      description: 'Remove an invitation',
      operationId: 'app.policies.invitations.delete',
      security: [{}, {}, { is_admin: [] }],
    },
  })
  .get('/apps/:appId/access/profiles', ({ params }) => { throw new Error('Not implemented') }, {
    params: AppsModel.appPoliciesProfilesListParams,
    response: { 200: AppsModel.appPoliciesProfilesListResponse200 },
    detail: {
      tags: ['hidden'],
      summary: 'Get profiles',
      description: 'Get all profiles',
      operationId: 'app.policies.profiles.list',
      security: [{}],
    },
  })
  .get('/apps/:appId/access/:userId', ({ params }) => { throw new Error('Not implemented') }, {
    params: AppsModel.appPoliciesGetParams,
    response: { 200: 'PolicyProfile', 404: t.Void() },
    detail: {
      tags: ['hidden'],
      summary: 'Get police for an user',
      description: 'Find policy profile for an user on an app',
      operationId: 'app.policies.get',
      security: [{}],
    },
  })
  .post('/apps/:appId/access/:userId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AppsModel.appPoliciesUpdateParams,
    query: AppsModel.appPoliciesUpdateQuery,
    response: { 200: 'PolicyProfile', 404: t.Void() },
    detail: {
      tags: ['hidden'],
      summary: 'Update police for an user',
      description: 'Update police for an user on an app',
      operationId: 'app.policies.update',
      security: [{}, {}, { is_admin: [] }],
    },
  })
  .delete('/apps/:appId/access/:userId', ({ params }) => { throw new Error('Not implemented') }, {
    params: AppsModel.appPoliciesDeleteParams,
    response: { 200: 'ApiResponse', 404: t.Void() },
    detail: {
      tags: ['hidden'],
      summary: 'Delete police for an user',
      description: 'Cancel access for an user on an app',
      operationId: 'app.policies.delete',
      security: [{}, {}, { is_admin: [] }],
    },
  })
  .get('/apps/:appId/accountcategories', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AppsModel.appAccountingCategoriesListParams,
    query: AppsModel.appAccountingCategoriesListQuery,
    response: { 200: AppsModel.appAccountingCategoriesListResponse200, 404: t.Void() },
    detail: {
      tags: ['AccountCategories'],
      summary: 'List categories',
      operationId: 'app.accounting.categories.list',
      security: [{}],
    },
  })
  .post('/apps/:appId/accountcategories', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AppsModel.appAccountingCategoriesCreateParams,
    query: AppsModel.appAccountingCategoriesCreateQuery,
    response: { 200: 'AccountCategory', 404: t.Void() },
    detail: {
      tags: ['AccountCategories'],
      summary: 'Create a category',
      operationId: 'app.accounting.categories.create',
      security: [{}, {}],
    },
  })
  .get('/apps/:appId/accountcategories/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: AppsModel.appAccountingCategoriesGetParams,
    response: { 200: 'AccountCategory', 400: t.Void(), 404: t.Void() },
    detail: {
      tags: ['AccountCategories'],
      summary: 'Get a category',
      operationId: 'app.accounting.categories.get',
      security: [{}],
    },
  })
  .post('/apps/:appId/accountcategories/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AppsModel.appAccountingCategoriesUpdateParams,
    query: AppsModel.appAccountingCategoriesUpdateQuery,
    response: { 200: 'AccountCategory', 400: t.Void(), 404: t.Void() },
    detail: {
      tags: ['AccountCategories'],
      summary: 'Update a category',
      operationId: 'app.accounting.categories.update',
      security: [{}, {}],
    },
  })
  .delete('/apps/:appId/accountcategories/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: AppsModel.appAccountingCategoriesDeleteParams,
    response: { 200: t.Void(), 400: t.Void(), 404: t.Void() },
    detail: {
      tags: ['AccountCategories'],
      summary: 'Remove a category',
      operationId: 'app.accounting.categories.delete',
      security: [{}, {}],
    },
  })
  .get('/apps/:appId/accounting_entries', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AppsModel.appAccountingEntriesListParams,
    query: AppsModel.appAccountingEntriesListQuery,
    response: { 200: AppsModel.appAccountingEntriesListResponse200, 404: t.Void() },
    detail: {
      tags: ['Entries'],
      summary: 'List accounting entries',
      operationId: 'app.accounting.entries.list',
      security: [{}],
    },
  })
  .get('/apps/:appId/accounts', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AppsModel.appAccountingAccountsListParams,
    query: AppsModel.appAccountingAccountsListQuery,
    response: { 200: AppsModel.appAccountingAccountsListResponse200, 404: t.Void() },
    detail: {
      tags: ['Accounts'],
      summary: 'List Account',
      operationId: 'app.accounting.accounts.list',
      security: [{}],
    },
  })
  .post('/apps/:appId/accounts', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AppsModel.appAccountingAccountsCreateParams,
    query: AppsModel.appAccountingAccountsCreateQuery,
    response: { 200: 'Account', 404: t.Void() },
    detail: {
      tags: ['Accounts'],
      summary: 'Create a Account',
      operationId: 'app.accounting.accounts.create',
      security: [{}, {}],
    },
  })
  .post('/apps/:appId/accounts/batch', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AppsModel.appAccountingAccountsBatchParams,
    query: AppsModel.appAccountingAccountsBatchQuery,
    response: { 200: 'Account', 400: t.Void(), 404: t.Void() },
    detail: {
      tags: ['hidden'],
      summary: 'Create many accounts',
      description: 'Create many accounts',
      operationId: 'app.accounting.accounts.batch',
      security: [{}],
    },
  })
  .get('/apps/:appId/accounts/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: AppsModel.appAccountingAccountsGetParams,
    response: { 200: 'Account', 400: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Accounts'],
      summary: 'Get a Account',
      operationId: 'app.accounting.accounts.get',
      security: [{}],
    },
  })
  .post('/apps/:appId/accounts/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AppsModel.appAccountingAccountsUpdateParams,
    query: AppsModel.appAccountingAccountsUpdateQuery,
    response: { 200: 'Account', 400: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Accounts'],
      summary: 'Update a Account',
      operationId: 'app.accounting.accounts.update',
      security: [{}, {}],
    },
  })
  .delete('/apps/:appId/accounts/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: AppsModel.appAccountingAccountsDeleteParams,
    response: { 200: t.Void(), 400: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Accounts'],
      summary: 'Remove a Account',
      operationId: 'app.accounting.accounts.delete',
      security: [{}, {}],
    },
  })
  .get('/apps/:appId/apikeys', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AppsModel.appApikeysListParams,
    query: AppsModel.appApikeysListQuery,
    response: { 200: AppsModel.appApikeysListResponse200, 404: t.Void() },
    detail: {
      tags: ['Applications'],
      summary: 'Get all api keys',
      operationId: 'app.apikeys.list',
      security: [{}, { is_admin: [] }],
    },
  })
  .post('/apps/:appId/apikeys', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AppsModel.appApikeysCreateParams,
    query: AppsModel.appApikeysCreateQuery,
    response: { 200: 'ApiResponse', 404: t.Void() },
    detail: {
      tags: ['Applications'],
      summary: 'Create new API key',
      operationId: 'app.apikeys.create',
      security: [{}, {}, { is_admin: [] }],
    },
  })
  .delete('/apps/:appId/apikeys/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: AppsModel.appApikeysDeleteParams,
    response: { 200: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Applications'],
      summary: 'Remove an api key',
      operationId: 'app.apikeys.delete',
      security: [{}, {}, { is_admin: [] }],
    },
  })
  .get('/apps/:appId/apipartners', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AppsModel.appApipartnersListParams,
    query: AppsModel.appApipartnersListQuery,
    response: { 200: AppsModel.appApipartnersListResponse200, 404: t.Void() },
    detail: {
      tags: ['Applications'],
      summary: 'Get all api parners',
      operationId: 'app.apipartners.list',
      security: [{}],
    },
  })
  .get('/apps/:appId/attachments', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AppsModel.appAttachmentsListParams,
    query: AppsModel.appAttachmentsListQuery,
    response: { 200: AppsModel.appAttachmentsListResponse200, 404: t.Void() },
    detail: {
      tags: ['Attachments'],
      summary: 'List attachments',
      description: 'Get list of attachments',
      operationId: 'app.attachments.list',
      security: [{}],
    },
  })
  .put('/apps/:appId/attachments', ({ params }) => { throw new Error('Not implemented') }, {
    params: AppsModel.appSapAttestationsGenerateSapAttestationsParams,
    response: { 200: t.Void(), 400: t.Void(), 404: t.Void(), 422: t.Void() },
    detail: {
      tags: ['Attachments'],
      summary: 'Recreate S.A.P attestations',
      operationId: 'app.sapAttestations.generateSapAttestations',
      security: [{}],
    },
  })
  .post('/apps/:appId/attachments', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AppsModel.appAttachmentsCreateParams,
    query: AppsModel.appAttachmentsCreateQuery,
    response: { 200: t.Void(), 400: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Attachments'],
      summary: 'Attach a file on an object',
      operationId: 'app.attachments.create',
      security: [{}],
    },
  })
  .get('/apps/:appId/attachments/download', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AppsModel.appAttachmentsDownloadParams,
    query: AppsModel.appAttachmentsDownloadQuery,
    response: { 200: t.Void(), 400: t.Void(), 404: t.Void() },
    detail: {
      tags: ['attachments'],
      summary: 'Download a list of attachments in pdf into a .zip file',
      operationId: 'app.attachments.download',
      security: [{}],
    },
  })
  .get('/apps/:appId/attachments/sap-download', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AppsModel.appSapAttestationsDownloadParams,
    query: AppsModel.appSapAttestationsDownloadQuery,
    response: { 200: t.Void(), 400: t.Void(), 404: t.Void() },
    detail: {
      tags: ['attachments'],
      summary: 'Download a list of SAP attestations in pdf into a .zip file',
      operationId: 'app.sapAttestations.download',
      security: [{}],
    },
  })
  .get('/apps/:appId/attachments/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: AppsModel.appAttachmentsGetParams,
    response: { 200: t.Void(), 400: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Attachments'],
      summary: 'Get attachment by id',
      operationId: 'app.attachments.get',
      security: [{}],
    },
  })
  .delete('/apps/:appId/attachments/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: AppsModel.appAttachmentsDeleteParams,
    response: { 200: t.Void(), 400: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Attachments'],
      summary: 'Detach a file from id',
      operationId: 'app.attachments.delete',
      security: [{}],
    },
  })
  .get('/apps/:appId/attachments/:id/pdf', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AppsModel.appAttachmentsRedirectToPublicUrlParams,
    query: AppsModel.appAttachmentsRedirectToPublicUrlQuery,
    response: { 200: t.Void(), 400: t.Void(), 404: t.Void() },
    detail: {
      tags: ['attachments'],
      summary: 'Download the attachment as pdf',
      operationId: 'app.attachments.RedirectToPublicUrl',
      security: [{}],
    },
  })
  .get('/apps/:appId/bankdetails', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AppsModel.appDocumentsSalesBankdetailsListParams,
    query: AppsModel.appDocumentsSalesBankdetailsListQuery,
    response: { 200: AppsModel.appDocumentsSalesBankdetailsListResponse200, 404: t.Void() },
    detail: {
      tags: ['BankDetails'],
      summary: 'List BankDetails',
      operationId: 'app.documents.sales.bankdetails.list',
      security: [{}],
    },
  })
  .post('/apps/:appId/bankdetails', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AppsModel.appDocumentsSalesBankdetailsCreateParams,
    query: AppsModel.appDocumentsSalesBankdetailsCreateQuery,
    response: { 200: 'BankDetails', 404: t.Void() },
    detail: {
      tags: ['BankDetails'],
      summary: 'Create a BankDetails',
      operationId: 'app.documents.sales.bankdetails.create',
      security: [{}, {}],
    },
  })
  .get('/apps/:appId/bankdetails/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: AppsModel.appDocumentsSalesBankdetailsGetParams,
    response: { 200: 'BankDetails', 400: t.Void(), 404: t.Void() },
    detail: {
      tags: ['BankDetails'],
      summary: 'Get a BankDetails',
      operationId: 'app.documents.sales.bankdetails.get',
      security: [{}],
    },
  })
  .post('/apps/:appId/bankdetails/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AppsModel.appDocumentsSalesBankdetailsUpdateParams,
    query: AppsModel.appDocumentsSalesBankdetailsUpdateQuery,
    response: { 200: 'BankDetails', 400: t.Void(), 404: t.Void() },
    detail: {
      tags: ['BankDetails'],
      summary: 'Update a BankDetails',
      operationId: 'app.documents.sales.bankdetails.update',
      security: [{}, {}],
    },
  })
  .delete('/apps/:appId/bankdetails/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: AppsModel.appDocumentsSalesBankdetailsDeleteParams,
    response: { 200: t.Void(), 400: t.Void(), 404: t.Void() },
    detail: {
      tags: ['BankDetails'],
      summary: 'Remove a BankDetails',
      operationId: 'app.documents.sales.bankdetails.delete',
      security: [{}, {}],
    },
  })
  .get('/apps/:appId/banks', ({ params }) => { throw new Error('Not implemented') }, {
    params: AppsModel.appCashflowBanksListParams,
    response: { 200: AppsModel.appCashflowBanksListResponse200, 404: t.Void() },
    detail: {
      tags: ['hidden'],
      summary: 'List banks connected to bankin',
      operationId: 'app.cashflow.banks.list',
      security: [{}],
    },
  })
  .delete('/apps/:appId/banks', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AppsModel.appCashflowBanksDeleteParams,
    query: AppsModel.appCashflowBanksDeleteQuery,
    response: { 200: AppsModel.appCashflowBanksDeleteResponse200, 404: t.Void() },
    detail: {
      tags: ['hidden'],
      summary: 'Remove a Bankin synchronization',
      description:
        'The deletion of the account is irreversible, it will not be possible to resume synchronization as it is afterwards. - If transactions have been exported to accounting or used as payment, the CashflowSource will be left as it is. Resuming synchronization will remain impossible. If you re-import the account, a new CashflowSource will be created and transactions will therefore be duplicated. - Otherwise, if the CashflowSource was not used, it as well as its transactions will be deleted',
      operationId: 'app.cashflow.banks.delete',
      security: [{}, {}],
    },
  })
  .get('/apps/:appId/banks/connect', ({ params }) => { throw new Error('Not implemented') }, {
    params: AppsModel.appCashflowBanksConnectParams,
    response: { 200: AppsModel.appCashflowBanksConnectResponse200, 404: t.Void() },
    detail: {
      tags: ['hidden'],
      summary: 'Get the link to the funnel to connect a bank with Sinao',
      operationId: 'app.cashflow.banks.connect',
      security: [{}, {}],
    },
  })
  .post('/apps/:appId/banks/synchronize', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AppsModel.appCashflowBanksSynchronizeParams,
    query: AppsModel.appCashflowBanksSynchronizeQuery,
    response: { 200: 'CashflowSource', 404: t.Void() },
    detail: {
      tags: ['hidden'],
      summary: 'Triggers synchronization at Bankin then synchronizes transactions with Sinao',
      operationId: 'app.cashflow.banks.synchronize',
      security: [{}, {}],
    },
  })
  .get('/apps/:appId/banks/:id/funnel/edit', ({ params }) => { throw new Error('Not implemented') }, {
    params: AppsModel.appCashflowBanksUrlEditParams,
    response: { 200: AppsModel.appCashflowBanksUrlEditResponse200, 404: t.Void() },
    detail: {
      tags: ['hidden'],
      summary: 'Get the link to the funnel to edit password',
      operationId: 'app.cashflow.banks.url_edit',
      security: [{}],
    },
  })
  .get('/apps/:appId/banks/:id/funnel/sync', ({ params }) => { throw new Error('Not implemented') }, {
    params: AppsModel.appCashflowBanksUrlSyncParams,
    response: { 200: AppsModel.appCashflowBanksUrlSyncResponse200, 404: t.Void() },
    detail: {
      tags: ['hidden'],
      summary: 'Get the link to the funnel to start manually a synchronization (SCA)',
      operationId: 'app.cashflow.banks.url_sync',
      security: [{}],
    },
  })
  .get('/apps/:appId/banks/:id/funnel/validate', ({ params }) => { throw new Error('Not implemented') }, {
    params: AppsModel.appCashflowBanksUrlValidateParams,
    response: { 200: AppsModel.appCashflowBanksUrlValidateResponse200, 404: t.Void() },
    detail: {
      tags: ['hidden'],
      summary: 'Get the link to the funnel to validate a pro item (SCA)',
      operationId: 'app.cashflow.banks.url_validate',
      security: [{}],
    },
  })
  .post('/apps/:appId/banks/:id/select_accounts', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AppsModel.appCashflowBanksSelectAccountsParams,
    query: AppsModel.appCashflowBanksSelectAccountsQuery,
    response: { 200: 'CashflowSource', 404: t.Void() },
    detail: {
      tags: ['hidden'],
      summary: 'Select accounts to synchronize',
      operationId: 'app.cashflow.banks.select_accounts',
      security: [{}, {}],
    },
  })
  .get('/apps/:appId/cashflowsources', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AppsModel.appCashflowCashflowsourcesListParams,
    query: AppsModel.appCashflowCashflowsourcesListQuery,
    response: { 200: AppsModel.appCashflowCashflowsourcesListResponse200, 404: t.Void() },
    detail: {
      tags: ['Sources'],
      summary: 'List CashflowSource',
      operationId: 'app.cashflow.cashflowsources.list',
      security: [{}],
    },
  })
  .post('/apps/:appId/cashflowsources', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AppsModel.appCashflowCashflowsourcesCreateParams,
    query: AppsModel.appCashflowCashflowsourcesCreateQuery,
    response: { 200: 'CashflowSource', 404: t.Void() },
    detail: {
      tags: ['Sources'],
      summary: 'Create a CashflowSource',
      operationId: 'app.cashflow.cashflowsources.create',
      security: [{}],
    },
  })
  .get('/apps/:appId/cashflowsources/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: AppsModel.appCashflowCashflowsourcesGetParams,
    response: { 200: 'CashflowSource', 400: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Sources'],
      summary: 'Get a CashflowSource',
      operationId: 'app.cashflow.cashflowsources.get',
      security: [{}],
    },
  })
  .post('/apps/:appId/cashflowsources/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AppsModel.appCashflowCashflowsourcesUpdateParams,
    query: AppsModel.appCashflowCashflowsourcesUpdateQuery,
    response: { 200: 'CashflowSource', 400: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Sources'],
      summary: 'Update a CashflowSource',
      operationId: 'app.cashflow.cashflowsources.update',
      security: [{}],
    },
  })
  .delete('/apps/:appId/cashflowsources/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: AppsModel.appCashflowCashflowsourcesDeleteParams,
    response: { 200: t.Void(), 400: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Sources'],
      summary: 'Remove a CashflowSource',
      operationId: 'app.cashflow.cashflowsources.delete',
      security: [{}],
    },
  })
  .post('/apps/:appId/contacts/merge', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AppsModel.appContactsTransformMergeParams,
    query: AppsModel.appContactsTransformMergeQuery,
    response: { 200: t.Void(), 400: t.Void(), 404: t.Void() },
    detail: {
      tags: ['hidden'],
      summary: 'Merge many contacts',
      operationId: 'app.contacts.transform.merge',
      security: [{}, {}],
    },
  })
  .post('/apps/:appId/email/batch', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AppsModel.appContactsEmailBatchParams,
    query: AppsModel.appContactsEmailBatchQuery,
    response: { 200: t.Void(), 400: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Emails'],
      summary: 'Send emails',
      operationId: 'app.contacts.email.batch',
      security: [{}, {}],
    },
  })
  .post('/apps/:appId/email/document', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AppsModel.appContactsEmailSendParams,
    query: AppsModel.appContactsEmailSendQuery,
    response: { 200: t.Void(), 400: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Emails'],
      summary: 'Send an email',
      operationId: 'app.contacts.email.send',
      security: [{}, {}],
    },
  })
  .get('/apps/:appId/establishments/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: AppsModel.appContactsEstablishmentsGetParams,
    response: { 200: 'EstablishmentIdentity', 400: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Establishments'],
      summary: 'Get an establishment',
      description: 'Get an establishment by id',
      operationId: 'app.contacts.establishments.get',
      security: [{}],
    },
  })
  .post('/apps/:appId/establishments/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AppsModel.appContactsEstablishmentsUpdateParams,
    query: AppsModel.appContactsEstablishmentsUpdateQuery,
    response: { 200: 'EstablishmentIdentity', 400: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Establishments'],
      summary: 'Update an establishment',
      description: 'Update an establishment by id',
      operationId: 'app.contacts.establishments.update',
      security: [{}, {}],
    },
  })
  .delete('/apps/:appId/establishments/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: AppsModel.appContactsEstablishmentsDeleteParams,
    response: { 200: 'ApiResponse', 400: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Establishments'],
      summary: 'Remove an establishment',
      description: 'Remove an establishment',
      operationId: 'app.contacts.establishments.delete',
      security: [{}],
    },
  })
  .get('/apps/:appId/exports', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AppsModel.appAccountingExportListParams,
    query: AppsModel.appAccountingExportListQuery,
    response: { 200: AppsModel.appAccountingExportListResponse200, 404: t.Void() },
    detail: {
      tags: ['Exports'],
      summary: 'List ExportEntity',
      operationId: 'app.accounting.export.list',
      security: [{}],
    },
  })
  .post('/apps/:appId/exports', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AppsModel.appAccountingExportCreateParams,
    query: AppsModel.appAccountingExportCreateQuery,
    response: { 200: 'ExportEntity', 404: t.Void() },
    detail: {
      tags: ['Exports'],
      summary: 'Create a ExportEntity',
      operationId: 'app.accounting.export.create',
      security: [{}, {}],
    },
  })
  .get('/apps/:appId/exports/acd_compta', ({ params }) => { throw new Error('Not implemented') }, {
    params: AppsModel.appAccountingExportAcdComptaGetUuidParams,
    response: {
      200: AppsModel.appAccountingExportAcdComptaGetUuidResponse200,
      400: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['Exports', 'ACD'],
      summary: 'Get the ACD UUID for authentification',
      description: 'If response UUID is empty, you must register your identifiants.',
      operationId: 'app.accounting.export.AcdComptaGetUuid',
      security: [{}],
    },
  })
  .post('/apps/:appId/exports/acd_compta', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AppsModel.appAccountingExportAcdComptaSetUuidParams,
    query: AppsModel.appAccountingExportAcdComptaSetUuidQuery,
    response: {
      200: AppsModel.appAccountingExportAcdComptaSetUuidResponse200,
      400: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['Exports', 'ACD'],
      summary: 'Register ACD identifiants',
      description:
        'Sinao will try to connect ACD authentification with your ids. If succed, Sinao will store your ids.',
      operationId: 'app.accounting.export.AcdComptaSetUuid',
      security: [{}],
    },
  })
  .get('/apps/:appId/exports/download', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AppsModel.appAccountingExportDownloadParams,
    query: AppsModel.appAccountingExportDownloadQuery,
    response: { 200: t.Void(), 400: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Exports'],
      summary: 'Download the export entity as zip',
      operationId: 'app.accounting.export.download',
      security: [{}],
    },
  })
  .get('/apps/:appId/exports/months', ({ params }) => { throw new Error('Not implemented') }, {
    params: AppsModel.appAccountingExportListByMonthsParams,
    response: { 200: AppsModel.appAccountingExportListByMonthsResponse200, 404: t.Void() },
    detail: {
      tags: ['Exports'],
      summary: 'List ExportEntity',
      operationId: 'app.accounting.export.list_by_months',
      security: [{}],
    },
  })
  .get('/apps/:appId/exports/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: AppsModel.appAccountingExportGetParams,
    response: { 200: 'ExportEntity', 400: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Exports'],
      summary: 'Get a ExportEntity',
      operationId: 'app.accounting.export.get',
      security: [{}],
    },
  })
  .delete('/apps/:appId/exports/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: AppsModel.appAccountingExportDeleteParams,
    response: { 200: t.Void(), 400: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Exports'],
      summary: 'Remove a ExportEntity',
      operationId: 'app.accounting.export.delete',
      security: [{}, {}],
    },
  })
  .get('/apps/:appId/invoices', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AppsModel.appDocumentsSalesInvoicesListParams,
    query: AppsModel.appDocumentsSalesInvoicesListQuery,
    response: { 200: AppsModel.appDocumentsSalesInvoicesListResponse200, 404: t.Void() },
    detail: {
      tags: ['Invoices'],
      summary: 'List invoices',
      description: 'Get list of invoices',
      operationId: 'app.documents.sales.invoices.list',
      security: [{}],
    },
  })
  .post('/apps/:appId/invoices', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AppsModel.appDocumentsSalesInvoicesCreateParams,
    query: AppsModel.appDocumentsSalesInvoicesCreateQuery,
    response: { 200: 'Invoice', 404: t.Void() },
    detail: {
      tags: ['Invoices'],
      summary: 'Create an invoice',
      description:
        'Create a new invoice with an Organization or a Person. Relationship store notes, metadata and accounting settings parameters',
      operationId: 'app.documents.sales.invoices.create',
      security: [{}, {}],
    },
  })
  .post('/apps/:appId/invoices/batch', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AppsModel.appDocumentsSalesInvoicesBatchParams,
    query: AppsModel.appDocumentsSalesInvoicesBatchQuery,
    response: { 200: 'Invoice', 400: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Invoices'],
      summary: 'Create or update many invoices',
      description: 'Create or update many invoices',
      operationId: 'app.documents.sales.invoices.batch',
      security: [{}],
    },
  })
  .delete('/apps/:appId/invoices/batch', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AppsModel.appDocumentsSalesInvoicesBatchDeleteParams,
    query: AppsModel.appDocumentsSalesInvoicesBatchDeleteQuery,
    response: { 200: 'ApiResponse', 400: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Invoices'],
      summary: 'Delete many invoices',
      description: 'Delete many invoices',
      operationId: 'app.documents.sales.invoices.batch_delete',
      security: [{}],
    },
  })
  .get('/apps/:appId/invoices/download', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AppsModel.appDocumentsSalesInvoicesDownloadParams,
    query: AppsModel.appDocumentsSalesInvoicesDownloadQuery,
    response: { 200: t.Void(), 400: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Invoices'],
      summary: 'Download a list of invoices in pdf into a .zip file',
      operationId: 'app.documents.sales.invoices.download',
      security: [{}],
    },
  })
  .post('/apps/:appId/invoices/fresh', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AppsModel.appDocumentsSalesInvoicesFreshParams,
    query: AppsModel.appDocumentsSalesInvoicesFreshQuery,
    response: {
      200: AppsModel.appDocumentsSalesInvoicesFreshResponse200,
      400: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['Invoices'],
      summary: 'Regenerate pdf and recalcul amounts of invoice',
      operationId: 'app.documents.sales.invoices.fresh',
      security: [{}],
    },
  })
  .get('/apps/:appId/invoices/nextnumber', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AppsModel.appDocumentsSalesInvoicesNextnumberParams,
    query: AppsModel.appDocumentsSalesInvoicesNextnumberQuery,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['Invoices'],
      summary: 'Get the next invoice number for preview',
      operationId: 'app.documents.sales.invoices.nextnumber',
      security: [{}],
    },
  })
  .get('/apps/:appId/invoices/statistics', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AppsModel.appDocumentsSalesInvoicesStatisticsParams,
    query: AppsModel.appDocumentsSalesInvoicesStatisticsQuery,
    response: {
      200: AppsModel.appDocumentsSalesInvoicesStatisticsResponse200,
      400: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['Invoices'],
      summary: 'Obtain statistics about invoices',
      operationId: 'app.documents.sales.invoices.statistics',
      security: [{}],
    },
  })
  .get('/apps/:appId/invoices/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: AppsModel.appDocumentsSalesInvoicesGetParams,
    response: { 200: 'Invoice', 400: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Invoices'],
      summary: 'Get an invoice',
      description: 'Get an Sales/Invoice object by Id',
      operationId: 'app.documents.sales.invoices.get',
      security: [{}],
    },
  })
  .post('/apps/:appId/invoices/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AppsModel.appDocumentsSalesInvoicesUpdateParams,
    query: AppsModel.appDocumentsSalesInvoicesUpdateQuery,
    response: { 200: 'Invoice', 400: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Invoices'],
      summary: 'Update an invoice',
      description: 'Update an invoice by id',
      operationId: 'app.documents.sales.invoices.update',
      security: [{}, {}],
    },
  })
  .delete('/apps/:appId/invoices/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: AppsModel.appDocumentsSalesInvoicesDeleteParams,
    response: { 200: 'ApiResponse', 400: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Invoices'],
      summary: 'Remove an invoice',
      description: 'Remove an invoice by id : only for draft',
      operationId: 'app.documents.sales.invoices.delete',
      security: [{}, {}],
    },
  })
  .post('/apps/:appId/invoices/:id/attach', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AppsModel.appDocumentsSalesInvoicesAttachParams,
    query: AppsModel.appDocumentsSalesInvoicesAttachQuery,
    response: { 200: t.Void(), 400: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Invoices'],
      summary: 'Attach a file at an invoice',
      operationId: 'app.documents.sales.invoices.attach',
      security: [{}],
    },
  })
  .delete('/apps/:appId/invoices/:id/attach', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AppsModel.appDocumentsSalesInvoicesDetachParams,
    query: AppsModel.appDocumentsSalesInvoicesDetachQuery,
    response: { 200: t.Void(), 400: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Invoices'],
      summary: 'Detach a file at an invoice',
      operationId: 'app.documents.sales.invoices.detach',
      security: [{}],
    },
  })
  .post('/apps/:appId/invoices/:id/avoid', ({ params }) => { throw new Error('Not implemented') }, {
    params: AppsModel.appDocumentsSalesInvoicesAvoidParams,
    response: { 200: t.Void(), 400: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Invoices'],
      summary: 'Create a creditnote on an invoice',
      operationId: 'app.documents.sales.invoices.avoid',
      security: [{}, {}],
    },
  })
  .post('/apps/:appId/invoices/:id/duplicate', ({ params }) => { throw new Error('Not implemented') }, {
    params: AppsModel.appDocumentsSalesInvoicesDuplicateParams,
    response: { 200: t.Void(), 400: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Invoices'],
      summary: 'Duplicate an invoice',
      operationId: 'app.documents.sales.invoices.duplicate',
      security: [{}],
    },
  })
  .post('/apps/:appId/invoices/:id/finalize', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AppsModel.appDocumentsSalesInvoicesFinalizeParams,
    query: AppsModel.appDocumentsSalesInvoicesFinalizeQuery,
    response: { 200: t.Void(), 400: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Invoices'],
      summary: 'Finalize an invoice',
      operationId: 'app.documents.sales.invoices.finalize',
      security: [{}, {}],
    },
  })
  .get('/apps/:appId/invoices/:id/pdf', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AppsModel.appDocumentsSalesInvoicesPdfParams,
    query: AppsModel.appDocumentsSalesInvoicesPdfQuery,
    response: { 200: t.Void(), 400: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Invoices'],
      summary: 'Download the invoice as pdf',
      operationId: 'app.documents.sales.invoices.pdf',
      security: [{}],
    },
  })
  .get('/apps/:appId/invoices/:id/preview.jpg', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AppsModel.appDocumentsSalesInvoicesPreviewParams,
    query: AppsModel.appDocumentsSalesInvoicesPreviewQuery,
    response: { 200: t.Void(), 400: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Invoices'],
      summary: 'Download invoice as jpeg',
      operationId: 'app.documents.sales.invoices.preview',
      security: [{}],
    },
  })
  .post('/apps/:appId/invoices/:id/tag', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AppsModel.appDocumentsSalesInvoicesTagParams,
    query: AppsModel.appDocumentsSalesInvoicesTagQuery,
    response: { 200: t.Void(), 400: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Invoices'],
      summary: 'Add a tag on an invoice',
      operationId: 'app.documents.sales.invoices.tag',
      security: [{}],
    },
  })
  .delete('/apps/:appId/invoices/:id/tag', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AppsModel.appDocumentsSalesInvoicesUntagParams,
    query: AppsModel.appDocumentsSalesInvoicesUntagQuery,
    response: { 200: t.Void(), 400: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Invoices'],
      summary: 'Delete a tag on an invoice',
      operationId: 'app.documents.sales.invoices.untag',
      security: [{}],
    },
  })
  .post('/apps/:appId/invoices/:id/updatestatus', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AppsModel.appDocumentsSalesInvoicesUpdatestatusParams,
    query: AppsModel.appDocumentsSalesInvoicesUpdatestatusQuery,
    response: { 200: t.Void(), 400: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Invoices'],
      summary: 'Update the status of an invoice',
      operationId: 'app.documents.sales.invoices.updatestatus',
      security: [{}, {}],
    },
  })
  .get('/apps/:appId/logs/autoreconcile', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AppsModel.appCashflowLogsautoreconciliationsListParams,
    query: AppsModel.appCashflowLogsautoreconciliationsListQuery,
    response: { 200: t.Void(), 404: t.Void() },
    detail: {
      tags: ['hidden'],
      summary: 'List autoreconciliation logs',
      operationId: 'app.cashflow.logsautoreconciliations.list',
      security: [{}],
    },
  })
  .post('/apps/:appId/logs/autoreconcile', ({ params }) => { throw new Error('Not implemented') }, {
    params: AppsModel.appCashflowLogsautoreconciliationsStartParams,
    response: { 200: t.Void(), 404: t.Void() },
    detail: {
      tags: ['hidden'],
      summary: 'Start force autoreconciliation',
      operationId: 'app.cashflow.logsautoreconciliations.start',
      security: [{}],
    },
  })
  .delete('/apps/:appId/logs/autoreconcile', ({ params }) => { throw new Error('Not implemented') }, {
    params: AppsModel.appCashflowLogsautoreconciliationsClearParams,
    response: { 200: t.Void(), 404: t.Void() },
    detail: {
      tags: ['hidden'],
      summary: 'Clear autoreconciliation logs',
      operationId: 'app.cashflow.logsautoreconciliations.clear',
      security: [{}],
    },
  })
  .get('/apps/:appId/organization', ({ params }) => { throw new Error('Not implemented') }, {
    params: AppsModel.appOrganizationGetParams,
    response: { 200: AppsModel.appOrganizationGetResponse200, 404: t.Void() },
    detail: {
      tags: ['Organization profile'],
      summary: 'Get organization profile for current app',
      operationId: 'app.organization.get',
      security: [{}, { always_allowed: [] }],
    },
  })
  .post('/apps/:appId/organization', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AppsModel.appOrganizationUpdateParams,
    query: AppsModel.appOrganizationUpdateQuery,
    response: { 200: 'SinaoOrganization', 400: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Organization profile'],
      summary: 'Update organization profile for current app',
      operationId: 'app.organization.update',
      security: [{}, {}],
    },
  })
  .get('/apps/:appId/organizations', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AppsModel.appContactsOrganizationsListParams,
    query: AppsModel.appContactsOrganizationsListQuery,
    response: {
      200: AppsModel.appContactsOrganizationsListResponse200,
      400: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['Organizations'],
      summary: 'List organizations',
      description: 'List all organizations',
      operationId: 'app.contacts.organizations.list',
      security: [{}],
    },
  })
  .post('/apps/:appId/organizations', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AppsModel.appContactsOrganizationsCreateParams,
    query: AppsModel.appContactsOrganizationsCreateQuery,
    response: { 200: 'ContactOrganization', 400: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Organizations'],
      summary: 'Create an organization',
      description:
        'Create a contact organization. This organization will be automatically completed and updated by public data. The public profile will be automatically find by NationalID',
      operationId: 'app.contacts.organizations.create',
      security: [{}, {}],
    },
  })
  .post('/apps/:appId/organizations/batch', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AppsModel.appContactsOrganizationsBatchParams,
    query: AppsModel.appContactsOrganizationsBatchQuery,
    response: { 200: 'ContactOrganization', 400: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Organizations'],
      summary: 'Create multiple organizations',
      description:
        'Create a contact organization. This organization will be automatically completed and updated by public data. The public profile will be automatically find by NationalID',
      operationId: 'app.contacts.organizations.batch',
      security: [{}],
    },
  })
  .get('/apps/:appId/organizations/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: AppsModel.appContactsOrganizationsGetParams,
    response: { 200: 'ContactOrganization', 400: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Organizations'],
      summary: 'Get an organization',
      description: 'Get an organization by id',
      operationId: 'app.contacts.organizations.get',
      security: [{}],
    },
  })
  .post('/apps/:appId/organizations/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AppsModel.appContactsOrganizationsUpdateParams,
    query: AppsModel.appContactsOrganizationsUpdateQuery,
    response: { 200: 'ContactOrganization', 400: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Organizations'],
      summary: 'Update an organization',
      description: 'Update an organization by id',
      operationId: 'app.contacts.organizations.update',
      security: [{}, {}],
    },
  })
  .delete('/apps/:appId/organizations/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: AppsModel.appContactsOrganizationsDeleteParams,
    response: { 200: 'ApiResponse', 400: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Organizations'],
      summary: 'Remove an organization',
      description: 'Remove an organization',
      operationId: 'app.contacts.organizations.delete',
      security: [{}],
    },
  })
  .get('/apps/:appId/organizations/:id/restore', ({ params }) => { throw new Error('Not implemented') }, {
    params: AppsModel.appContactsOrganizationsRestoreParams,
    response: { 200: 'ContactOrganization', 400: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Organizations'],
      summary: 'Restore an organization',
      description: 'Restore an organization by id',
      operationId: 'app.contacts.organizations.restore',
      security: [{}],
    },
  })
  .get('/apps/:appId/payments', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AppsModel.appPaymentsPaymentsListParams,
    query: AppsModel.appPaymentsPaymentsListQuery,
    response: { 200: AppsModel.appPaymentsPaymentsListResponse200, 404: t.Void() },
    detail: {
      tags: ['Payments'],
      summary: 'List payments',
      description: 'Get list of payments',
      operationId: 'app.payments.payments.list',
      security: [{}],
    },
  })
  .get('/apps/:appId/payments/recipe_book', ({ params }) => { throw new Error('Not implemented') }, {
    params: AppsModel.appPaymentsPaymentsRecipeBookParams,
    response: { 200: t.Void(), 400: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Payments'],
      summary: 'Get the recipe book',
      description: 'Get a Payment object by Id',
      operationId: 'app.payments.payments.recipe_book',
      security: [{}],
    },
  })
  .get('/apps/:appId/payments/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: AppsModel.appPaymentsPaymentsGetParams,
    response: { 200: 'Payment', 400: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Payments'],
      summary: 'Get a payment',
      description: 'Get a Payment object by Id',
      operationId: 'app.payments.payments.get',
      security: [{}],
    },
  })
  .delete('/apps/:appId/payments/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: AppsModel.appPaymentsPaymentsDeleteParams,
    response: { 200: 'ApiResponse', 400: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Payments'],
      summary: 'Remove a payment',
      description: 'Remove a payment by id',
      operationId: 'app.payments.payments.delete',
      security: [{}, {}],
    },
  })
  .get('/apps/:appId/persons', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AppsModel.appContactsPersonsListParams,
    query: AppsModel.appContactsPersonsListQuery,
    response: { 200: AppsModel.appContactsPersonsListResponse200, 400: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Persons'],
      summary: 'List persons',
      description: 'Get all persons',
      operationId: 'app.contacts.persons.list',
      security: [{}],
    },
  })
  .post('/apps/:appId/persons', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AppsModel.appContactsPersonsCreateParams,
    query: AppsModel.appContactsPersonsCreateQuery,
    response: { 200: 'ContactPerson', 400: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Persons'],
      summary: 'Create a person',
      description: 'Create a new person. Represent a private contact',
      operationId: 'app.contacts.persons.create',
      security: [{}, {}],
    },
  })
  .post('/apps/:appId/persons/batch', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AppsModel.appContactsPersonsBatchParams,
    query: AppsModel.appContactsPersonsBatchQuery,
    response: { 200: 'ContactPerson', 400: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Persons'],
      summary: 'Create multiple persons',
      description: 'Create a new person. Represent a private contact',
      operationId: 'app.contacts.persons.batch',
      security: [{}],
    },
  })
  .get('/apps/:appId/persons/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: AppsModel.appContactsPersonsGetParams,
    response: { 200: 'ContactPerson', 400: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Persons'],
      summary: 'Get a person',
      description: 'Get a person by id',
      operationId: 'app.contacts.persons.get',
      security: [{}],
    },
  })
  .post('/apps/:appId/persons/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AppsModel.appContactsPersonsUpdateParams,
    query: AppsModel.appContactsPersonsUpdateQuery,
    response: { 200: 'ContactPerson', 400: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Persons'],
      summary: 'Update a person',
      description: 'Update a person by id',
      operationId: 'app.contacts.persons.update',
      security: [{}, {}],
    },
  })
  .delete('/apps/:appId/persons/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: AppsModel.appContactsPersonsDeleteParams,
    response: { 200: 'ApiResponse', 400: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Persons'],
      summary: 'Remove a person',
      description: 'Remove an person',
      operationId: 'app.contacts.persons.delete',
      security: [{}],
    },
  })
  .get('/apps/:appId/persons/:id/restore', ({ params }) => { throw new Error('Not implemented') }, {
    params: AppsModel.appContactsPersonsRestoreParams,
    response: { 200: 'ContactPerson', 400: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Persons'],
      summary: 'Restore a person',
      description: 'Restore a person by id',
      operationId: 'app.contacts.persons.restore',
      security: [{}],
    },
  })
  .get('/apps/:appId/ping', ({ params }) => { throw new Error('Not implemented') }, {
    params: AppsModel.appPingParams,
    response: { 200: t.Void(), 404: t.Void(), 405: t.Void() },
    detail: {
      tags: ['hidden'],
      summary: 'Ping app web hostname',
      description: 'Try if a specific app is online',
      operationId: 'app.ping',
      security: [{}, { always_allowed: [] }],
    },
  })
  .get('/apps/:appId/productcategory', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AppsModel.appCatalogCategoriesListParams,
    query: AppsModel.appCatalogCategoriesListQuery,
    response: { 200: AppsModel.appCatalogCategoriesListResponse200, 404: t.Void() },
    detail: {
      tags: ['hidden'],
      summary: 'List product categories',
      description: 'Get list of product categories',
      operationId: 'app.catalog.categories.list',
      security: [{}],
    },
  })
  .post('/apps/:appId/productcategory', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AppsModel.appCatalogCategoriesCreateParams,
    query: AppsModel.appCatalogCategoriesCreateQuery,
    response: { 200: 'ProductCategory', 404: t.Void() },
    detail: {
      tags: ['hidden'],
      summary: 'Create a product category',
      description: 'Create a new product category',
      operationId: 'app.catalog.categories.create',
      security: [{}],
    },
  })
  .get('/apps/:appId/productcategory/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: AppsModel.appCatalogCategoriesGetParams,
    response: { 200: 'ProductCategory', 400: t.Void(), 404: t.Void() },
    detail: {
      tags: ['hidden'],
      summary: 'Get a product category',
      description: 'Get a Product category object by Id',
      operationId: 'app.catalog.categories.get',
      security: [{}],
    },
  })
  .post('/apps/:appId/productcategory/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AppsModel.appCatalogCategoriesUpdateParams,
    query: AppsModel.appCatalogCategoriesUpdateQuery,
    response: { 200: 'ProductCategory', 400: t.Void(), 404: t.Void() },
    detail: {
      tags: ['hidden'],
      summary: 'Update a product category',
      description: 'Update a product category by id',
      operationId: 'app.catalog.categories.update',
      security: [{}],
    },
  })
  .delete('/apps/:appId/productcategory/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: AppsModel.appCatalogCategoriesDeleteParams,
    response: { 200: 'ApiResponse', 400: t.Void(), 404: t.Void() },
    detail: {
      tags: ['hidden'],
      summary: 'Remove a product category',
      description: 'Remove a product category by id',
      operationId: 'app.catalog.categories.delete',
      security: [{}],
    },
  })
  .get('/apps/:appId/products', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AppsModel.appCatalogProductsListParams,
    query: AppsModel.appCatalogProductsListQuery,
    response: { 200: AppsModel.appCatalogProductsListResponse200, 404: t.Void() },
    detail: {
      tags: ['Products'],
      summary: 'List products',
      description: 'Get list of products',
      operationId: 'app.catalog.products.list',
      security: [{}],
    },
  })
  .post('/apps/:appId/products', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AppsModel.appCatalogProductsCreateParams,
    query: AppsModel.appCatalogProductsCreateQuery,
    response: { 200: 'Product', 404: t.Void() },
    detail: {
      tags: ['Products'],
      summary: 'Create a product',
      description: 'Create a new product',
      operationId: 'app.catalog.products.create',
      security: [{}, {}],
    },
  })
  .post('/apps/:appId/products/batch', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AppsModel.appCatalogProductsBatchParams,
    query: AppsModel.appCatalogProductsBatchQuery,
    response: { 200: 'Product', 400: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Products'],
      summary: 'Create multiple products',
      description: 'Create a new product',
      operationId: 'app.catalog.products.batch',
      security: [{}],
    },
  })
  .get('/apps/:appId/products/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: AppsModel.appCatalogProductsGetParams,
    response: { 200: 'Product', 400: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Products'],
      summary: 'Get a product',
      description: 'Get a Product object by Id',
      operationId: 'app.catalog.products.get',
      security: [{}],
    },
  })
  .post('/apps/:appId/products/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AppsModel.appCatalogProductsUpdateParams,
    query: AppsModel.appCatalogProductsUpdateQuery,
    response: { 200: 'Product', 400: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Products'],
      summary: 'Update a product',
      description: 'Update a product by id',
      operationId: 'app.catalog.products.update',
      security: [{}, {}],
    },
  })
  .delete('/apps/:appId/products/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: AppsModel.appCatalogProductsDeleteParams,
    response: { 200: 'ApiResponse', 400: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Products'],
      summary: 'Remove a product',
      description: 'Remove a product by id',
      operationId: 'app.catalog.products.delete',
      security: [{}, {}],
    },
  })
  .post('/apps/:appId/products/:id/attach', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AppsModel.appCatalogProductsAttachParams,
    query: AppsModel.appCatalogProductsAttachQuery,
    response: { 200: t.Void(), 400: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Products'],
      summary: 'Attach a file',
      operationId: 'app.catalog.products.attach',
      security: [{}],
    },
  })
  .delete('/apps/:appId/products/:id/attach', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AppsModel.appCatalogProductsDetachParams,
    query: AppsModel.appCatalogProductsDetachQuery,
    response: { 200: t.Void(), 400: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Products'],
      summary: 'Detach a file',
      operationId: 'app.catalog.products.detach',
      security: [{}],
    },
  })
  .get('/apps/:appId/productstocks', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AppsModel.appCatalogStocksListParams,
    query: AppsModel.appCatalogStocksListQuery,
    response: { 200: AppsModel.appCatalogStocksListResponse200, 404: t.Void() },
    detail: {
      tags: ['Stocks'],
      summary: 'List stocks',
      description: 'Get list of stocks',
      operationId: 'app.catalog.stocks.list',
      security: [{}],
    },
  })
  .post('/apps/:appId/productstocks', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AppsModel.appCatalogStocksCreateParams,
    query: AppsModel.appCatalogStocksCreateQuery,
    response: { 200: 'ProductStock', 404: t.Void() },
    detail: {
      tags: ['Stocks'],
      summary: 'Create a stocks',
      description: 'Create a new stocks',
      operationId: 'app.catalog.stocks.create',
      security: [{}, {}],
    },
  })
  .get('/apps/:appId/productstocks/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: AppsModel.appCatalogStocksGetParams,
    response: { 200: 'ProductStock', 400: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Stocks'],
      summary: 'Get a stocks',
      description: 'Get a Product object by Id',
      operationId: 'app.catalog.stocks.get',
      security: [{}],
    },
  })
  .post('/apps/:appId/productstocks/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AppsModel.appCatalogStocksUpdateParams,
    query: AppsModel.appCatalogStocksUpdateQuery,
    response: { 200: 'ProductStock', 400: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Stocks'],
      summary: 'Update a stocks',
      description: 'Update a stocks by id',
      operationId: 'app.catalog.stocks.update',
      security: [{}, {}],
    },
  })
  .delete('/apps/:appId/productstocks/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: AppsModel.appCatalogStocksDeleteParams,
    response: { 200: 'ApiResponse', 400: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Stocks'],
      summary: 'Remove a stocks',
      description: 'Remove a stocks by id',
      operationId: 'app.catalog.stocks.delete',
      security: [{}, {}],
    },
  })
  .post('/apps/:appId/productstocks/:id/destruct', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AppsModel.appCatalogStocksDestructParams,
    query: AppsModel.appCatalogStocksDestructQuery,
    response: { 200: 'ProductStock', 400: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Stocks'],
      summary: 'Destruct a quantity of stock (forgotten, destructed, expirated stock...)',
      description: 'Update a stocks by id to reduce quantity of stocks',
      operationId: 'app.catalog.stocks.destruct',
      security: [{}, {}],
    },
  })
  .post('/apps/:appId/productstocks/:id/rental/back', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AppsModel.appCatalogStocksRentalBackParams,
    query: AppsModel.appCatalogStocksRentalBackQuery,
    response: { 200: 'ProductStock', 400: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Stocks'],
      summary: 'Consider part of the stock as back',
      description: 'Update the amount of stocks available through the return of rented stocks',
      operationId: 'app.catalog.stocks.rental_back',
      security: [{}],
    },
  })
  .post('/apps/:appId/productstocks/:id/rental/exit', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AppsModel.appCatalogStocksRentalExitParams,
    query: AppsModel.appCatalogStocksRentalExitQuery,
    response: { 200: 'ProductStock', 400: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Stocks'],
      summary: 'Consider part of the stock as rented',
      description: 'Updates the quantity of available stocks and provides for a stocks return date',
      operationId: 'app.catalog.stocks.rental_exit',
      security: [{}],
    },
  })
  .get('/apps/:appId/purchases', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AppsModel.appDocumentsPurchasesPurchasesListParams,
    query: AppsModel.appDocumentsPurchasesPurchasesListQuery,
    response: { 200: AppsModel.appDocumentsPurchasesPurchasesListResponse200, 404: t.Void() },
    detail: {
      tags: ['Purchases'],
      summary: 'List purchases',
      description: 'Get list of purchases',
      operationId: 'app.documents.purchases.purchases.list',
      security: [{}],
    },
  })
  .post('/apps/:appId/purchases', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AppsModel.appDocumentsPurchasesPurchasesCreateParams,
    query: AppsModel.appDocumentsPurchasesPurchasesCreateQuery,
    response: { 200: 'Purchase', 404: t.Void() },
    detail: {
      tags: ['Purchases'],
      summary: 'Create a purchase',
      description:
        'Create a new purchase with an Organization. Relationship store notes, metadata and accounting settings parameters',
      operationId: 'app.documents.purchases.purchases.create',
      security: [{}, {}],
    },
  })
  .post('/apps/:appId/purchases/batch', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AppsModel.appDocumentsPurchasesPurchasesBatchParams,
    query: AppsModel.appDocumentsPurchasesPurchasesBatchQuery,
    response: { 200: 'Purchase', 400: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Purchases'],
      summary: 'Create or update many purchases',
      description: 'Create or update many purchases',
      operationId: 'app.documents.purchases.purchases.batch',
      security: [{}],
    },
  })
  .delete('/apps/:appId/purchases/batch', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AppsModel.appDocumentsPurchasesPurchasesBatchDeleteParams,
    query: AppsModel.appDocumentsPurchasesPurchasesBatchDeleteQuery,
    response: { 200: 'ApiResponse', 400: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Purchases'],
      summary: 'Delete many purchases',
      description: 'Delete many purchases',
      operationId: 'app.documents.purchases.purchases.batch_delete',
      security: [{}],
    },
  })
  .get('/apps/:appId/purchases/download', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AppsModel.appDocumentsPurchasesPurchasesDownloadParams,
    query: AppsModel.appDocumentsPurchasesPurchasesDownloadQuery,
    response: { 200: t.Void(), 400: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Purchases'],
      summary: 'Download a list of purchases in pdf into a .zip file',
      operationId: 'app.documents.purchases.purchases.download',
      security: [{}],
    },
  })
  .get('/apps/:appId/purchases/statistics', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AppsModel.appDocumentsPurchasesPurchasesStatisticsParams,
    query: AppsModel.appDocumentsPurchasesPurchasesStatisticsQuery,
    response: {
      200: AppsModel.appDocumentsPurchasesPurchasesStatisticsResponse200,
      400: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['Purchases'],
      summary: 'Obtain statistics about purchases',
      operationId: 'app.documents.purchases.purchases.statistics',
      security: [{}],
    },
  })
  .get('/apps/:appId/purchases/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: AppsModel.appDocumentsPurchasesPurchasesGetParams,
    response: { 200: 'Purchase', 400: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Purchases'],
      summary: 'Get a purchase',
      description: 'Get an Purchase/Purchase object by Id',
      operationId: 'app.documents.purchases.purchases.get',
      security: [{}],
    },
  })
  .post('/apps/:appId/purchases/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AppsModel.appDocumentsPurchasesPurchasesUpdateParams,
    query: AppsModel.appDocumentsPurchasesPurchasesUpdateQuery,
    response: { 200: 'Purchase', 400: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Purchases'],
      summary: 'Update a purchase',
      description: 'Update a purchase by id',
      operationId: 'app.documents.purchases.purchases.update',
      security: [{}, {}],
    },
  })
  .delete('/apps/:appId/purchases/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: AppsModel.appDocumentsPurchasesPurchasesDeleteParams,
    response: { 200: 'ApiResponse', 400: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Purchases'],
      summary: 'Remove a purchase',
      description: 'Remove a purchase by id',
      operationId: 'app.documents.purchases.purchases.delete',
      security: [{}, {}],
    },
  })
  .post('/apps/:appId/purchases/:id/attach', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AppsModel.appDocumentsPurchasesPurchasesAttachParams,
    query: AppsModel.appDocumentsPurchasesPurchasesAttachQuery,
    response: { 200: t.Void(), 400: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Purchases'],
      summary: 'Attach a file at a purchase',
      operationId: 'app.documents.purchases.purchases.attach',
      security: [{}],
    },
  })
  .delete('/apps/:appId/purchases/:id/attach', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AppsModel.appDocumentsPurchasesPurchasesDetachParams,
    query: AppsModel.appDocumentsPurchasesPurchasesDetachQuery,
    response: { 200: t.Void(), 400: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Purchases'],
      summary: 'Detach a file at a purchase',
      operationId: 'app.documents.purchases.purchases.detach',
      security: [{}],
    },
  })
  .get('/apps/:appId/purchases/:id/original', ({ params }) => { throw new Error('Not implemented') }, {
    params: AppsModel.appDocumentsPurchasesPurchasesOriginalParams,
    response: { 200: t.Void(), 400: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Purchases'],
      summary: 'Download the purchase as pdf',
      operationId: 'app.documents.purchases.purchases.original',
      security: [{}],
    },
  })
  .get('/apps/:appId/purchases/:id/preview.jpg', ({ params }) => { throw new Error('Not implemented') }, {
    params: AppsModel.appDocumentsPurchasesPurchasesPreviewParams,
    response: { 200: t.Void(), 400: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Purchases'],
      summary: 'Download purchase as jpeg',
      operationId: 'app.documents.purchases.purchases.preview',
      security: [{}],
    },
  })
  .post('/apps/:appId/purchases/:id/tag', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AppsModel.appDocumentsPurchasesPurchasesTagParams,
    query: AppsModel.appDocumentsPurchasesPurchasesTagQuery,
    response: { 200: t.Void(), 400: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Purchases'],
      summary: 'Add a tag on a purchase',
      operationId: 'app.documents.purchases.purchases.tag',
      security: [{}],
    },
  })
  .delete('/apps/:appId/purchases/:id/tag', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AppsModel.appDocumentsPurchasesPurchasesUntagParams,
    query: AppsModel.appDocumentsPurchasesPurchasesUntagQuery,
    response: { 200: t.Void(), 400: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Purchases'],
      summary: 'Delete a tag on a purchase',
      operationId: 'app.documents.purchases.purchases.untag',
      security: [{}],
    },
  })
  .get('/apps/:appId/purchases/:id/thumbnail.jpg', ({ params }) => { throw new Error('Not implemented') }, {
    params: AppsModel.appDocumentsPurchasesPurchasesThumbnailParams,
    response: { 200: t.Void(), 400: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Purchases'],
      summary: 'Show purchase thumbnail as jpeg',
      operationId: 'app.documents.purchases.purchases.thumbnail',
      security: [{}],
    },
  })
  .post('/apps/:appId/purchases/:id/updatestatus', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AppsModel.appDocumentsPurchasesPurchasesUpdatestatusParams,
    query: AppsModel.appDocumentsPurchasesPurchasesUpdatestatusQuery,
    response: { 200: t.Void(), 400: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Purchases'],
      summary: 'Update the status of an invoice',
      operationId: 'app.documents.purchases.purchases.updatestatus',
      security: [{}],
    },
  })
  .get('/apps/:appId/quotes', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AppsModel.appDocumentsSalesQuotesListParams,
    query: AppsModel.appDocumentsSalesQuotesListQuery,
    response: { 200: AppsModel.appDocumentsSalesQuotesListResponse200, 404: t.Void() },
    detail: {
      tags: ['Quotes'],
      summary: 'List quotes',
      description: 'Get list of quotes',
      operationId: 'app.documents.sales.quotes.list',
      security: [{}],
    },
  })
  .post('/apps/:appId/quotes', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AppsModel.appDocumentsSalesQuotesCreateParams,
    query: AppsModel.appDocumentsSalesQuotesCreateQuery,
    response: { 200: 'Quote', 404: t.Void() },
    detail: {
      tags: ['Quotes'],
      summary: 'Create a quote',
      description:
        'Create a new quote with an Organization or a Person. Relationship store notes, metadata and accounting settings parameters',
      operationId: 'app.documents.sales.quotes.create',
      security: [{}, {}],
    },
  })
  .post('/apps/:appId/quotes/batch', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AppsModel.appDocumentsSalesQuotesBatchParams,
    query: AppsModel.appDocumentsSalesQuotesBatchQuery,
    response: { 200: 'Quote', 400: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Quotes'],
      summary: 'Create or update many quotes',
      description: 'Create or update many quotes',
      operationId: 'app.documents.sales.quotes.batch',
      security: [{}],
    },
  })
  .delete('/apps/:appId/quotes/batch', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AppsModel.appDocumentsSalesQuotesBatchDeleteParams,
    query: AppsModel.appDocumentsSalesQuotesBatchDeleteQuery,
    response: { 200: 'ApiResponse', 400: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Quotes'],
      summary: 'Delete many quotes',
      description: 'Delete many quotes',
      operationId: 'app.documents.sales.quotes.batch_delete',
      security: [{}],
    },
  })
  .get('/apps/:appId/quotes/download', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AppsModel.appDocumentsSalesQuotesDownloadParams,
    query: AppsModel.appDocumentsSalesQuotesDownloadQuery,
    response: { 200: t.Void(), 400: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Quotes'],
      summary: 'Download a list of quotes in pdf into a .zip file',
      operationId: 'app.documents.sales.quotes.download',
      security: [{}],
    },
  })
  .post('/apps/:appId/quotes/fresh', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AppsModel.appDocumentsSalesQuotesFreshParams,
    query: AppsModel.appDocumentsSalesQuotesFreshQuery,
    response: {
      200: AppsModel.appDocumentsSalesQuotesFreshResponse200,
      400: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['Quotes'],
      summary: 'Regenerate pdf and recalcul amounts of quote',
      operationId: 'app.documents.sales.quotes.fresh',
      security: [{}],
    },
  })
  .post('/apps/:appId/quotes/invoice', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AppsModel.appDocumentsSalesQuotesInvoicesParams,
    query: AppsModel.appDocumentsSalesQuotesInvoicesQuery,
    response: { 200: 'Invoice', 400: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Quotes'],
      summary: 'Create or update many quotes',
      description: 'Create or update many quotes',
      operationId: 'app.documents.sales.quotes.invoices',
      security: [{}, {}],
    },
  })
  .get('/apps/:appId/quotes/nextnumber', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AppsModel.appDocumentsSalesQuotesNextnumberParams,
    query: AppsModel.appDocumentsSalesQuotesNextnumberQuery,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['Quotes'],
      summary: 'Get the next quote number for preview',
      operationId: 'app.documents.sales.quotes.nextnumber',
      security: [{}],
    },
  })
  .get('/apps/:appId/quotes/statistics', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AppsModel.appDocumentsSalesQuotesStatisticsParams,
    query: AppsModel.appDocumentsSalesQuotesStatisticsQuery,
    response: {
      200: AppsModel.appDocumentsSalesQuotesStatisticsResponse200,
      400: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['Quotes'],
      summary: 'Obtain statistics about quotes',
      operationId: 'app.documents.sales.quotes.statistics',
      security: [{}],
    },
  })
  .get('/apps/:appId/quotes/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: AppsModel.appDocumentsSalesQuotesGetParams,
    response: { 200: 'Quote', 400: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Quotes'],
      summary: 'Get a quote',
      description: 'Get a Sales/Quote object by Id',
      operationId: 'app.documents.sales.quotes.get',
      security: [{}],
    },
  })
  .post('/apps/:appId/quotes/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AppsModel.appDocumentsSalesQuotesUpdateParams,
    query: AppsModel.appDocumentsSalesQuotesUpdateQuery,
    response: { 200: 'Quote', 400: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Quotes'],
      summary: 'Update a quote',
      description: 'Update a quote by id',
      operationId: 'app.documents.sales.quotes.update',
      security: [{}, {}],
    },
  })
  .delete('/apps/:appId/quotes/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: AppsModel.appDocumentsSalesQuotesDeleteParams,
    response: { 200: 'ApiResponse', 400: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Quotes'],
      summary: 'Remove a quote',
      description: 'Remove a quote by id : only for draft',
      operationId: 'app.documents.sales.quotes.delete',
      security: [{}, {}],
    },
  })
  .post('/apps/:appId/quotes/:id/attach', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AppsModel.appDocumentsSalesQuotesAttachParams,
    query: AppsModel.appDocumentsSalesQuotesAttachQuery,
    response: { 200: t.Void(), 400: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Quotes'],
      summary: 'Attach a file at a quote',
      operationId: 'app.documents.sales.quotes.attach',
      security: [{}],
    },
  })
  .delete('/apps/:appId/quotes/:id/attach', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AppsModel.appDocumentsSalesQuotesDetachParams,
    query: AppsModel.appDocumentsSalesQuotesDetachQuery,
    response: { 200: t.Void(), 400: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Quotes'],
      summary: 'Detach a file at a quote',
      operationId: 'app.documents.sales.quotes.detach',
      security: [{}],
    },
  })
  .post('/apps/:appId/quotes/:id/downpayment', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AppsModel.appDocumentsSalesQuotesDownpaymentParams,
    query: AppsModel.appDocumentsSalesQuotesDownpaymentQuery,
    response: { 200: 'Invoice', 400: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Quotes'],
      summary: 'Transform the quote in a downpayment invoice',
      operationId: 'app.documents.sales.quotes.downpayment',
      security: [{}, {}],
    },
  })
  .post('/apps/:appId/quotes/:id/duplicate', ({ params }) => { throw new Error('Not implemented') }, {
    params: AppsModel.appDocumentsSalesQuotesDuplicateParams,
    response: { 200: 'Quote', 400: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Quotes'],
      summary: 'Duplicate a quote',
      operationId: 'app.documents.sales.quotes.duplicate',
      security: [{}],
    },
  })
  .post('/apps/:appId/quotes/:id/finalize', ({ params }) => { throw new Error('Not implemented') }, {
    params: AppsModel.appDocumentsSalesQuotesFinalizeParams,
    response: { 200: t.Void(), 400: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Quotes'],
      summary: 'Finalize a quote',
      operationId: 'app.documents.sales.quotes.finalize',
      security: [{}, {}],
    },
  })
  .post('/apps/:appId/quotes/:id/invoice', ({ params }) => { throw new Error('Not implemented') }, {
    params: AppsModel.appDocumentsSalesQuotesInvoiceParams,
    response: { 200: 'Invoice', 400: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Quotes'],
      summary: 'Transform the quote in invoice',
      operationId: 'app.documents.sales.quotes.invoice',
      security: [{}, {}],
    },
  })
  .get('/apps/:appId/quotes/:id/pdf', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AppsModel.appDocumentsSalesQuotesPdfParams,
    query: AppsModel.appDocumentsSalesQuotesPdfQuery,
    response: { 200: t.Void(), 400: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Quotes'],
      summary: 'Download the quote as pdf',
      operationId: 'app.documents.sales.quotes.pdf',
      security: [{}],
    },
  })
  .get('/apps/:appId/quotes/:id/preview.jpg', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AppsModel.appDocumentsSalesQuotesPreviewParams,
    query: AppsModel.appDocumentsSalesQuotesPreviewQuery,
    response: { 200: t.Void(), 400: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Quotes'],
      summary: 'Download quote as jpeg',
      operationId: 'app.documents.sales.quotes.preview',
      security: [{}],
    },
  })
  .post('/apps/:appId/quotes/:id/situation_invoice', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AppsModel.appDocumentsSalesQuotesSituationInvoiceParams,
    query: AppsModel.appDocumentsSalesQuotesSituationInvoiceQuery,
    response: { 200: 'Invoice', 400: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Quotes'],
      summary: 'Transform the quote into a situation invoice',
      operationId: 'app.documents.sales.quotes.situation_invoice',
      security: [{}, {}],
    },
  })
  .post('/apps/:appId/quotes/:id/tag', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AppsModel.appDocumentsSalesQuotesTagParams,
    query: AppsModel.appDocumentsSalesQuotesTagQuery,
    response: { 200: t.Void(), 400: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Quotes'],
      summary: 'Add a tag on an quote',
      operationId: 'app.documents.sales.quotes.tag',
      security: [{}],
    },
  })
  .delete('/apps/:appId/quotes/:id/tag', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AppsModel.appDocumentsSalesQuotesUntagParams,
    query: AppsModel.appDocumentsSalesQuotesUntagQuery,
    response: { 200: t.Void(), 400: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Quotes'],
      summary: 'Delete a tag on a quote',
      operationId: 'app.documents.sales.quotes.untag',
      security: [{}],
    },
  })
  .post('/apps/:appId/quotes/:id/updatestatus', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AppsModel.appDocumentsSalesQuotesUpdatestatusParams,
    query: AppsModel.appDocumentsSalesQuotesUpdatestatusQuery,
    response: { 200: t.Void(), 400: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Quotes'],
      summary: 'Update the status of a quote',
      operationId: 'app.documents.sales.quotes.updatestatus',
      security: [{}],
    },
  })
  .get('/apps/:appId/quotes/:id/yousign/preview.jpg', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AppsModel.appDocumentsSalesQuotesYousignPreviewParams,
    query: AppsModel.appDocumentsSalesQuotesYousignPreviewQuery,
    response: { 200: t.Void(), 400: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Quotes'],
      summary: 'Download quote as jpeg',
      operationId: 'app.documents.sales.quotes.yousign_preview',
    },
  })
  .post('/apps/:appId/reconcile', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AppsModel.appPaymentsReconciliationReconcileParams,
    query: AppsModel.appPaymentsReconciliationReconcileQuery,
    response: { 200: 'Payment', 404: t.Void() },
    detail: {
      tags: ['Payments'],
      summary: 'Reconcile a transaction or a document',
      description: 'Create a new payments and categorizations by one-to-many',
      operationId: 'app.payments.reconciliation.reconcile',
      security: [{}, {}],
    },
  })
  .delete('/apps/:appId/reconcile', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AppsModel.appPaymentsReconciliationUnreconcileParams,
    query: AppsModel.appPaymentsReconciliationUnreconcileQuery,
    response: { 200: 'ApiResponse', 400: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Payments'],
      summary: 'Remove payments by an object',
      description: 'Remove all payments of a parent object',
      operationId: 'app.payments.reconciliation.unreconcile',
      security: [{}, {}],
    },
  })
  .post('/apps/:appId/reconcile/batch', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AppsModel.appPaymentsReconciliationBatchParams,
    query: AppsModel.appPaymentsReconciliationBatchQuery,
    response: { 200: 'Quote', 400: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Payments'],
      summary: 'Reconcile several transactions',
      description: 'Create new payments and categorizations by one-to-many',
      operationId: 'app.payments.reconciliation.batch',
      security: [{ api_key: [] }],
    },
  })
  .get('/apps/:appId/recurringinvoices', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AppsModel.appDocumentsSalesRecurringinvoicesListParams,
    query: AppsModel.appDocumentsSalesRecurringinvoicesListQuery,
    response: { 200: AppsModel.appDocumentsSalesRecurringinvoicesListResponse200, 404: t.Void() },
    detail: {
      tags: ['hidden'],
      summary: 'List RecurringInvoice',
      operationId: 'app.documents.sales.recurringinvoices.list',
      security: [{}],
    },
  })
  .post('/apps/:appId/recurringinvoices', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AppsModel.appDocumentsSalesRecurringinvoicesCreateParams,
    query: AppsModel.appDocumentsSalesRecurringinvoicesCreateQuery,
    response: { 200: 'RecurringInvoice', 404: t.Void() },
    detail: {
      tags: ['hidden'],
      summary: 'Create a RecurringInvoice',
      operationId: 'app.documents.sales.recurringinvoices.create',
      security: [{}, {}],
    },
  })
  .post('/apps/:appId/recurringinvoices/batch', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AppsModel.appDocumentsSalesRecurringinvoicesBatchParams,
    query: AppsModel.appDocumentsSalesRecurringinvoicesBatchQuery,
    response: { 200: 'RecurringInvoice', 400: t.Void(), 404: t.Void() },
    detail: {
      tags: ['hidden'],
      summary: 'Create or update many RecurringInvoice',
      description: 'Create or update many RecurringInvoice',
      operationId: 'app.documents.sales.recurringinvoices.batch',
      security: [{}],
    },
  })
  .delete('/apps/:appId/recurringinvoices/batch', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AppsModel.appDocumentsSalesRecurringinvoicesBatchDeleteParams,
    query: AppsModel.appDocumentsSalesRecurringinvoicesBatchDeleteQuery,
    response: { 200: 'ApiResponse', 400: t.Void(), 404: t.Void() },
    detail: {
      tags: ['hidden'],
      summary: 'Delete many RecurringInvoice',
      description: 'Delete many RecurringInvoice',
      operationId: 'app.documents.sales.recurringinvoices.batch_delete',
      security: [{}],
    },
  })
  .get('/apps/:appId/recurringinvoices/periods', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AppsModel.appDocumentsSalesRecurringinvoicesGetPeriodsParams,
    query: AppsModel.appDocumentsSalesRecurringinvoicesGetPeriodsQuery,
    response: {
      200: AppsModel.appDocumentsSalesRecurringinvoicesGetPeriodsResponse200,
      404: t.Void(),
    },
    detail: {
      tags: ['hidden'],
      summary: 'Get json of periods_formats for a date.',
      description:
        'Get json of periods_formats for a date. If request parameter date is null, returns periods_formats for today.',
      operationId: 'app.documents.sales.recurringinvoices.getPeriods',
      security: [{}],
    },
  })
  .get('/apps/:appId/recurringinvoices/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: AppsModel.appDocumentsSalesRecurringinvoicesGetParams,
    response: { 200: 'RecurringInvoice', 400: t.Void(), 404: t.Void() },
    detail: {
      tags: ['hidden'],
      summary: 'Get a RecurringInvoice',
      operationId: 'app.documents.sales.recurringinvoices.get',
      security: [{}],
    },
  })
  .post('/apps/:appId/recurringinvoices/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AppsModel.appDocumentsSalesRecurringinvoicesUpdateParams,
    query: AppsModel.appDocumentsSalesRecurringinvoicesUpdateQuery,
    response: { 200: 'RecurringInvoice', 400: t.Void(), 404: t.Void() },
    detail: {
      tags: ['hidden'],
      summary: 'Update a RecurringInvoice',
      operationId: 'app.documents.sales.recurringinvoices.update',
      security: [{}, {}],
    },
  })
  .delete('/apps/:appId/recurringinvoices/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: AppsModel.appDocumentsSalesRecurringinvoicesDeleteParams,
    response: { 200: t.Void(), 400: t.Void(), 404: t.Void() },
    detail: {
      tags: ['hidden'],
      summary: 'Remove a RecurringInvoice',
      operationId: 'app.documents.sales.recurringinvoices.delete',
      security: [{}, {}],
    },
  })
  .get('/apps/:appId/recurringinvoices/:id/plan', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AppsModel.appDocumentsSalesRecurringinvoicesPlanParams,
    query: AppsModel.appDocumentsSalesRecurringinvoicesPlanQuery,
    response: { 200: AppsModel.appDocumentsSalesRecurringinvoicesPlanResponse200, 404: t.Void() },
    detail: {
      tags: ['hidden'],
      summary: 'Preview next invoices generations',
      operationId: 'app.documents.sales.recurringinvoices.plan',
      security: [{}],
    },
  })
  .get('/apps/:appId/relationships', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AppsModel.appContactsRelationshipsListParams,
    query: AppsModel.appContactsRelationshipsListQuery,
    response: {
      200: AppsModel.appContactsRelationshipsListResponse200,
      400: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['Relationships'],
      summary: 'List relationships',
      description: 'List all relationships',
      operationId: 'app.contacts.relationships.list',
      security: [{}],
    },
  })
  .get('/apps/:appId/relationships/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: AppsModel.appContactsRelationshipsGetParams,
    response: { 200: 'Relationship', 400: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Relationships'],
      summary: 'Get a relationship',
      description: 'Get a relationship by id',
      operationId: 'app.contacts.relationships.get',
      security: [{}],
    },
  })
  .post('/apps/:appId/relationships/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AppsModel.appContactsRelationshipsUpdateParams,
    query: AppsModel.appContactsRelationshipsUpdateQuery,
    response: { 200: 'Relationship', 400: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Relationships'],
      summary: 'Update a relationship',
      description: 'Update a relationship by id',
      operationId: 'app.contacts.relationships.update',
      security: [{}],
    },
  })
  .post('/apps/:appId/relationships/:id/attach', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AppsModel.appContactsRelationshipsAttachParams,
    query: AppsModel.appContactsRelationshipsAttachQuery,
    response: { 200: t.Void(), 400: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Relationships'],
      summary: 'Attach a file',
      operationId: 'app.contacts.relationships.attach',
      security: [{}],
    },
  })
  .delete('/apps/:appId/relationships/:id/attach', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AppsModel.appContactsRelationshipsDetachParams,
    query: AppsModel.appContactsRelationshipsDetachQuery,
    response: { 200: t.Void(), 400: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Relationships'],
      summary: 'Detach a file',
      operationId: 'app.contacts.relationships.detach',
      security: [{}],
    },
  })
  .post('/apps/:appId/reset', ({ params }) => { throw new Error('Not implemented') }, {
    params: AppsModel.appResetParams,
    response: { 200: t.Void(), 404: t.Void(), 405: t.Void() },
    detail: {
      tags: ['hidden'],
      summary: 'Reset all data',
      description: 'Reset everything',
      operationId: 'app.reset',
      security: [{}, {}, { always_allowed: [] }],
    },
  })
  .get('/apps/:appId/rules', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AppsModel.appRulesListParams,
    query: AppsModel.appRulesListQuery,
    response: { 200: AppsModel.appRulesListResponse200, 404: t.Void() },
    detail: {
      tags: ['hidden'],
      summary: 'List rules',
      operationId: 'app.rules.list',
      security: [{}],
    },
  })
  .post('/apps/:appId/rules', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AppsModel.appRulesCreateParams,
    query: AppsModel.appRulesCreateQuery,
    response: { 200: 'Rule', 404: t.Void() },
    detail: {
      tags: ['hidden'],
      summary: 'Create a rule',
      operationId: 'app.rules.create',
      security: [{}],
    },
  })
  .post('/apps/:appId/rules/execute_on', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AppsModel.appRulesExecuteOnParams,
    query: AppsModel.appRulesExecuteOnQuery,
    response: { 200: 'Rule', 404: t.Void() },
    detail: {
      tags: ['hidden'],
      summary: 'Execute all rules',
      operationId: 'app.rules.execute_on',
      security: [{}],
    },
  })
  .get('/apps/:appId/rules/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: AppsModel.appRulesGetParams,
    response: { 200: 'Rule', 400: t.Void(), 404: t.Void() },
    detail: {
      tags: ['hidden'],
      summary: 'Get a rule',
      operationId: 'app.rules.get',
      security: [{}],
    },
  })
  .post('/apps/:appId/rules/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AppsModel.appRulesUpdateParams,
    query: AppsModel.appRulesUpdateQuery,
    response: { 200: 'Rule', 400: t.Void(), 404: t.Void() },
    detail: {
      tags: ['hidden'],
      summary: 'Update a rule',
      operationId: 'app.rules.update',
      security: [{}],
    },
  })
  .delete('/apps/:appId/rules/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: AppsModel.appRulesDeleteParams,
    response: { 200: t.Void(), 400: t.Void(), 404: t.Void() },
    detail: {
      tags: ['hidden'],
      summary: 'Remove a rule',
      operationId: 'app.rules.delete',
      security: [{}],
    },
  })
  .get('/apps/:appId/salesdocumentmodels', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AppsModel.appDocumentsSalesModelsListParams,
    query: AppsModel.appDocumentsSalesModelsListQuery,
    response: { 200: AppsModel.appDocumentsSalesModelsListResponse200, 404: t.Void() },
    detail: {
      tags: ['hidden'],
      summary: 'List sales documents models',
      operationId: 'app.documents.sales.models.list',
      security: [{}],
    },
  })
  .post('/apps/:appId/salesdocumentmodels', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AppsModel.appDocumentsSalesModelsCreateParams,
    query: AppsModel.appDocumentsSalesModelsCreateQuery,
    response: { 200: 'SalesDocumentModel', 404: t.Void() },
    detail: {
      tags: ['hidden'],
      summary: 'Create a sales document model',
      operationId: 'app.documents.sales.models.create',
      security: [{}, {}],
    },
  })
  .get('/apps/:appId/salesdocumentmodels/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: AppsModel.appDocumentsSalesModelsGetParams,
    response: { 200: 'SalesDocumentModel', 400: t.Void(), 404: t.Void() },
    detail: {
      tags: ['hidden'],
      summary: 'Get a sales document model',
      operationId: 'app.documents.sales.models.get',
      security: [{}],
    },
  })
  .post('/apps/:appId/salesdocumentmodels/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AppsModel.appDocumentsSalesModelsUpdateParams,
    query: AppsModel.appDocumentsSalesModelsUpdateQuery,
    response: { 200: 'SalesDocumentModel', 400: t.Void(), 404: t.Void() },
    detail: {
      tags: ['hidden'],
      summary: 'Update a sales document model',
      operationId: 'app.documents.sales.models.update',
      security: [{}, {}],
    },
  })
  .delete('/apps/:appId/salesdocumentmodels/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: AppsModel.appDocumentsSalesModelsDeleteParams,
    response: { 200: t.Void(), 400: t.Void(), 404: t.Void() },
    detail: {
      tags: ['hidden'],
      summary: 'Remove a sales document model',
      operationId: 'app.documents.sales.models.delete',
      security: [{}, {}],
    },
  })
  .get('/apps/:appId/sepamandates', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AppsModel.appPaymentsSepamandatesListParams,
    query: AppsModel.appPaymentsSepamandatesListQuery,
    response: { 200: AppsModel.appPaymentsSepamandatesListResponse200, 404: t.Void() },
    detail: {
      tags: ['Payments'],
      summary: 'List SEPAMandate',
      operationId: 'app.payments.sepamandates.list',
      security: [{}],
    },
  })
  .post('/apps/:appId/sepamandates', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AppsModel.appPaymentsSepamandatesCreateParams,
    query: AppsModel.appPaymentsSepamandatesCreateQuery,
    response: { 200: 'SEPAMandate', 404: t.Void() },
    detail: {
      tags: ['Payments'],
      summary: 'Create a SEPAMandate',
      operationId: 'app.payments.sepamandates.create',
      security: [{}, {}],
    },
  })
  .get('/apps/:appId/sepamandates/credittransfer', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AppsModel.appPaymentsSepacredittransferPreviewParams,
    query: AppsModel.appPaymentsSepacredittransferPreviewQuery,
    response: {
      200: AppsModel.appPaymentsSepacredittransferPreviewResponse200,
      400: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['Payments'],
      summary: 'Preview sepa credit transfer file',
      operationId: 'app.payments.sepacredittransfer.preview',
      security: [{}],
    },
  })
  .post('/apps/:appId/sepamandates/credittransfer', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AppsModel.appPaymentsSepacredittransferDownloadParams,
    query: AppsModel.appPaymentsSepacredittransferDownloadQuery,
    response: { 200: t.Void(), 400: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Payments'],
      summary: 'Preview sepa credit transfer file',
      operationId: 'app.payments.sepacredittransfer.download',
      security: [{}, {}],
    },
  })
  .get('/apps/:appId/sepamandates/directdebit', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AppsModel.appPaymentsSepadirectdebitPreviewParams,
    query: AppsModel.appPaymentsSepadirectdebitPreviewQuery,
    response: {
      200: AppsModel.appPaymentsSepadirectdebitPreviewResponse200,
      400: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['Payments'],
      summary: 'Preview sepa direct debit file',
      operationId: 'app.payments.sepadirectdebit.preview',
      security: [{}],
    },
  })
  .post('/apps/:appId/sepamandates/directdebit', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AppsModel.appPaymentsSepadirectdebitDownloadParams,
    query: AppsModel.appPaymentsSepadirectdebitDownloadQuery,
    response: { 200: t.Void(), 400: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Payments'],
      summary: 'Download sepa direct debit file',
      operationId: 'app.payments.sepadirectdebit.download',
      security: [{}, {}],
    },
  })
  .get('/apps/:appId/sepamandates/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: AppsModel.appPaymentsSepamandatesGetParams,
    response: { 200: 'SEPAMandate', 400: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Payments'],
      summary: 'Get a SEPAMandate',
      operationId: 'app.payments.sepamandates.get',
      security: [{}],
    },
  })
  .post('/apps/:appId/sepamandates/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AppsModel.appPaymentsSepamandatesUpdateParams,
    query: AppsModel.appPaymentsSepamandatesUpdateQuery,
    response: { 200: 'SEPAMandate', 400: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Payments'],
      summary: 'Update a SEPAMandate',
      operationId: 'app.payments.sepamandates.update',
      security: [{}, {}],
    },
  })
  .delete('/apps/:appId/sepamandates/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: AppsModel.appPaymentsSepamandatesDeleteParams,
    response: { 200: t.Void(), 400: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Payments'],
      summary: 'Remove a SEPAMandate',
      operationId: 'app.payments.sepamandates.delete',
      security: [{}, {}],
    },
  })
  .get('/apps/:appId/services/stripe/webhook', ({ params }) => { throw new Error('Not implemented') }, {
    params: AppsModel.appServicesStripeWebhookPingParams,
    response: { 200: t.Void(), 400: t.Void(), 404: t.Void() },
    detail: {
      tags: ['hidden'],
      summary: 'Ping Stripe webhook endpoint',
      operationId: 'app.services.stripe.webhook.ping',
    },
  })
  .post('/apps/:appId/services/stripe/webhook', ({ params }) => { throw new Error('Not implemented') }, {
    params: AppsModel.appServicesStripeWebhookHandleParams,
    response: { 200: t.Void(), 400: t.Void(), 404: t.Void() },
    detail: {
      tags: ['hidden'],
      summary: 'Webhook for Stripe',
      operationId: 'app.services.stripe.webhook.handle',
    },
  })
  .post('/apps/:appId/services/yousign/webhook', ({ params }) => { throw new Error('Not implemented') }, {
    params: AppsModel.appServicesYousignWebhookHandleParams,
    response: { 200: t.Void(), 400: t.Void(), 404: t.Void() },
    detail: {
      tags: ['hidden'],
      summary: 'Webhook for Yousign',
      operationId: 'app.services.yousign.webhook.handle',
    },
  })
  .get('/apps/:appId/settings', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AppsModel.appSettingsGetParams,
    query: AppsModel.appSettingsGetQuery,
    response: { 200: AppsModel.appSettingsGetResponse200, 404: t.Void() },
    detail: {
      tags: ['Applications'],
      summary: 'Get app config',
      description: 'Get a configuration variable by key',
      operationId: 'app.settings.get',
      security: [{}],
    },
  })
  .post('/apps/:appId/settings', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AppsModel.appSettingsUpdateParams,
    query: AppsModel.appSettingsUpdateQuery,
    response: { 200: 'ApiResponse', 404: t.Void() },
    detail: {
      tags: ['Applications'],
      summary: 'Update app config',
      description: 'General settings of an app. Can be modified in app',
      operationId: 'app.settings.update',
      security: [{}, {}],
    },
  })
  .post('/apps/:appId/signature', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AppsModel.appDocumentsSalesSignatureCreateParams,
    query: AppsModel.appDocumentsSalesSignatureCreateQuery,
    response: { 200: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Signature'],
      summary: 'Create a signature',
      description: 'Create a new signature',
      operationId: 'app.documents.sales.signature.create',
      security: [{}],
    },
  })
  .get('/apps/:appId/statistics/charts/:type', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AppsModel.appStatisticsChartsGetParams,
    query: AppsModel.appStatisticsChartsGetQuery,
    response: { 200: AppsModel.appStatisticsChartsGetResponse200, 400: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Statistics'],
      summary: 'Obtain statistics about sales',
      operationId: 'app.statistics.charts.get',
      security: [{}],
    },
  })
  .get('/apps/:appId/statistics/timetable/purchases', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AppsModel.appStatisticsTimetablePurchasesParams,
    query: AppsModel.appStatisticsTimetablePurchasesQuery,
    response: {
      200: AppsModel.appStatisticsTimetablePurchasesResponse200,
      400: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['Statistics'],
      summary: 'Obtain statistics about timetable purchases',
      operationId: 'app.statistics.timetable.purchases',
      security: [{}],
    },
  })
  .get('/apps/:appId/statistics/timetable/sales', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AppsModel.appStatisticsTimetableSalesParams,
    query: AppsModel.appStatisticsTimetableSalesQuery,
    response: {
      200: AppsModel.appStatisticsTimetableSalesResponse200,
      400: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['Statistics'],
      summary: 'Obtain statistics about sales',
      operationId: 'app.statistics.timetable.sales',
      security: [{}],
    },
  })
  .get('/apps/:appId/statistics/vat', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AppsModel.appStatisticsVatGetParams,
    query: AppsModel.appStatisticsVatGetQuery,
    response: { 200: AppsModel.appStatisticsVatGetResponse200, 400: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Statistics'],
      summary: 'Obtain statistics about vat',
      operationId: 'app.statistics.vat.get',
      security: [{}],
    },
  })
  .post('/apps/:appId/subscription/anchordate', ({ params }) => { throw new Error('Not implemented') }, {
    params: AppsModel.appSubscriptionAnchordateParams,
    response: { 200: t.Void(), 404: t.Void() },
    detail: {
      tags: ['hidden'],
      summary: 'Update anchor date',
      operationId: 'app.subscription.anchordate',
      security: [{}, { always_allowed: [] }],
    },
  })
  .get('/apps/:appId/subscription/checkout_add_source', ({ params }) => { throw new Error('Not implemented') }, {
    params: AppsModel.appSubscriptionCheckoutAddSourceParams,
    response: { 200: t.Void(), 404: t.Void() },
    detail: {
      tags: ['hidden'],
      summary: 'Get payment link to Stripe Checkout',
      operationId: 'app.subscription.checkout_add_source',
      security: [{}, { always_allowed: [] }],
    },
  })
  .post('/apps/:appId/subscription/coupon', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AppsModel.appSubscriptionCouponParams,
    query: AppsModel.appSubscriptionCouponQuery,
    response: { 200: t.Void(), 404: t.Void() },
    detail: {
      tags: ['hidden'],
      summary: 'Add coupon',
      operationId: 'app.subscription.coupon',
      security: [{}, { always_allowed: [] }],
    },
  })
  .post('/apps/:appId/subscription/extend_trial', ({ params }) => { throw new Error('Not implemented') }, {
    params: AppsModel.appSubscriptionExtendTrialParams,
    response: { 200: t.Void(), 404: t.Void() },
    detail: {
      tags: ['hidden'],
      summary: 'Extend trial period',
      operationId: 'app.subscription.extend_trial',
      security: [{}, { always_allowed: [] }],
    },
  })
  .post('/apps/:appId/subscription/extra/:stripe_plan', ({ params }) => { throw new Error('Not implemented') }, {
    params: AppsModel.appSubscriptionExtraEnableParams,
    response: { 200: t.Void(), 404: t.Void() },
    detail: {
      tags: ['hidden'],
      summary: 'Enable plan',
      operationId: 'app.subscription.extra_enable',
      security: [{}, {}, { always_allowed: [] }],
    },
  })
  .post('/apps/:appId/subscription/pay_all', ({ params }) => { throw new Error('Not implemented') }, {
    params: AppsModel.appSubscriptionPayAllParams,
    response: { 200: t.Void(), 404: t.Void() },
    detail: {
      tags: ['hidden'],
      summary: 'Pay all due invoices',
      operationId: 'app.subscription.pay_all',
      security: [{}, {}, { always_allowed: [] }],
    },
  })
  .get('/apps/:appId/subscription/plan', ({ params }) => { throw new Error('Not implemented') }, {
    params: AppsModel.appSubscriptionGetParams,
    response: { 200: AppsModel.appSubscriptionGetResponse200, 404: t.Void() },
    detail: {
      tags: ['hidden'],
      summary: 'Get current plan',
      operationId: 'app.subscription.get',
      security: [{}, { always_allowed: [] }],
    },
  })
  .delete('/apps/:appId/subscription/plan', ({ params }) => { throw new Error('Not implemented') }, {
    params: AppsModel.appSubscriptionEndParams,
    response: { 200: t.Void(), 404: t.Void() },
    detail: {
      tags: ['hidden'],
      summary: 'End current plan',
      operationId: 'app.subscription.end',
      security: [{}, { always_allowed: [] }, {}],
    },
  })
  .get('/apps/:appId/subscription/plans', ({ params }) => { throw new Error('Not implemented') }, {
    params: AppsModel.appSubscriptionListParams,
    response: { 200: AppsModel.appSubscriptionListResponse200, 404: t.Void() },
    detail: {
      tags: ['hidden'],
      summary: 'Get plans',
      operationId: 'app.subscription.list',
      security: [{}, { always_allowed: [] }],
    },
  })
  .get('/apps/:appId/subscription/plans/:stripe_plan', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AppsModel.appSubscriptionUpcomingParams,
    query: AppsModel.appSubscriptionUpcomingQuery,
    response: { 200: t.Void(), 404: t.Void() },
    detail: {
      tags: ['hidden'],
      summary: 'Simulate a plan',
      operationId: 'app.subscription.upcoming',
      security: [{}, { always_allowed: [] }],
    },
  })
  .post('/apps/:appId/subscription/plans/:stripe_plan', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AppsModel.appSubscriptionPayParams,
    query: AppsModel.appSubscriptionPayQuery,
    response: { 200: t.Void(), 404: t.Void() },
    detail: {
      tags: ['hidden'],
      summary: 'Change plan',
      operationId: 'app.subscription.pay',
      security: [{}, {}, { always_allowed: [] }],
    },
  })
  .get('/apps/:appId/subscription/plans/:stripe_plan/checkout', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AppsModel.appSubscriptionCheckoutParams,
    query: AppsModel.appSubscriptionCheckoutQuery,
    response: { 200: t.Void(), 404: t.Void() },
    detail: {
      tags: ['hidden'],
      summary: 'Get payment link to Stripe Checkout',
      operationId: 'app.subscription.checkout',
      security: [{}, { always_allowed: [] }],
    },
  })
  .post('/apps/:appId/subscription/source', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AppsModel.appSubscriptionAddSourceParams,
    query: AppsModel.appSubscriptionAddSourceQuery,
    response: { 200: t.Void(), 404: t.Void() },
    detail: {
      tags: ['hidden'],
      summary: 'Add creditcard or sepadebit',
      operationId: 'app.subscription.add_source',
      security: [{}, {}, { always_allowed: [] }],
    },
  })
  .delete('/apps/:appId/subscription/source', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AppsModel.appSubscriptionRemoveSourceParams,
    query: AppsModel.appSubscriptionRemoveSourceQuery,
    response: { 200: t.Void(), 404: t.Void() },
    detail: {
      tags: ['hidden'],
      summary: 'Remove creditcard or sepadebit',
      operationId: 'app.subscription.remove_source',
      security: [{}, { always_allowed: [] }],
    },
  })
  .post('/apps/:appId/subscription/source/default', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AppsModel.appSubscriptionSetDefaultParams,
    query: AppsModel.appSubscriptionSetDefaultQuery,
    response: { 200: t.Void(), 404: t.Void() },
    detail: {
      tags: ['hidden'],
      summary: 'Change default source',
      operationId: 'app.subscription.set_default',
      security: [{}, {}, { always_allowed: [] }],
    },
  })
  .get('/apps/:appId/tags', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AppsModel.appStatisticsTagsGetParams,
    query: AppsModel.appStatisticsTagsGetQuery,
    response: { 200: AppsModel.appStatisticsTagsGetResponse200, 400: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Statistics'],
      summary: 'Get all existants tags',
      operationId: 'app.statistics.tags.get',
      security: [{}],
    },
  })
  .get('/apps/:appId/templates', ({ params }) => { throw new Error('Not implemented') }, {
    params: AppsModel.appSettingsTemplatesListParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['hidden'],
      summary: 'Get templates',
      description: 'Get all templates',
      operationId: 'app.settings.templates.list',
      security: [{}],
    },
  })
  .post('/apps/:appId/templates', ({ params }) => { throw new Error('Not implemented') }, {
    params: AppsModel.appSettingsTemplatesCreateParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['hidden'],
      summary: 'Create a template',
      description: 'Create a template',
      operationId: 'app.settings.templates.create',
      security: [{}, {}],
    },
  })
  .post('/apps/:appId/templates/batch', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AppsModel.appSettingsTemplatesBatchParams,
    query: AppsModel.appSettingsTemplatesBatchQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['hidden'],
      summary: 'Create multiple templates',
      description: 'Create multiple templates',
      operationId: 'app.settings.templates.batch',
      security: [{}, {}],
    },
  })
  .get('/apps/:appId/templates/default', ({ params }) => { throw new Error('Not implemented') }, {
    params: AppsModel.appSettingsTemplatesDefaultTemplateParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['hidden'],
      summary: 'Get default template',
      description: 'Get the default template',
      operationId: 'app.settings.templates.default_template',
      security: [{}],
    },
  })
  .get('/apps/:appId/templates/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: AppsModel.appSettingsTemplatesGetParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['hidden'],
      summary: 'Get a template',
      description: 'Get a template',
      operationId: 'app.settings.templates.get',
      security: [{}],
    },
  })
  .post('/apps/:appId/templates/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: AppsModel.appSettingsTemplatesUpdateParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['hidden'],
      summary: 'Update a template',
      description: 'Update a template',
      operationId: 'app.settings.templates.update',
      security: [{}, {}],
    },
  })
  .get('/apps/:appId/transactions', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AppsModel.appCashflowTransactionsListParams,
    query: AppsModel.appCashflowTransactionsListQuery,
    response: { 200: AppsModel.appCashflowTransactionsListResponse200, 404: t.Void() },
    detail: {
      tags: ['Transactions'],
      summary: 'List Transaction',
      operationId: 'app.cashflow.transactions.list',
      security: [{}],
    },
  })
  .post('/apps/:appId/transactions', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AppsModel.appCashflowTransactionsCreateParams,
    query: AppsModel.appCashflowTransactionsCreateQuery,
    response: { 200: 'Transaction', 404: t.Void() },
    detail: {
      tags: ['Transactions'],
      summary: 'Create a Transaction',
      operationId: 'app.cashflow.transactions.create',
      security: [{}],
    },
  })
  .post('/apps/:appId/transactions/batch', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AppsModel.appCashflowTransactionsBatchParams,
    query: AppsModel.appCashflowTransactionsBatchQuery,
    response: { 200: 'Transaction', 400: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Transactions'],
      summary: 'Create multiple transactions',
      operationId: 'app.cashflow.transactions.batch',
      security: [{}],
    },
  })
  .get('/apps/:appId/transactions/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: AppsModel.appCashflowTransactionsGetParams,
    response: { 200: 'Transaction', 400: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Transactions'],
      summary: 'Get a Transaction',
      operationId: 'app.cashflow.transactions.get',
      security: [{}],
    },
  })
  .post('/apps/:appId/transactions/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AppsModel.appCashflowTransactionsUpdateParams,
    query: AppsModel.appCashflowTransactionsUpdateQuery,
    response: { 200: 'Transaction', 400: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Transactions'],
      summary: 'Update a Transaction',
      operationId: 'app.cashflow.transactions.update',
      security: [{}],
    },
  })
  .delete('/apps/:appId/transactions/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: AppsModel.appCashflowTransactionsDeleteParams,
    response: { 200: t.Void(), 400: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Transactions'],
      summary: 'Remove a Transaction',
      operationId: 'app.cashflow.transactions.delete',
      security: [{}],
    },
  })
  .post('/apps/:appId/transactions/:id/attach', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AppsModel.appCashflowTransactionsAttachParams,
    query: AppsModel.appCashflowTransactionsAttachQuery,
    response: { 200: t.Void(), 400: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Transactions'],
      summary: 'Attach a file',
      operationId: 'app.cashflow.transactions.attach',
      security: [{}],
    },
  })
  .delete('/apps/:appId/transactions/:id/attach', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AppsModel.appCashflowTransactionsDetachParams,
    query: AppsModel.appCashflowTransactionsDetachQuery,
    response: { 200: t.Void(), 400: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Transactions'],
      summary: 'Detach a file',
      operationId: 'app.cashflow.transactions.detach',
      security: [{}],
    },
  })
  .post('/apps/:appId/urssaf/auth', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AppsModel.appPaymentsUrssaftiersAuthParams,
    query: AppsModel.appPaymentsUrssaftiersAuthQuery,
    response: { 200: t.Void(), 400: t.Void(), 401: t.Void(), 404: t.Void(), 422: t.Void() },
    detail: {
      tags: ['Payments'],
      summary: 'Login URSSAF',
      operationId: 'app.payments.urssaftiers.auth',
      security: [{}, {}],
    },
  })
  .get('/apps/:appId/urssaf/payment', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AppsModel.appPaymentsUrssaftiersGetStatusParams,
    query: AppsModel.appPaymentsUrssaftiersGetStatusQuery,
    response: {
      200: AppsModel.appPaymentsUrssaftiersGetStatusResponse200,
      400: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['Payments'],
      summary: 'Get status of a payment',
      operationId: 'app.payments.urssaftiers.get_status',
      security: [{}],
    },
  })
  .post('/apps/:appId/urssaf/payment', ({ params }) => { throw new Error('Not implemented') }, {
    params: AppsModel.appPaymentsUrssaftiersSendPaymentsParams,
    response: { 200: t.Void(), 400: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Payments'],
      summary: 'Send URSSAF request payment',
      operationId: 'app.payments.urssaftiers.send_payments',
      security: [{}, {}],
    },
  })
  .get('/apps/:appId/urssaf/preview', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AppsModel.appPaymentsUrssaftiersPreviewParams,
    query: AppsModel.appPaymentsUrssaftiersPreviewQuery,
    response: {
      200: AppsModel.appPaymentsUrssaftiersPreviewResponse200,
      400: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['Payments'],
      summary: 'Preview URSSAF request payment',
      operationId: 'app.payments.urssaftiers.preview',
      security: [{}],
    },
  })
  .post('/apps/:appId/urssaf/register_customer', ({ params }) => { throw new Error('Not implemented') }, {
    params: AppsModel.appPaymentsUrssaftiersRegisterCustomerParams,
    response: { 200: t.Void(), 400: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Payments'],
      summary: 'Register a person to URSSAF and create him a mandate',
      operationId: 'app.payments.urssaftiers.register_customer',
      security: [{}, {}],
    },
  })
