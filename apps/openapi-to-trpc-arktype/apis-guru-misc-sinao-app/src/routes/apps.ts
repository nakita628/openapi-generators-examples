import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AccessInvitationSchema,
  AccountCategorySchema,
  AccountSchema,
  ApiResponseSchema,
  AppSchema,
  AttachmentSchema,
  BankDetailsSchema,
  CashflowSourceSchema,
  ContactOrganizationSchema,
  ContactPersonSchema,
  EstablishmentIdentitySchema,
  ExportEntitySchema,
  InvoiceSchema,
  PaymentSchema,
  PolicyProfileSchema,
  ProductCategorySchema,
  ProductSchema,
  ProductStockSchema,
  PurchaseSchema,
  QuoteSchema,
  ReconciliationSchema,
  RecurringInvoiceSchema,
  RelationshipSchema,
  RuleSchema,
  SEPAMandateSchema,
  SalesDocumentModelSchema,
  SalesLineSchema,
  SinaoOrganizationSchema,
  TransactionSchema,
  UserSchema,
} from '../components'

const t = initTRPC.create()

export const appsRouter = t.router({
  getApps: t.procedure
    .input(
      type({
        'limit?': 'number.integer >= 1 & number.integer <= 10000',
        'search?': 'string',
        'filters?': type(
          type({
            'comparator?': "'=' | '<' | '>' | '<=' | '>=' | '!=' | 'LIKE' | 'IN' | 'REGEX'",
            'name?': 'string',
            'value?': 'string',
          }),
        ).array(),
        'order?': type(type({ 'direction?': "'asc' | 'desc'", 'name?': 'string' })).array(),
      }),
    )
    .output(type(AppSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApps: t.procedure
    .input(type({ organization_name: type('string').and(/\/^.*[a-z]+.*$\/i/) }))
    .output(AppSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAccessInviteAccessToken: t.procedure
    .input(type({ accessToken: 'string' }))
    .output(AccessInvitationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAppsAccessInviteAccessToken: t.procedure
    .input(type({ accessToken: 'string' }))
    .output(ApiResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAccessInviteAccessTokenRegister: t.procedure
    .input(
      type({
        accessToken: 'string',
        password: 'string',
        'firstname?': 'string',
        'lastname?': 'string',
        cgu: 'boolean',
      }),
    )
    .output(UserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppId: t.procedure
    .input(type({ appId: 'number.integer' }))
    .output(AppSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdAccess: t.procedure
    .input(
      type({
        appId: 'number.integer',
        'limit?': 'number.integer >= 1 & number.integer <= 10000',
        'search?': 'string',
        'filters?': type(
          type({
            'comparator?': "'=' | '<' | '>' | '<=' | '>=' | '!=' | 'LIKE' | 'IN' | 'REGEX'",
            'name?': 'string',
            'value?': 'string',
          }),
        ).array(),
        'order?': type(type({ 'direction?': "'asc' | 'desc'", 'name?': 'string' })).array(),
      }),
    )
    .output(type(PolicyProfileSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdAccessInvite: t.procedure
    .input(
      type({
        appId: 'number.integer',
        'limit?': 'number.integer >= 1 & number.integer <= 10000',
        'search?': 'string',
        'filters?': type(
          type({
            'comparator?': "'=' | '<' | '>' | '<=' | '>=' | '!=' | 'LIKE' | 'IN' | 'REGEX'",
            'name?': 'string',
            'value?': 'string',
          }),
        ).array(),
        'order?': type(type({ 'direction?': "'asc' | 'desc'", 'name?': 'string' })).array(),
      }),
    )
    .output(type(AccessInvitationSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdAccessInvite: t.procedure
    .input(
      type({
        appId: 'number.integer',
        email: 'string',
        policy_profile_id: 'number.integer >= 0',
        'firstname?': 'string',
        'lastname?': 'string',
        'civility?': 'string',
        'password?': 'string',
      }),
    )
    .output(AccessInvitationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAppsAppIdAccessInviteId: t.procedure
    .input(type({ appId: 'number.integer', id: 'number.integer' }))
    .output(ApiResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdAccessProfiles: t.procedure
    .input(type({ appId: 'number.integer' }))
    .output(type(PolicyProfileSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdAccessUserId: t.procedure
    .input(type({ appId: 'number.integer', userId: 'string' }))
    .output(PolicyProfileSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdAccessUserId: t.procedure
    .input(
      type({ appId: 'number.integer', userId: 'string', policy_profile_id: 'number.integer >= 0' }),
    )
    .output(PolicyProfileSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAppsAppIdAccessUserId: t.procedure
    .input(type({ appId: 'number.integer', userId: 'string' }))
    .output(ApiResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdAccountcategories: t.procedure
    .input(
      type({
        appId: 'number.integer',
        'offset?': 'number.integer >= 0',
        'limit?': 'number.integer >= 1 & number.integer <= 10000',
        'search?': 'string',
        'filters?': type(
          type({
            'comparator?': "'=' | '<' | '>' | '<=' | '>=' | '!=' | 'LIKE' | 'IN' | 'REGEX'",
            'name?': 'string',
            'value?': 'string',
          }),
        ).array(),
        'order?': type(type({ 'direction?': "'asc' | 'desc'", 'name?': 'string' })).array(),
      }),
    )
    .output(type(AccountCategorySchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdAccountcategories: t.procedure
    .input(
      type({
        appId: 'number.integer',
        'name?': 'string',
        'description?': 'string',
        'type?': 'string',
      }),
    )
    .output(AccountCategorySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdAccountcategoriesId: t.procedure
    .input(type({ appId: 'number.integer', id: 'number.integer' }))
    .output(AccountCategorySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdAccountcategoriesId: t.procedure
    .input(
      type({
        appId: 'number.integer',
        id: 'number.integer',
        'name?': 'string',
        'description?': 'string',
        'type?': 'string',
      }),
    )
    .output(AccountCategorySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAppsAppIdAccountcategoriesId: t.procedure
    .input(type({ appId: 'number.integer', id: 'number.integer' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdAccountingEntries: t.procedure
    .input(
      type({
        appId: 'number.integer',
        'offset?': 'number.integer >= 0',
        'limit?': 'number.integer >= 1 & number.integer <= 10000',
        'search?': 'string',
        'filters?': type(
          type({
            'comparator?': "'=' | '<' | '>' | '<=' | '>=' | '!=' | 'LIKE' | 'IN' | 'REGEX'",
            'name?': 'string',
            'value?': 'string',
          }),
        ).array(),
        'order?': type(type({ 'direction?': "'asc' | 'desc'", 'name?': 'string' })).array(),
      }),
    )
    .output(type(AccountSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdAccounts: t.procedure
    .input(
      type({
        appId: 'number.integer',
        'offset?': 'number.integer >= 0',
        'limit?': 'number.integer >= 1 & number.integer <= 10000',
        'search?': 'string',
        'filters?': type(
          type({
            'comparator?': "'=' | '<' | '>' | '<=' | '>=' | '!=' | 'LIKE' | 'IN' | 'REGEX'",
            'name?': 'string',
            'value?': 'string',
          }),
        ).array(),
        'order?': type(type({ 'direction?': "'asc' | 'desc'", 'name?': 'string' })).array(),
      }),
    )
    .output(type(AccountSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdAccounts: t.procedure
    .input(
      type({
        appId: 'number.integer',
        'journalcode?': 'string',
        'name?': 'string',
        'description?': 'string',
        'keywords?': 'string',
        'accounting_number?': 'string',
        'is_cashflow?': 'boolean',
        'is_sales?': 'boolean',
        'is_purchase?': 'boolean',
      }),
    )
    .output(AccountSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdAccountsBatch: t.procedure
    .input(type({ appId: 'number.integer', data: type(AccountSchema).array() }))
    .output(AccountSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdAccountsId: t.procedure
    .input(type({ appId: 'number.integer', id: 'number.integer' }))
    .output(AccountSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdAccountsId: t.procedure
    .input(
      type({
        appId: 'number.integer',
        id: 'number.integer',
        'journalcode?': 'string',
        'name?': 'string',
        'description?': 'string',
        'keywords?': 'string',
        'accounting_number?': 'string',
        'is_cashflow?': 'boolean',
        'is_sales?': 'boolean',
        'is_purchase?': 'boolean',
      }),
    )
    .output(AccountSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAppsAppIdAccountsId: t.procedure
    .input(type({ appId: 'number.integer', id: 'number.integer' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdApikeys: t.procedure
    .input(
      type({
        appId: 'number.integer',
        'limit?': 'number.integer >= 1 & number.integer <= 10000',
        'search?': 'string',
        'filters?': type(
          type({
            'comparator?': "'=' | '<' | '>' | '<=' | '>=' | '!=' | 'LIKE' | 'IN' | 'REGEX'",
            'name?': 'string',
            'value?': 'string',
          }),
        ).array(),
        'order?': type(type({ 'direction?': "'asc' | 'desc'", 'name?': 'string' })).array(),
      }),
    )
    .output(type({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdApikeys: t.procedure
    .input(
      type({ appId: 'number.integer', name: 'string', 'api_partner_id?': 'number.integer | null' }),
    )
    .output(ApiResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAppsAppIdApikeysId: t.procedure
    .input(type({ appId: 'number.integer', id: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdApipartners: t.procedure
    .input(
      type({
        appId: 'number.integer',
        'limit?': 'number.integer >= 1 & number.integer <= 10000',
        'search?': 'string',
        'filters?': type(
          type({
            'comparator?': "'=' | '<' | '>' | '<=' | '>=' | '!=' | 'LIKE' | 'IN' | 'REGEX'",
            'name?': 'string',
            'value?': 'string',
          }),
        ).array(),
        'order?': type(type({ 'direction?': "'asc' | 'desc'", 'name?': 'string' })).array(),
      }),
    )
    .output(type({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdAttachments: t.procedure
    .input(
      type({
        appId: 'number.integer',
        'offset?': 'number.integer >= 0',
        'limit?': 'number.integer >= 1 & number.integer <= 10000',
        'search?': 'string',
        'filters?': type(
          type({
            'comparator?': "'=' | '<' | '>' | '<=' | '>=' | '!=' | 'LIKE' | 'IN' | 'REGEX'",
            'name?': 'string',
            'value?': 'string',
          }),
        ).array(),
        'order?': type(type({ 'direction?': "'asc' | 'desc'", 'name?': 'string' })).array(),
      }),
    )
    .output(type(AttachmentSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAppsAppIdAttachments: t.procedure.input(type({ appId: 'number.integer' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postAppsAppIdAttachments: t.procedure
    .input(
      type({
        appId: 'number.integer',
        type: "'none' | 'purchase' | 'invoice' | 'quote' | 'transaction' | 'relationship'",
        'attachable_id?': 'number.integer',
        'file?': 'File',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdAttachmentsDownload: t.procedure
    .input(type({ appId: 'number.integer', ids: 'string', type: "'sap'" }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdAttachmentsSapDownload: t.procedure
    .input(type({ appId: 'number.integer', ids: 'string', type: "'sap'" }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdAttachmentsId: t.procedure
    .input(type({ appId: 'number.integer', id: 'number.integer' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAppsAppIdAttachmentsId: t.procedure
    .input(type({ appId: 'number.integer', id: 'number.integer' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdAttachmentsIdPdf: t.procedure
    .input(type({ appId: 'number.integer', id: 'number.integer', random: 'number.integer' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdBankdetails: t.procedure
    .input(
      type({
        appId: 'number.integer',
        'offset?': 'number.integer >= 0',
        'limit?': 'number.integer >= 1 & number.integer <= 10000',
        'search?': 'string',
        'filters?': type(
          type({
            'comparator?': "'=' | '<' | '>' | '<=' | '>=' | '!=' | 'LIKE' | 'IN' | 'REGEX'",
            'name?': 'string',
            'value?': 'string',
          }),
        ).array(),
        'order?': type(type({ 'direction?': "'asc' | 'desc'", 'name?': 'string' })).array(),
      }),
    )
    .output(type(BankDetailsSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdBankdetails: t.procedure
    .input(
      type({ appId: 'number.integer', 'name?': 'string', 'iban?': 'string', 'bic?': 'string' }),
    )
    .output(BankDetailsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdBankdetailsId: t.procedure
    .input(type({ appId: 'number.integer', id: 'number.integer' }))
    .output(BankDetailsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdBankdetailsId: t.procedure
    .input(
      type({
        appId: 'number.integer',
        id: 'number.integer',
        'name?': 'string',
        'iban?': 'string',
        'bic?': 'string',
      }),
    )
    .output(BankDetailsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAppsAppIdBankdetailsId: t.procedure
    .input(type({ appId: 'number.integer', id: 'number.integer' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdBanks: t.procedure
    .input(type({ appId: 'number.integer' }))
    .output(type({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAppsAppIdBanks: t.procedure
    .input(type({ appId: 'number.integer', item_id: 'number.integer' }))
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdBanksConnect: t.procedure
    .input(type({ appId: 'number.integer' }))
    .output(type({ 'url?': 'string.url' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdBanksSynchronize: t.procedure
    .input(
      type({ appId: 'number.integer', 'id?': 'number.integer', 'is_incremential?': 'boolean' }),
    )
    .output(CashflowSourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdBanksIdFunnelEdit: t.procedure
    .input(type({ appId: 'number.integer', id: 'number.integer' }))
    .output(type({ 'url?': 'string.url' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdBanksIdFunnelSync: t.procedure
    .input(type({ appId: 'number.integer', id: 'number.integer' }))
    .output(type({ 'url?': 'string.url' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdBanksIdFunnelValidate: t.procedure
    .input(type({ appId: 'number.integer', id: 'number.integer' }))
    .output(type({ 'url?': 'string.url' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdBanksIdSelectAccounts: t.procedure
    .input(
      type({
        appId: 'number.integer',
        id: 'number.integer',
        'bank_account_ids?': 'number.integer[] | null',
      }),
    )
    .output(CashflowSourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdCashflowsources: t.procedure
    .input(
      type({
        appId: 'number.integer',
        'offset?': 'number.integer >= 0',
        'limit?': 'number.integer >= 1 & number.integer <= 10000',
        'search?': 'string',
        'filters?': type(
          type({
            'comparator?': "'=' | '<' | '>' | '<=' | '>=' | '!=' | 'LIKE' | 'IN' | 'REGEX'",
            'name?': 'string',
            'value?': 'string',
          }),
        ).array(),
        'order?': type(type({ 'direction?': "'asc' | 'desc'", 'name?': 'string' })).array(),
      }),
    )
    .output(type(CashflowSourceSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdCashflowsources: t.procedure
    .input(
      type({
        appId: 'number.integer',
        'name?': 'string',
        'identifiant?': 'string',
        'type?': "'bank' | 'cashdesk' | 'waiting'",
        'balance_amount?': 'number.integer',
        'account_type?':
          "'checking' | 'card' | 'savings' | 'special' | 'securities' | 'loan' | 'life_insurance' | 'unknown' | 'pending' | 'share_savings_plan'",
        'parent_cashflow_source_id?': 'number.integer',
      }),
    )
    .output(CashflowSourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdCashflowsourcesId: t.procedure
    .input(type({ appId: 'number.integer', id: 'number.integer' }))
    .output(CashflowSourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdCashflowsourcesId: t.procedure
    .input(
      type({
        appId: 'number.integer',
        id: 'number.integer',
        'name?': 'string',
        'identifiant?': 'string',
        'type?': "'bank' | 'cashdesk' | 'waiting'",
        'balance_amount?': 'number.integer',
        'account_type?':
          "'checking' | 'card' | 'savings' | 'special' | 'securities' | 'loan' | 'life_insurance' | 'unknown' | 'pending' | 'share_savings_plan'",
        'parent_cashflow_source_id?': 'number.integer',
      }),
    )
    .output(CashflowSourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAppsAppIdCashflowsourcesId: t.procedure
    .input(type({ appId: 'number.integer', id: 'number.integer' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdContactsMerge: t.procedure
    .input(
      type({
        appId: 'number.integer',
        contacts: type(
          type(type({ 'id?': 'number.integer', 'type?': "'organization' | 'person'" })).array(),
        ).or('null'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdEmailBatch: t.procedure
    .input(
      type({
        appId: 'number.integer',
        'from?': 'string.email',
        'messages?': type(
          type({
            'content?': 'string',
            'documents?': type(
              type({ 'id?': 'number.integer', 'type?': "'invoice' | 'quote' | 'attachment'" }),
            ).array(),
            'recipients?': 'string.email[]',
            'recipients_bcc?': 'string.email[]',
            'recipients_cc?': 'string.email[]',
            'title?': 'string',
          }),
        ).array(),
        'need_copy_bcc?': 'boolean',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdEmailDocument: t.procedure
    .input(
      type({
        appId: 'number.integer',
        'from?': 'string.email',
        recipients: 'string.email[]',
        'recipients_cc?': 'string.email[]',
        'recipients_bcc?': 'string.email[]',
        'title?': 'string',
        'body?': 'string',
        documents: type(
          type({ 'id?': 'number.integer', 'type?': "'invoice' | 'quote' | 'attachment'" }),
        ).array(),
        'need_copy_bcc?': 'boolean',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdEstablishmentsId: t.procedure
    .input(type({ appId: 'number.integer', id: 'number.integer' }))
    .output(EstablishmentIdentitySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdEstablishmentsId: t.procedure
    .input(
      type({
        appId: 'number.integer',
        id: 'number.integer',
        'name?': 'string',
        'phones?': 'string[]',
        'emails?': 'string[]',
        'nic?': type(type('string').and(/\/^[0-9]{5}$\/i/)).or('null'),
        'place?': type({
          'administrative_area_level1?': 'string',
          'administrative_area_level2?': 'string',
          'administrative_area_level3?': 'string',
          'country?': 'string',
          'countryiso2?': 'string',
          'formatted_address?': type('string').describe(
            'Address formatted for intelligent analysis by google maps',
          ),
          'latitude?': 'number.integer',
          'locality?': 'string',
          'longitude?': 'number.integer',
          'postal_code?': 'string',
          'route?': 'string',
          'route2?': 'string',
          'street_number?': 'string',
          'sublocality?': 'string',
        }),
      }),
    )
    .output(EstablishmentIdentitySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAppsAppIdEstablishmentsId: t.procedure
    .input(type({ appId: 'number.integer', id: 'number.integer' }))
    .output(ApiResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdExports: t.procedure
    .input(
      type({
        appId: 'number.integer',
        'offset?': 'number.integer >= 0',
        'limit?': 'number.integer >= 1 & number.integer <= 10000',
        'search?': 'string',
        'filters?': type(
          type({
            'comparator?': "'=' | '<' | '>' | '<=' | '>=' | '!=' | 'LIKE' | 'IN' | 'REGEX'",
            'name?': 'string',
            'value?': 'string',
          }),
        ).array(),
        'order?': type(type({ 'direction?': "'asc' | 'desc'", 'name?': 'string' })).array(),
      }),
    )
    .output(type(ExportEntitySchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdExports: t.procedure
    .input(
      type({
        appId: 'number.integer',
        until: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      }),
    )
    .output(ExportEntitySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdExportsAcdCompta: t.procedure
    .input(type({ appId: 'number.integer' }))
    .output(type({ 'uuid?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdExportsAcdCompta: t.procedure
    .input(
      type({
        appId: 'number.integer',
        login: 'string',
        password: 'string',
        base: type('string').and(/\/^3[A-Z]{3,}$\/i/),
        cnx: 'string',
      }),
    )
    .output(type({ 'uuid?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdExportsDownload: t.procedure
    .input(
      type({
        appId: 'number.integer',
        'format?': "'universal' | 'quadra' | 'fiducial' | 'acd'",
        'export_entities_ids?': 'number.integer[]',
        'start_at?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'end_at?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'since?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'since_last?': 'boolean',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdExportsMonths: t.procedure
    .input(type({ appId: 'number.integer' }))
    .output(type(ExportEntitySchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdExportsId: t.procedure
    .input(type({ appId: 'number.integer', id: 'number.integer' }))
    .output(ExportEntitySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAppsAppIdExportsId: t.procedure
    .input(type({ appId: 'number.integer', id: 'number.integer' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdInvoices: t.procedure
    .input(
      type({
        appId: 'number.integer',
        'offset?': 'number.integer >= 0',
        'limit?': 'number.integer >= 1 & number.integer <= 10000',
        'search?': 'string',
        'filters?': type(
          type({
            'comparator?': "'=' | '<' | '>' | '<=' | '>=' | '!=' | 'LIKE' | 'IN' | 'REGEX'",
            'name?': 'string',
            'value?': 'string',
          }),
        ).array(),
        'order?': type(type({ 'direction?': "'asc' | 'desc'", 'name?': 'string' })).array(),
      }),
    )
    .output(type(InvoiceSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdInvoices: t.procedure
    .input(
      type({
        appId: 'number.integer',
        'contact_infos?': type(
          type({
            'address?': type('string | null').describe(
              'Customer addresss (street number and address) obtained from customer object or set manually',
            ),
            'address2?': type('string | null').describe(
              'Customer address subline obtained from customer object or set manually',
            ),
            'details?': 'string | null',
            'id?': 'number.integer',
            'location?': type('string | null').describe(
              'Customer address location (city, postal code and country) obtained from customer object or set manually',
            ),
            'name?': type('string | null').describe(
              'Customer name obtained from customer object or set manually',
            ),
            'type?': "'organization' | 'person'",
          }),
        ).or('null'),
        'third_account?': type(
          type({
            'address?': type('string | null').describe(
              'Third account addresss (street number and address) obtained from customer object or set manually',
            ),
            'id?': 'number.integer',
            'location?': type('string | null').describe(
              'Third account address location (city, postal code and country) obtained from customer object or set manually',
            ),
            'name?': type('string | null').describe(
              'Third account name obtained from customer object or set manually',
            ),
            'type?': "'organization' | 'person'",
          }),
        ).or('null'),
        'title?': 'string | null',
        'content?': type(SalesLineSchema).array(),
        'columns?': type({
          'amount?': 'string',
          'designation?': 'string',
          'discount?': 'string',
          'due?': 'string',
          'info_total_quantity?': 'string',
          'quantity?': 'string',
          'quantity_name?': 'string',
          'subtotal?': 'string',
          'vat_percent?': 'string',
        }),
        'reference?': 'string | null',
        'discount?': type({
          'amount?': 'number.integer',
          'name?': 'string',
          'percent?': 'number.integer',
        }),
        'currency?': 'string',
        'legal_notice?': 'string | null',
        'bank_details_id?': 'number.integer | null',
        'vat_exemption?': type({
          'article?': 'string | null',
          'exempted?': type('boolean').describe('specify if exempted or not'),
          'reason?': type('string | null').describe('example : micro for microentrepreneur'),
        }),
        'tags?': 'unknown[] | null',
        'metadata?': 'unknown[] | null',
        'downpayments?': 'number.integer[] | null',
        'downpayment_cash?': 'number.integer | null',
        'avoid_of?': 'number.integer | null',
        'delivered_at?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'payment_period?': 'number.integer | null',
        'payment_methods?': 'string',
        'number_from_other_software?': 'string',
      }),
    )
    .output(InvoiceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdInvoicesBatch: t.procedure
    .input(type({ appId: 'number.integer', data: type(InvoiceSchema).array() }))
    .output(InvoiceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAppsAppIdInvoicesBatch: t.procedure
    .input(type({ appId: 'number.integer', ids: 'number.integer[]' }))
    .output(ApiResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdInvoicesDownload: t.procedure
    .input(
      type({
        appId: 'number.integer',
        ids: 'number.integer[]',
        'template?': "'delivery' | 'command' | null",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdInvoicesFresh: t.procedure
    .input(type({ appId: 'number.integer', ids: 'number.integer[]' }))
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdInvoicesNextnumber: t.procedure
    .input(
      type({
        appId: 'number.integer',
        'written_at?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdInvoicesStatistics: t.procedure
    .input(
      type({
        appId: 'number.integer',
        'search?': 'string',
        'filters?': type(
          type({
            'comparator?': "'=' | '<' | '>' | '<=' | '>=' | '!=' | 'LIKE' | 'IN' | 'REGEX'",
            'name?': 'string',
            'value?': 'string',
          }),
        ).array(),
      }),
    )
    .output(type({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdInvoicesId: t.procedure
    .input(type({ appId: 'number.integer', id: 'number.integer' }))
    .output(InvoiceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdInvoicesId: t.procedure
    .input(
      type({
        appId: 'number.integer',
        id: 'number.integer',
        'contact_infos?': type(
          type({
            'address?': type('string | null').describe(
              'Customer addresss (street number and address) obtained from customer object or set manually',
            ),
            'address2?': type('string | null').describe(
              'Customer address subline obtained from customer object or set manually',
            ),
            'details?': 'string | null',
            'id?': 'number.integer',
            'location?': type('string | null').describe(
              'Customer address location (city, postal code and country) obtained from customer object or set manually',
            ),
            'name?': type('string | null').describe(
              'Customer name obtained from customer object or set manually',
            ),
            'type?': "'organization' | 'person'",
          }),
        ).or('null'),
        'third_account?': type(
          type({
            'address?': type('string | null').describe(
              'Third account addresss (street number and address) obtained from customer object or set manually',
            ),
            'id?': 'number.integer',
            'location?': type('string | null').describe(
              'Third account address location (city, postal code and country) obtained from customer object or set manually',
            ),
            'name?': type('string | null').describe(
              'Third account name obtained from customer object or set manually',
            ),
            'type?': "'organization' | 'person'",
          }),
        ).or('null'),
        'title?': 'string | null',
        'content?': type(SalesLineSchema).array(),
        'columns?': type({
          'amount?': 'string',
          'designation?': 'string',
          'discount?': 'string',
          'due?': 'string',
          'info_total_quantity?': 'string',
          'quantity?': 'string',
          'quantity_name?': 'string',
          'subtotal?': 'string',
          'vat_percent?': 'string',
        }),
        'reference?': 'string | null',
        'discount?': type({
          'amount?': 'number.integer',
          'name?': 'string',
          'percent?': 'number.integer',
        }),
        'currency?': 'string',
        'legal_notice?': 'string | null',
        'bank_details_id?': 'number.integer | null',
        'vat_exemption?': type({
          'article?': 'string | null',
          'exempted?': type('boolean').describe('specify if exempted or not'),
          'reason?': type('string | null').describe('example : micro for microentrepreneur'),
        }),
        'tags?': 'unknown[] | null',
        'metadata?': 'unknown[] | null',
        'downpayments?': 'number.integer[] | null',
        'downpayment_cash?': 'number.integer | null',
        'avoid_of?': 'number.integer | null',
        'delivered_at?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'payment_period?': 'number.integer | null',
        'payment_methods?': 'string',
      }),
    )
    .output(InvoiceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAppsAppIdInvoicesId: t.procedure
    .input(type({ appId: 'number.integer', id: 'number.integer' }))
    .output(ApiResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdInvoicesIdAttach: t.procedure
    .input(type({ appId: 'number.integer', id: 'number.integer', 'file?': 'File' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAppsAppIdInvoicesIdAttach: t.procedure
    .input(type({ appId: 'number.integer', id: 'number.integer', 'file_id?': 'number.integer' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdInvoicesIdAvoid: t.procedure
    .input(type({ appId: 'number.integer', id: 'number.integer' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdInvoicesIdDuplicate: t.procedure
    .input(type({ appId: 'number.integer', id: 'number.integer' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdInvoicesIdFinalize: t.procedure
    .input(type({ appId: 'number.integer', id: 'number.integer', 'force_date?': 'boolean' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdInvoicesIdPdf: t.procedure
    .input(
      type({
        appId: 'number.integer',
        id: 'number.integer',
        'template?': "'delivery' | 'command' | null",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdInvoicesIdPreviewJpg: t.procedure
    .input(
      type({
        appId: 'number.integer',
        id: 'number.integer',
        'template?': 'string | null',
        'disable_cache?': 'boolean | null',
        'base64?': 'boolean | null',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdInvoicesIdTag: t.procedure
    .input(type({ appId: 'number.integer', id: 'number.integer', 'tag?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAppsAppIdInvoicesIdTag: t.procedure
    .input(type({ appId: 'number.integer', id: 'number.integer', 'tag?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdInvoicesIdUpdatestatus: t.procedure
    .input(
      type({
        appId: 'number.integer',
        id: 'number.integer',
        'status?': "'draft' | 'final' | 'paid'",
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdLogsAutoreconcile: t.procedure
    .input(
      type({
        appId: 'number.integer',
        'offset?': 'number.integer >= 0',
        'limit?': 'number.integer >= 1 & number.integer <= 10000',
        'search?': 'string',
        'filters?': type(
          type({
            'comparator?': "'=' | '<' | '>' | '<=' | '>=' | '!=' | 'LIKE' | 'IN' | 'REGEX'",
            'name?': 'string',
            'value?': 'string',
          }),
        ).array(),
        'order?': type(type({ 'direction?': "'asc' | 'desc'", 'name?': 'string' })).array(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdLogsAutoreconcile: t.procedure
    .input(type({ appId: 'number.integer' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAppsAppIdLogsAutoreconcile: t.procedure
    .input(type({ appId: 'number.integer' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdOrganization: t.procedure
    .input(type({ appId: 'number.integer' }))
    .output(type(SinaoOrganizationSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdOrganization: t.procedure
    .input(
      type({
        appId: 'number.integer',
        'name?': type('string').and(/\/^.*[a-z]+.*$\/i/),
        'billing_name?': 'string',
        'logo?': 'string | string.url',
        'legal_form?': 'string',
        'country_iso2?': 'string',
        'founding_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'founding_location?': 'string',
        'dissolution_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'closeaccounting_period?': 'string',
        'national_id?': 'string',
        'trade_directory_registration?': 'string',
        'vat_id?': 'string | null',
        'code_naf?': type(type('string').and(/\/^[0-9]+[a-z]$\/i/)).or('null'),
        'number_of_employees?': 'string',
        'industry?': 'string',
        'slogan?': 'string',
        'rcs?': 'string',
        'greffe?': 'string',
        'sap_number_registration?': type(type('string').and(/\/^SAP[0-9]{9}$\/i/)).or('null'),
        'sap_activities?': 'string | null',
        'sap_date_registration?': type(
          type('string').and(/\/^[0-9]{2}\/[0-9]{2}\/[0-9]{4}$\/i/),
        ).or('null'),
        'capital?': 'number.integer',
      }),
    )
    .output(SinaoOrganizationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdOrganizations: t.procedure
    .input(
      type({
        appId: 'number.integer',
        'limit?': 'number.integer >= 1 & number.integer <= 10000',
        'search?': 'string',
        'filters?': type(
          type({
            'comparator?': "'=' | '<' | '>' | '<=' | '>=' | '!=' | 'LIKE' | 'IN' | 'REGEX'",
            'name?': 'string',
            'value?': 'string',
          }),
        ).array(),
        'order?': type(type({ 'direction?': "'asc' | 'desc'", 'name?': 'string' })).array(),
      }),
    )
    .output(type(ContactOrganizationSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdOrganizations: t.procedure
    .input(
      type({
        appId: 'number.integer',
        name: type('string').and(/\/^.*[a-z0-9]+.*$\/i/),
        'billing_name?': 'string',
        'logo?': 'string | string.url',
        'legal_form?': 'string',
        'country_iso2?': 'string',
        'founding_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'founding_location?': 'string',
        'dissolution_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'vat_system?': 'string',
        'closeaccounting_period?': 'string',
        'national_id?': 'string',
        'vat_id?': 'string | null',
        'code_naf?': type(type('string').and(/\/^[0-9]{4}[a-z]$\/i/)).or('null'),
        'number_of_employees?': 'string',
        'slogan?': 'string',
        'rcs?': 'string',
        'greffe?': 'string',
        'capital?': 'number.integer',
        'metadata?': 'unknown[] | null',
      }),
    )
    .output(ContactOrganizationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdOrganizationsBatch: t.procedure
    .input(type({ appId: 'number.integer', data: type(ContactOrganizationSchema).array() }))
    .output(ContactOrganizationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdOrganizationsId: t.procedure
    .input(type({ appId: 'number.integer', id: 'number.integer' }))
    .output(ContactOrganizationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdOrganizationsId: t.procedure
    .input(
      type({
        appId: 'number.integer',
        id: 'number.integer',
        'name?': type('string').and(/\/^.*[a-z]+.*$\/i/),
        'billing_name?': 'string',
        'logo?': 'string | string.url',
        'legal_form?': 'string',
        'country_iso2?': 'string',
        'founding_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'founding_location?': 'string',
        'dissolution_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'vat_system?': 'string',
        'closeaccounting_period?': 'string',
        'national_id?': 'string',
        'vat_id?': 'string | null',
        'code_naf?': type(type('string').and(/\/^[0-9]{4}[a-z]$\/i/)).or('null'),
        'number_of_employees?': 'string',
        'slogan?': 'string',
        'rcs?': 'string',
        'greffe?': 'string',
        'capital?': 'number.integer',
        'metadata?': 'unknown[] | null',
      }),
    )
    .output(ContactOrganizationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAppsAppIdOrganizationsId: t.procedure
    .input(type({ appId: 'number.integer', id: 'number.integer' }))
    .output(ApiResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdOrganizationsIdRestore: t.procedure
    .input(type({ appId: 'number.integer', id: 'number.integer' }))
    .output(ContactOrganizationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdPayments: t.procedure
    .input(
      type({
        appId: 'number.integer',
        'offset?': 'number.integer >= 0',
        'limit?': 'number.integer >= 1 & number.integer <= 10000',
        'search?': 'string',
        'filters?': type(
          type({
            'comparator?': "'=' | '<' | '>' | '<=' | '>=' | '!=' | 'LIKE' | 'IN' | 'REGEX'",
            'name?': 'string',
            'value?': 'string',
          }),
        ).array(),
        'order?': type(type({ 'direction?': "'asc' | 'desc'", 'name?': 'string' })).array(),
      }),
    )
    .output(type(PaymentSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdPaymentsRecipeBook: t.procedure.input(type({ appId: 'number.integer' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getAppsAppIdPaymentsId: t.procedure
    .input(type({ appId: 'number.integer', id: 'number.integer' }))
    .output(PaymentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAppsAppIdPaymentsId: t.procedure
    .input(type({ appId: 'number.integer', id: 'number.integer' }))
    .output(ApiResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdPersons: t.procedure
    .input(
      type({
        appId: 'number.integer',
        'limit?': 'number.integer >= 1 & number.integer <= 10000',
        'search?': 'string',
        'filters?': type(
          type({
            'comparator?': "'=' | '<' | '>' | '<=' | '>=' | '!=' | 'LIKE' | 'IN' | 'REGEX'",
            'name?': 'string',
            'value?': 'string',
          }),
        ).array(),
        'order?': type(type({ 'direction?': "'asc' | 'desc'", 'name?': 'string' })).array(),
      }),
    )
    .output(type(ContactPersonSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdPersons: t.procedure
    .input(
      type({
        appId: 'number.integer',
        'civility?': 'string',
        lastname: 'string',
        'firstname?': 'string',
        'picture?': 'string | string.url',
        'metadata?': 'unknown[] | null',
      }),
    )
    .output(ContactPersonSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdPersonsBatch: t.procedure
    .input(type({ appId: 'number.integer', data: type(ContactPersonSchema).array() }))
    .output(ContactPersonSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdPersonsId: t.procedure
    .input(type({ appId: 'number.integer', id: 'number.integer' }))
    .output(ContactPersonSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdPersonsId: t.procedure
    .input(
      type({
        appId: 'number.integer',
        id: 'number.integer',
        'civility?': 'string | null',
        'lastname?': 'string',
        'firstname?': 'string',
        'picture?': 'string | string.url',
        'metadata?': 'unknown[] | null',
      }),
    )
    .output(ContactPersonSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAppsAppIdPersonsId: t.procedure
    .input(type({ appId: 'number.integer', id: 'number.integer' }))
    .output(ApiResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdPersonsIdRestore: t.procedure
    .input(type({ appId: 'number.integer', id: 'number.integer' }))
    .output(ContactPersonSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdPing: t.procedure.input(type({ appId: 'number.integer' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getAppsAppIdProductcategory: t.procedure
    .input(
      type({
        appId: 'number.integer',
        'offset?': 'number.integer >= 0',
        'limit?': 'number.integer >= 1 & number.integer <= 10000',
        'search?': 'string',
        'filters?': type(
          type({
            'comparator?': "'=' | '<' | '>' | '<=' | '>=' | '!=' | 'LIKE' | 'IN' | 'REGEX'",
            'name?': 'string',
            'value?': 'string',
          }),
        ).array(),
        'order?': type(type({ 'direction?': "'asc' | 'desc'", 'name?': 'string' })).array(),
      }),
    )
    .output(type(ProductCategorySchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdProductcategory: t.procedure
    .input(
      type({
        appId: 'number.integer',
        name: 'string',
        'image?': 'File | string.url',
        'parent_category_id?': 'number.integer',
      }),
    )
    .output(ProductCategorySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdProductcategoryId: t.procedure
    .input(type({ appId: 'number.integer', id: 'number.integer' }))
    .output(ProductCategorySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdProductcategoryId: t.procedure
    .input(
      type({
        appId: 'number.integer',
        id: 'number.integer',
        name: 'string',
        'image?': 'File | string.url',
        'parent_category_id?': 'number.integer',
      }),
    )
    .output(ProductCategorySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAppsAppIdProductcategoryId: t.procedure
    .input(type({ appId: 'number.integer', id: 'number.integer' }))
    .output(ApiResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdProducts: t.procedure
    .input(
      type({
        appId: 'number.integer',
        'offset?': 'number.integer >= 0',
        'limit?': 'number.integer >= 1 & number.integer <= 10000',
        'search?': 'string',
        'filters?': type(
          type({
            'comparator?': "'=' | '<' | '>' | '<=' | '>=' | '!=' | 'LIKE' | 'IN' | 'REGEX'",
            'name?': 'string',
            'value?': 'string',
          }),
        ).array(),
        'order?': type(type({ 'direction?': "'asc' | 'desc'", 'name?': 'string' })).array(),
      }),
    )
    .output(type(ProductSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdProducts: t.procedure
    .input(
      type({
        appId: 'number.integer',
        name: 'string',
        'amount?': 'number.integer',
        'amount_accurately?': 'number.integer',
        'vat_percent?': 'number.integer >= 0',
        'image?': 'File | string.url',
        'lifetime?': 'number.integer',
        'description?': 'string',
        'type?': "'product' | 'service'",
        'quantity_name?': 'string',
        'reference?': 'string',
        'account_id?': 'string',
        'tags?': 'unknown[]',
        'category_id?': 'number.integer',
        'metadata?': 'unknown[] | null',
      }),
    )
    .output(ProductSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdProductsBatch: t.procedure
    .input(type({ appId: 'number.integer', data: type(ProductSchema).array() }))
    .output(ProductSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdProductsId: t.procedure
    .input(type({ appId: 'number.integer', id: 'number.integer' }))
    .output(ProductSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdProductsId: t.procedure
    .input(
      type({
        appId: 'number.integer',
        id: 'number.integer',
        'name?': 'string',
        'amount?': 'number.integer',
        'amount_accurately?': 'number.integer',
        'vat_percent?': 'number.integer >= 0',
        'image?': 'File | string.url',
        'lifetime?': 'number.integer',
        'description?': 'string',
        'type?': "'product' | 'service'",
        'quantity_name?': 'string',
        'reference?': 'string',
        'account_id?': 'string',
        'tags?': 'unknown[]',
        'category_id?': 'number.integer',
        'metadata?': 'unknown[] | null',
      }),
    )
    .output(ProductSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAppsAppIdProductsId: t.procedure
    .input(type({ appId: 'number.integer', id: 'number.integer' }))
    .output(ApiResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdProductsIdAttach: t.procedure
    .input(type({ appId: 'number.integer', id: 'number.integer', 'file?': 'File' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAppsAppIdProductsIdAttach: t.procedure
    .input(type({ appId: 'number.integer', id: 'number.integer', 'file_id?': 'number.integer' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdProductstocks: t.procedure
    .input(
      type({
        appId: 'number.integer',
        'offset?': 'number.integer >= 0',
        'limit?': 'number.integer >= 1 & number.integer <= 10000',
        'search?': 'string',
        'filters?': type(
          type({
            'comparator?': "'=' | '<' | '>' | '<=' | '>=' | '!=' | 'LIKE' | 'IN' | 'REGEX'",
            'name?': 'string',
            'value?': 'string',
          }),
        ).array(),
        'order?': type(type({ 'direction?': "'asc' | 'desc'", 'name?': 'string' })).array(),
      }),
    )
    .output(type(ProductStockSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdProductstocks: t.procedure
    .input(
      type({
        appId: 'number.integer',
        product_id: 'number.integer',
        'purchase_id?': 'number.integer',
        'quantity?': 'number.integer',
        'bar_code?': 'string',
        'location?': 'string',
        'entered_at?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'expired_at?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'cost_amount?': 'number.integer',
        'use_duration?': 'number.integer',
      }),
    )
    .output(ProductStockSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdProductstocksId: t.procedure
    .input(type({ appId: 'number.integer', id: 'number.integer' }))
    .output(ProductStockSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdProductstocksId: t.procedure
    .input(
      type({
        appId: 'number.integer',
        id: 'number.integer',
        'purchase_id?': 'number.integer',
        'bar_code?': 'string',
        'location?': 'string',
        'entered_at?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'expired_at?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'cost_amount?': 'number.integer',
        'use_duration?': 'number.integer',
      }),
    )
    .output(ProductStockSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAppsAppIdProductstocksId: t.procedure
    .input(type({ appId: 'number.integer', id: 'number.integer' }))
    .output(ApiResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdProductstocksIdDestruct: t.procedure
    .input(
      type({
        appId: 'number.integer',
        id: 'number.integer',
        'quantity?': 'number.integer',
        'comment?': 'string',
      }),
    )
    .output(ProductStockSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdProductstocksIdRentalBack: t.procedure
    .input(
      type({
        appId: 'number.integer',
        id: 'number.integer',
        quantity: 'number.integer',
        'current_return_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'use_duration?': 'number.integer',
        'comment?': 'string',
      }),
    )
    .output(ProductStockSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdProductstocksIdRentalExit: t.procedure
    .input(
      type({
        appId: 'number.integer',
        id: 'number.integer',
        'quantity?': 'number.integer',
        'future_return_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'comment?': 'string',
      }),
    )
    .output(ProductStockSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdPurchases: t.procedure
    .input(
      type({
        appId: 'number.integer',
        'offset?': 'number.integer >= 0',
        'limit?': 'number.integer >= 1 & number.integer <= 10000',
        'search?': 'string',
        'filters?': type(
          type({
            'comparator?': "'=' | '<' | '>' | '<=' | '>=' | '!=' | 'LIKE' | 'IN' | 'REGEX'",
            'name?': 'string',
            'value?': 'string',
          }),
        ).array(),
        'order?': type(type({ 'direction?': "'asc' | 'desc'", 'name?': 'string' })).array(),
        'expand?': type("'account' | 'supplier' | 'balance'").array(),
      }),
    )
    .output(type(PurchaseSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdPurchases: t.procedure
    .input(
      type({
        appId: 'number.integer',
        'invoice?': 'File',
        'account_id?': 'number.integer',
        'supplier_organization_id?': 'number.integer',
        'title?': 'string',
        'supplier_name?': 'string',
        'amount?': 'number.integer',
        'amount_tax?': 'number.integer',
        'currency?': 'string',
        'vat_detail?': type({}),
        'billed_at?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'comment?': 'number.integer',
        'tags?': 'unknown[]',
        'vat_repayment?': "'payment' | 'billing'",
        'payment_deadline_at?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ).or('null'),
        'payment_account_number?': 'string | null',
        'payment_routing_number?': 'string | null',
        'payment_swift?': 'string | null',
        'payment_iban?': 'string | null',
      }),
    )
    .output(PurchaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdPurchasesBatch: t.procedure
    .input(type({ appId: 'number.integer', data: type(PurchaseSchema).array() }))
    .output(PurchaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAppsAppIdPurchasesBatch: t.procedure
    .input(type({ appId: 'number.integer', ids: 'number.integer[]' }))
    .output(ApiResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdPurchasesDownload: t.procedure
    .input(type({ appId: 'number.integer', ids: 'number.integer[]' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdPurchasesStatistics: t.procedure
    .input(
      type({
        appId: 'number.integer',
        'search?': 'string',
        'filters?': type(
          type({
            'comparator?': "'=' | '<' | '>' | '<=' | '>=' | '!=' | 'LIKE' | 'IN' | 'REGEX'",
            'name?': 'string',
            'value?': 'string',
          }),
        ).array(),
      }),
    )
    .output(type({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdPurchasesId: t.procedure
    .input(type({ appId: 'number.integer', id: 'number.integer' }))
    .output(PurchaseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdPurchasesId: t.procedure
    .input(
      type({
        appId: 'number.integer',
        id: 'number.integer',
        'account_id?': 'number.integer',
        'supplier_organization_id?': 'number.integer',
        'title?': 'string',
        'supplier_name?': 'string',
        'amount?': 'number.integer',
        'amount_tax?': 'number.integer',
        'currency?': 'string',
        'vat_detail?': type({}),
        'billed_at?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'comment?': 'number.integer',
        'tags?': 'unknown[]',
        'vat_repayment?': "'payment' | 'billing'",
        'payment_deadline_at?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ).or('null'),
        'payment_account_number?': 'string | null',
        'payment_routing_number?': 'string | null',
        'payment_swift?': 'string | null',
        'payment_iban?': 'string | null',
        'purchase_lines?': type(
          type({ 'account_id?': 'number.integer', 'amount?': 'number.integer' }),
        ).array(),
      }),
    )
    .output(PurchaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAppsAppIdPurchasesId: t.procedure
    .input(type({ appId: 'number.integer', id: 'number.integer' }))
    .output(ApiResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdPurchasesIdAttach: t.procedure
    .input(type({ appId: 'number.integer', id: 'number.integer', 'file?': 'File' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAppsAppIdPurchasesIdAttach: t.procedure
    .input(type({ appId: 'number.integer', id: 'number.integer', 'file_id?': 'number.integer' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdPurchasesIdOriginal: t.procedure
    .input(type({ appId: 'number.integer', id: 'number.integer' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdPurchasesIdPreviewJpg: t.procedure
    .input(type({ appId: 'number.integer', id: 'number.integer' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdPurchasesIdTag: t.procedure
    .input(type({ appId: 'number.integer', id: 'number.integer', 'tag?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAppsAppIdPurchasesIdTag: t.procedure
    .input(type({ appId: 'number.integer', id: 'number.integer', 'tag?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdPurchasesIdThumbnailJpg: t.procedure
    .input(type({ appId: 'number.integer', id: 'number.integer' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdPurchasesIdUpdatestatus: t.procedure
    .input(
      type({ appId: 'number.integer', id: 'number.integer', 'status?': "'completed' | 'paid'" }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdQuotes: t.procedure
    .input(
      type({
        appId: 'number.integer',
        'offset?': 'number.integer >= 0',
        'limit?': 'number.integer >= 1 & number.integer <= 10000',
        'search?': 'string',
        'filters?': type(
          type({
            'comparator?': "'=' | '<' | '>' | '<=' | '>=' | '!=' | 'LIKE' | 'IN' | 'REGEX'",
            'name?': 'string',
            'value?': 'string',
          }),
        ).array(),
        'order?': type(type({ 'direction?': "'asc' | 'desc'", 'name?': 'string' })).array(),
      }),
    )
    .output(type(QuoteSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdQuotes: t.procedure
    .input(
      type({
        appId: 'number.integer',
        'contact_infos?': type(
          type({
            'address?': type('string | null').describe(
              'Customer addresss (street number and address) obtained from customer object or set manually',
            ),
            'address2?': type('string | null').describe(
              'Customer address subline obtained from customer object or set manually',
            ),
            'details?': 'string | null',
            'id?': 'number.integer',
            'location?': type('string | null').describe(
              'Customer address location (city, postal code and country) obtained from customer object or set manually',
            ),
            'name?': type('string | null').describe(
              'Customer name obtained from customer object or set manually',
            ),
            'type?': "'organization' | 'person'",
          }),
        ).or('null'),
        'third_account?': type(
          type({
            'address?': type('string | null').describe(
              'Third account addresss (street number and address) obtained from customer object or set manually',
            ),
            'id?': 'number.integer',
            'location?': type('string | null').describe(
              'Third account address location (city, postal code and country) obtained from customer object or set manually',
            ),
            'name?': type('string | null').describe(
              'Third account name obtained from customer object or set manually',
            ),
            'type?': "'organization' | 'person'",
          }),
        ).or('null'),
        'title?': 'string',
        'content?': type(SalesLineSchema).array(),
        'columns?': type({
          'amount?': 'string',
          'designation?': 'string',
          'discount?': 'string',
          'due?': 'string',
          'info_total_quantity?': 'string',
          'quantity?': 'string',
          'quantity_name?': 'string',
          'subtotal?': 'string',
          'vat_percent?': 'string',
        }),
        'reference?': 'string',
        'discount?': type({
          'amount?': 'number.integer',
          'name?': 'string',
          'percent?': 'number.integer',
        }),
        'currency?': 'string',
        'legal_notice?': 'string',
        'bank_details_id?': 'number.integer | null',
        'vat_exemption?': type({
          'article?': 'string',
          'exempted?': 'boolean',
          'reason?': 'string',
        }),
        'tags?': 'unknown[]',
        'metadata?': 'unknown[] | null',
        'downpayment_request?': type({
          'amount?': type('number.integer').describe(
            'Use downpayment request value for fix downpayment',
          ),
          'percent?': type('number.integer').describe(
            'Use downpayment request in percent for variable downpayment',
          ),
        }),
        'commercialvalidity_deadline?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'number_from_other_software?': 'string',
      }),
    )
    .output(QuoteSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdQuotesBatch: t.procedure
    .input(type({ appId: 'number.integer', data: type(QuoteSchema).array() }))
    .output(QuoteSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAppsAppIdQuotesBatch: t.procedure
    .input(type({ appId: 'number.integer', ids: 'number.integer[]' }))
    .output(ApiResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdQuotesDownload: t.procedure
    .input(
      type({
        appId: 'number.integer',
        ids: 'number.integer[]',
        'template?': "'delivery' | 'command' | null",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdQuotesFresh: t.procedure
    .input(type({ appId: 'number.integer', ids: 'number.integer[]' }))
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdQuotesInvoice: t.procedure
    .input(type({ appId: 'number.integer', ids: 'number.integer[]' }))
    .output(InvoiceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdQuotesNextnumber: t.procedure
    .input(
      type({
        appId: 'number.integer',
        'written_at?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdQuotesStatistics: t.procedure
    .input(
      type({
        appId: 'number.integer',
        'search?': 'string',
        'filters?': type(
          type({
            'comparator?': "'=' | '<' | '>' | '<=' | '>=' | '!=' | 'LIKE' | 'IN' | 'REGEX'",
            'name?': 'string',
            'value?': 'string',
          }),
        ).array(),
      }),
    )
    .output(type({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdQuotesId: t.procedure
    .input(type({ appId: 'number.integer', id: 'number.integer' }))
    .output(QuoteSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdQuotesId: t.procedure
    .input(
      type({
        appId: 'number.integer',
        id: 'number.integer',
        'contact_infos?': type(
          type({
            'address?': type('string | null').describe(
              'Customer addresss (street number and address) obtained from customer object or set manually',
            ),
            'address2?': type('string | null').describe(
              'Customer address subline obtained from customer object or set manually',
            ),
            'details?': 'string | null',
            'id?': 'number.integer',
            'location?': type('string | null').describe(
              'Customer address location (city, postal code and country) obtained from customer object or set manually',
            ),
            'name?': type('string | null').describe(
              'Customer name obtained from customer object or set manually',
            ),
            'type?': "'organization' | 'person'",
          }),
        ).or('null'),
        'third_account?': type(
          type({
            'address?': type('string | null').describe(
              'Third account addresss (street number and address) obtained from customer object or set manually',
            ),
            'id?': 'number.integer',
            'location?': type('string | null').describe(
              'Third account address location (city, postal code and country) obtained from customer object or set manually',
            ),
            'name?': type('string | null').describe(
              'Third account name obtained from customer object or set manually',
            ),
            'type?': "'organization' | 'person'",
          }),
        ).or('null'),
        'title?': 'string',
        'content?': type(SalesLineSchema).array(),
        'columns?': type({
          'amount?': 'string',
          'designation?': 'string',
          'discount?': 'string',
          'due?': 'string',
          'info_total_quantity?': 'string',
          'quantity?': 'string',
          'quantity_name?': 'string',
          'subtotal?': 'string',
          'vat_percent?': 'string',
        }),
        'reference?': 'string',
        'discount?': type({
          'amount?': 'number.integer',
          'name?': 'string',
          'percent?': 'number.integer',
        }),
        'currency?': 'string',
        'legal_notice?': 'string',
        'bank_details_id?': 'number.integer | null',
        'vat_exemption?': type({
          'article?': 'string',
          'exempted?': 'boolean',
          'reason?': 'string',
        }),
        'tags?': 'unknown[]',
        'metadata?': 'unknown[] | null',
        'downpayment_request?': type({
          'amount?': type('number.integer').describe(
            'Use downpayment request value for fix downpayment',
          ),
          'percent?': type('number.integer').describe(
            'Use downpayment request in percent for variable downpayment',
          ),
        }),
        'commercialvalidity_deadline?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
      }),
    )
    .output(QuoteSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAppsAppIdQuotesId: t.procedure
    .input(type({ appId: 'number.integer', id: 'number.integer' }))
    .output(ApiResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdQuotesIdAttach: t.procedure
    .input(type({ appId: 'number.integer', id: 'number.integer', 'file?': 'File' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAppsAppIdQuotesIdAttach: t.procedure
    .input(type({ appId: 'number.integer', id: 'number.integer', 'file_id?': 'number.integer' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdQuotesIdDownpayment: t.procedure
    .input(type({ appId: 'number.integer', id: 'number.integer', percent: 'number.integer' }))
    .output(InvoiceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdQuotesIdDuplicate: t.procedure
    .input(type({ appId: 'number.integer', id: 'number.integer' }))
    .output(QuoteSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdQuotesIdFinalize: t.procedure
    .input(type({ appId: 'number.integer', id: 'number.integer' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdQuotesIdInvoice: t.procedure
    .input(type({ appId: 'number.integer', id: 'number.integer' }))
    .output(InvoiceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdQuotesIdPdf: t.procedure
    .input(
      type({
        appId: 'number.integer',
        id: 'number.integer',
        'template?': "'delivery' | 'command' | null",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdQuotesIdPreviewJpg: t.procedure
    .input(
      type({
        appId: 'number.integer',
        id: 'number.integer',
        'template?': "'delivery' | 'command' | null",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdQuotesIdSituationInvoice: t.procedure
    .input(type({ appId: 'number.integer', id: 'number.integer', progress: 'number.integer' }))
    .output(InvoiceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdQuotesIdTag: t.procedure
    .input(type({ appId: 'number.integer', id: 'number.integer', 'tag?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAppsAppIdQuotesIdTag: t.procedure
    .input(type({ appId: 'number.integer', id: 'number.integer', 'tag?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdQuotesIdUpdatestatus: t.procedure
    .input(
      type({
        appId: 'number.integer',
        id: 'number.integer',
        'status?': "'waiting' | 'goodforagreement' | 'refused' | 'transformed' | 'deleted'",
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdQuotesIdYousignPreviewJpg: t.procedure
    .input(
      type({
        appId: 'number.integer',
        id: 'number.integer',
        'template?': "'delivery' | 'command' | null",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdReconcile: t.procedure
    .input(
      type({
        appId: 'number.integer',
        'replace_all?': 'boolean',
        type: "'transaction' | 'sales' | 'purchase'",
        id: 'number.integer',
        movements: type({
          'amount?': type('number.integer').describe('Payment amount in cents'),
          'id?': type('number.integer').describe(
            'Object id -- create object when null (usefull for cashdesk or waiting entries)',
          ),
          'type?':
            "'account' | 'purchase' | 'sales' | 'bank_entry' | 'cashdesk_entry' | 'waiting_entry'",
        }).describe(
          'List of objects to reconcile with the parent object. The parent object and the children must be different, a transaction cannot be reconciled with another transaction. In this type of case, for example where a transaction was immediately refunded without going through an invoice, the transactions must be categorized in the same account',
        ),
        'paid_at?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'rule?': type({
          'conditions?': type(type('string[]').describe('[property, comparator, value]'))
            .array()
            .describe('[ [property, comparator, value], ... ]'),
          'on_event?': type('string').describe(
            'Event like model.event, event in [saved, created, updated, deleted]',
          ),
          'parameter?': 'string',
          'value?': 'string',
        }),
      }),
    )
    .output(PaymentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAppsAppIdReconcile: t.procedure
    .input(
      type({
        appId: 'number.integer',
        type: "'transaction' | 'sales' | 'purchase'",
        id: 'number.integer',
      }),
    )
    .output(ApiResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdReconcileBatch: t.procedure
    .input(type({ appId: 'number.integer', data: type(ReconciliationSchema).array() }))
    .output(QuoteSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdRecurringinvoices: t.procedure
    .input(
      type({
        appId: 'number.integer',
        'offset?': 'number.integer >= 0',
        'limit?': 'number.integer >= 1 & number.integer <= 10000',
        'search?': 'string',
        'filters?': type(
          type({
            'comparator?': "'=' | '<' | '>' | '<=' | '>=' | '!=' | 'LIKE' | 'IN' | 'REGEX'",
            'name?': 'string',
            'value?': 'string',
          }),
        ).array(),
        'order?': type(type({ 'direction?': "'asc' | 'desc'", 'name?': 'string' })).array(),
      }),
    )
    .output(type(RecurringInvoiceSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdRecurringinvoices: t.procedure
    .input(
      type({
        appId: 'number.integer',
        'contact_infos?': type(
          type({
            'address?': type('string | null').describe(
              'Customer addresss (street number and address) obtained from customer object or set manually',
            ),
            'address2?': type('string | null').describe(
              'Customer address subline obtained from customer object or set manually',
            ),
            'details?': 'string | null',
            'id?': 'number.integer',
            'location?': type('string | null').describe(
              'Customer address location (city, postal code and country) obtained from customer object or set manually',
            ),
            'name?': type('string | null').describe(
              'Customer name obtained from customer object or set manually',
            ),
            'type?': "'organization' | 'person'",
          }),
        ).or('null'),
        'title?': 'string | null',
        'content?': type(type(SalesLineSchema).array()).or('null'),
        'columns?': type({
          'amount?': 'string',
          'designation?': 'string',
          'discount?': 'string',
          'due?': 'string',
          'info_total_quantity?': 'string',
          'quantity?': 'string',
          'quantity_name?': 'string',
          'subtotal?': 'string',
          'vat_percent?': 'string',
        }),
        'currency?': 'string',
        'legal_notice?': 'string | null',
        'bank_details_id?': 'number.integer | null',
        'vat_exemption?': type({
          'article?': 'string | null',
          'exempted?': 'boolean',
          'reason?': 'string | null',
        }),
        'tags?': 'unknown[] | null',
        'metadata?': 'unknown[] | null',
        'payment_period?': 'number.integer',
        'next_invoice_at?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'end_at?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        frequency_count: 'number.integer',
        frequency_duration: "'day' | 'week' | 'month' | 'trimester' | 'semester' | 'year'",
        'discount?': 'number.integer',
        'discount_mode?': "'percent' | null",
        'discount_start_at?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'discount_end_at?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'details?': 'string | null',
        'orders_plan?': type(
          type(
            type({
              'end_at?': type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
              'model?': 'number.integer',
            }),
          ).array(),
        ).or('null'),
      }),
    )
    .output(RecurringInvoiceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdRecurringinvoicesBatch: t.procedure
    .input(type({ appId: 'number.integer', data: type(RecurringInvoiceSchema).array() }))
    .output(RecurringInvoiceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAppsAppIdRecurringinvoicesBatch: t.procedure
    .input(type({ appId: 'number.integer', ids: 'number.integer[]' }))
    .output(ApiResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdRecurringinvoicesPeriods: t.procedure
    .input(
      type({
        appId: 'number.integer',
        'date?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
      }),
    )
    .output(type('unknown[]'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdRecurringinvoicesId: t.procedure
    .input(type({ appId: 'number.integer', id: 'number.integer' }))
    .output(RecurringInvoiceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdRecurringinvoicesId: t.procedure
    .input(
      type({
        appId: 'number.integer',
        id: 'number.integer',
        'contact_infos?': type(
          type({
            'address?': type('string | null').describe(
              'Customer addresss (street number and address) obtained from customer object or set manually',
            ),
            'address2?': type('string | null').describe(
              'Customer address subline obtained from customer object or set manually',
            ),
            'details?': 'string | null',
            'id?': 'number.integer',
            'location?': type('string | null').describe(
              'Customer address location (city, postal code and country) obtained from customer object or set manually',
            ),
            'name?': type('string | null').describe(
              'Customer name obtained from customer object or set manually',
            ),
            'type?': "'organization' | 'person'",
          }),
        ).or('null'),
        'title?': 'string | null',
        'content?': type(type(SalesLineSchema).array()).or('null'),
        'columns?': type({
          'amount?': 'string',
          'designation?': 'string',
          'discount?': 'string',
          'due?': 'string',
          'info_total_quantity?': 'string',
          'quantity?': 'string',
          'quantity_name?': 'string',
          'subtotal?': 'string',
          'vat_percent?': 'string',
        }),
        'currency?': 'string',
        'legal_notice?': 'string | null',
        'bank_details_id?': 'number.integer | null',
        'vat_exemption?': type({
          'article?': 'string | null',
          'exempted?': 'boolean',
          'reason?': 'string | null',
        }),
        'tags?': 'unknown[] | null',
        'metadata?': 'unknown[] | null',
        'payment_period?': 'number.integer',
        'next_invoice_at?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'end_at?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'frequency_count?': 'number.integer',
        'frequency_duration?': "'day' | 'week' | 'month' | 'trimester' | 'semester' | 'year'",
        'discount?': 'number.integer',
        'discount_mode?': "'percent' | null",
        'discount_start_at?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'discount_end_at?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'details?': 'string | null',
        'orders_plan?': type(
          type(
            type({
              'end_at?': type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
              'model?': 'number.integer',
            }),
          ).array(),
        ).or('null'),
      }),
    )
    .output(RecurringInvoiceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAppsAppIdRecurringinvoicesId: t.procedure
    .input(type({ appId: 'number.integer', id: 'number.integer' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdRecurringinvoicesIdPlan: t.procedure
    .input(
      type({
        appId: 'number.integer',
        id: 'number.integer',
        until: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      }),
    )
    .output(type(InvoiceSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdRelationships: t.procedure
    .input(
      type({
        appId: 'number.integer',
        'limit?': 'number.integer >= 1 & number.integer <= 10000',
        'search?': 'string',
        'filters?': type(
          type({
            'comparator?': "'=' | '<' | '>' | '<=' | '>=' | '!=' | 'LIKE' | 'IN' | 'REGEX'",
            'name?': 'string',
            'value?': 'string',
          }),
        ).array(),
        'order?': type(type({ 'direction?': "'asc' | 'desc'", 'name?': 'string' })).array(),
      }),
    )
    .output(type(RelationshipSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdRelationshipsId: t.procedure
    .input(type({ appId: 'number.integer', id: 'number.integer' }))
    .output(RelationshipSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdRelationshipsId: t.procedure
    .input(
      type({
        appId: 'number.integer',
        id: 'number.integer',
        'is_customer?': 'boolean',
        'is_supplier?': 'boolean',
        'is_prospect?': 'boolean',
        'importance_level?': 'number.integer',
        'rating?': 'number.integer',
        'balance_initial_amount?': 'number.integer',
        'is_notifying?': 'boolean',
        'note?': 'string',
        'reference?': 'string | null',
        'tags?': 'string | null',
        'discount?': 'string | null',
        'details?': 'string | null',
        'metadata?': 'unknown[] | null',
      }),
    )
    .output(RelationshipSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdRelationshipsIdAttach: t.procedure
    .input(type({ appId: 'number.integer', id: 'number.integer', 'file?': 'File' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAppsAppIdRelationshipsIdAttach: t.procedure
    .input(type({ appId: 'number.integer', id: 'number.integer', 'file_id?': 'number.integer' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdReset: t.procedure.input(type({ appId: 'number.integer' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getAppsAppIdRules: t.procedure
    .input(
      type({
        appId: 'number.integer',
        'offset?': 'number.integer >= 0',
        'limit?': 'number.integer >= 1 & number.integer <= 10000',
        'search?': 'string',
        'filters?': type(
          type({
            'comparator?': "'=' | '<' | '>' | '<=' | '>=' | '!=' | 'LIKE' | 'IN' | 'REGEX'",
            'name?': 'string',
            'value?': 'string',
          }),
        ).array(),
        'order?': type(type({ 'direction?': "'asc' | 'desc'", 'name?': 'string' })).array(),
      }),
    )
    .output(type(RuleSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdRules: t.procedure
    .input(
      type({
        appId: 'number.integer',
        'conditions?': type(type('string[]').describe('[property, comparator, value]'))
          .array()
          .describe('[ [property, comparator, value], ... ]'),
        'on_event?': 'string',
        'parameter?': 'string',
        'value?': 'string',
        'priority?': 'number.integer',
      }),
    )
    .output(RuleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdRulesExecuteOn: t.procedure
    .input(type({ appId: 'number.integer', 'model?': 'string' }))
    .output(RuleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdRulesId: t.procedure
    .input(type({ appId: 'number.integer', id: 'number.integer' }))
    .output(RuleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdRulesId: t.procedure
    .input(
      type({
        appId: 'number.integer',
        id: 'number.integer',
        'conditions?': type(type('string[]').describe('[property, comparator, value]'))
          .array()
          .describe('[ [property, comparator, value], ... ]'),
        'on_event?': 'string',
        'parameter?': 'string',
        'value?': 'string',
        'priority?': 'number.integer',
      }),
    )
    .output(RuleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAppsAppIdRulesId: t.procedure
    .input(type({ appId: 'number.integer', id: 'number.integer' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdSalesdocumentmodels: t.procedure
    .input(
      type({
        appId: 'number.integer',
        'offset?': 'number.integer >= 0',
        'limit?': 'number.integer >= 1 & number.integer <= 10000',
        'search?': 'string',
        'filters?': type(
          type({
            'comparator?': "'=' | '<' | '>' | '<=' | '>=' | '!=' | 'LIKE' | 'IN' | 'REGEX'",
            'name?': 'string',
            'value?': 'string',
          }),
        ).array(),
        'order?': type(type({ 'direction?': "'asc' | 'desc'", 'name?': 'string' })).array(),
      }),
    )
    .output(type(SalesDocumentModelSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdSalesdocumentmodels: t.procedure
    .input(
      type({
        appId: 'number.integer',
        'name?': 'string',
        'title?': 'string',
        'content?': type(SalesLineSchema).array(),
        'columns?': type({
          'amount?': 'string',
          'designation?': 'string',
          'discount?': 'string',
          'due?': 'string',
          'info_total_quantity?': 'string',
          'quantity?': 'string',
          'quantity_name?': 'string',
          'subtotal?': 'string',
          'vat_percent?': 'string',
        }),
      }),
    )
    .output(SalesDocumentModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdSalesdocumentmodelsId: t.procedure
    .input(type({ appId: 'number.integer', id: 'number.integer' }))
    .output(SalesDocumentModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdSalesdocumentmodelsId: t.procedure
    .input(
      type({
        appId: 'number.integer',
        id: 'number.integer',
        'name?': 'string',
        'title?': 'string',
        'content?': type(SalesLineSchema).array(),
        'columns?': type({
          'amount?': 'string',
          'designation?': 'string',
          'discount?': 'string',
          'due?': 'string',
          'info_total_quantity?': 'string',
          'quantity?': 'string',
          'quantity_name?': 'string',
          'subtotal?': 'string',
          'vat_percent?': 'string',
        }),
      }),
    )
    .output(SalesDocumentModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAppsAppIdSalesdocumentmodelsId: t.procedure
    .input(type({ appId: 'number.integer', id: 'number.integer' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdSepamandates: t.procedure
    .input(
      type({
        appId: 'number.integer',
        'offset?': 'number.integer >= 0',
        'limit?': 'number.integer >= 1 & number.integer <= 10000',
        'search?': 'string',
        'filters?': type(
          type({
            'comparator?': "'=' | '<' | '>' | '<=' | '>=' | '!=' | 'LIKE' | 'IN' | 'REGEX'",
            'name?': 'string',
            'value?': 'string',
          }),
        ).array(),
        'order?': type(type({ 'direction?': "'asc' | 'desc'", 'name?': 'string' })).array(),
      }),
    )
    .output(type(SEPAMandateSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdSepamandates: t.procedure
    .input(
      type({
        appId: 'number.integer',
        'customer_organization_id?': 'number.integer',
        'customer_person_id?': 'number.integer',
        'old_mandate_id?': 'number.integer',
        mandate_id: 'string',
        signed_at: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'electronic_signature?': 'string',
        'customer_name?': 'string',
        iban: 'string',
        bic: 'string',
        'is_first?': 'boolean',
      }),
    )
    .output(SEPAMandateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdSepamandatesCredittransfer: t.procedure
    .input(type({ appId: 'number.integer', ids: 'number.integer[]' }))
    .output(type({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdSepamandatesCredittransfer: t.procedure
    .input(
      type({
        appId: 'number.integer',
        ids: 'number.integer[]',
        'amounts?': 'number.integer[]',
        'debtor_name?': 'string',
        'debtor_iban?': 'string',
        'debtor_bic?': 'string',
        'btchBookg?': 'number.integer',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdSepamandatesDirectdebit: t.procedure
    .input(type({ appId: 'number.integer', invoices_ids: 'number.integer[]' }))
    .output(type({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdSepamandatesDirectdebit: t.procedure
    .input(
      type({
        appId: 'number.integer',
        invoices_ids: 'number.integer[]',
        'amounts?': 'number.integer[]',
        'creditor_name?': 'string',
        'creditor_iban?': 'string',
        'creditor_bic?': 'string',
        'creditor_ics?': 'string',
        'date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdSepamandatesId: t.procedure
    .input(type({ appId: 'number.integer', id: 'number.integer' }))
    .output(SEPAMandateSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdSepamandatesId: t.procedure
    .input(
      type({
        appId: 'number.integer',
        id: 'number.integer',
        'customer_organization_id?': 'number.integer',
        'customer_person_id?': 'number.integer',
        'old_mandate_id?': 'number.integer',
        'mandate_id?': 'string',
        'signed_at?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'electronic_signature?': 'string',
        'customer_name?': 'string',
        'iban?': 'string',
        'bic?': 'string',
        'is_first?': 'boolean',
      }),
    )
    .output(SEPAMandateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAppsAppIdSepamandatesId: t.procedure
    .input(type({ appId: 'number.integer', id: 'number.integer' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdServicesStripeWebhook: t.procedure
    .input(type({ appId: 'number.integer' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdServicesStripeWebhook: t.procedure
    .input(type({ appId: 'number.integer' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdServicesYousignWebhook: t.procedure
    .input(type({ appId: 'number.integer' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdSettings: t.procedure
    .input(type({ appId: 'number.integer', 'key?': 'string' }))
    .output(type({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdSettings: t.procedure
    .input(
      type({
        appId: 'number.integer',
        'settings?': type({ '[string]': 'string' }),
        'key?': 'string',
        'value?': 'string',
      }),
    )
    .output(ApiResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdSignature: t.procedure
    .input(
      type({
        appId: 'number.integer',
        documentId: 'number.integer',
        email: 'string',
        firstname: 'string',
        lastname: 'string',
        phone: 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdStatisticsChartsType: t.procedure
    .input(
      type({
        appId: 'number.integer',
        type: 'string',
        'count?': 'number.integer',
        'period?': "'hourly' | 'daily' | 'weekly' | 'monthly' | 'quarterly' | 'yearly'",
        'start_at?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'object?': "'invoice' | 'quote' | 'purchase' | 'transaction' | 'payment' | 'relationship'",
        'object_property?': 'string',
        'calcul?': "'sum' | 'avg' | 'count'",
        'methods?': type(type('string[]').describe('[object_property, calcul]')).array(),
        'object_date_property?': 'string',
        'group_by?': 'string[]',
        'group_by_object_name?': 'string',
        'exclude_keys?': 'number.integer[]',
        'search?': 'string',
        'filters?': type({}),
        'show_details?': 'boolean',
      }),
    )
    .output(type(type({})).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdStatisticsTimetablePurchases: t.procedure
    .input(
      type({
        appId: 'number.integer',
        'detailed?': 'boolean',
        'groups?': type(
          type('number.integer[]').describe(
            'Interval like [x, y] where x, y are a number of days between today. Example, to have all invoices overdue by more than 30 days but less than 60 : [-60, -30]',
          ),
        )
          .array()
          .describe('Array of intervals in days count'),
      }),
    )
    .output(
      type(
        type({
          'balance?': 'number.integer',
          'count?': 'number.integer',
          'data?': type(PurchaseSchema).array(),
          'interval?': type(
            type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).array(),
        }),
      ).array(),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdStatisticsTimetableSales: t.procedure
    .input(
      type({
        appId: 'number.integer',
        'detailed?': 'boolean',
        'groups?': type(
          type('number.integer[]').describe(
            'Interval like [x, y] where x, y are a number of days between today. Example, to have all invoices overdue by more than 30 days but less than 60 : [-60, -30]',
          ),
        )
          .array()
          .describe('Array of intervals in days count'),
      }),
    )
    .output(
      type(
        type({
          'balance?': 'number.integer',
          'count?': 'number.integer',
          'data?': type(InvoiceSchema).array(),
          'interval?': type(
            type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).array(),
        }),
      ).array(),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdStatisticsVat: t.procedure
    .input(
      type({
        appId: 'number.integer',
        'detailed?': 'boolean',
        'start_at?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'period?': "'monthly' | 'quarterly' | 'half-yearly' | 'yearly'",
        'end_at?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      }),
    )
    .output(type({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdSubscriptionAnchordate: t.procedure
    .input(type({ appId: 'number.integer' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdSubscriptionCheckoutAddSource: t.procedure
    .input(type({ appId: 'number.integer' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdSubscriptionCoupon: t.procedure
    .input(type({ appId: 'number.integer', code: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdSubscriptionExtendTrial: t.procedure
    .input(type({ appId: 'number.integer' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdSubscriptionExtraStripePlan: t.procedure
    .input(type({ appId: 'number.integer', stripe_plan: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdSubscriptionPayAll: t.procedure
    .input(type({ appId: 'number.integer' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdSubscriptionPlan: t.procedure
    .input(type({ appId: 'number.integer' }))
    .output(type({ 'extras?': 'string[]', 'plans?': 'string[]' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAppsAppIdSubscriptionPlan: t.procedure
    .input(type({ appId: 'number.integer' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdSubscriptionPlans: t.procedure
    .input(type({ appId: 'number.integer' }))
    .output(type({ 'extras?': 'string[]', 'plans?': 'string[]' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdSubscriptionPlansStripePlan: t.procedure
    .input(
      type({ appId: 'number.integer', stripe_plan: 'string', 'stripe_coupon?': 'string | null' }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdSubscriptionPlansStripePlan: t.procedure
    .input(
      type({
        appId: 'number.integer',
        stripe_plan: 'string',
        'stripe_source?': 'string | null',
        'stripe_coupon?': 'string | null',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdSubscriptionPlansStripePlanCheckout: t.procedure
    .input(
      type({ appId: 'number.integer', stripe_plan: 'string', 'stripe_coupon?': 'string | null' }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdSubscriptionSource: t.procedure
    .input(type({ appId: 'number.integer', stripe_source: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAppsAppIdSubscriptionSource: t.procedure
    .input(type({ appId: 'number.integer', stripe_source: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdSubscriptionSourceDefault: t.procedure
    .input(type({ appId: 'number.integer', stripe_source: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdTags: t.procedure
    .input(
      type({ appId: 'number.integer', 'object?': "'invoice' | 'quote' | 'purchase' | 'product'" }),
    )
    .output(type(type({})).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdTemplates: t.procedure.input(type({ appId: 'number.integer' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postAppsAppIdTemplates: t.procedure.input(type({ appId: 'number.integer' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postAppsAppIdTemplatesBatch: t.procedure
    .input(type({ appId: 'number.integer', data: 'unknown[]' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdTemplatesDefault: t.procedure.input(type({ appId: 'number.integer' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getAppsAppIdTemplatesId: t.procedure
    .input(type({ appId: 'number.integer', id: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdTemplatesId: t.procedure
    .input(type({ appId: 'number.integer', id: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdTransactions: t.procedure
    .input(
      type({
        appId: 'number.integer',
        'offset?': 'number.integer >= 0',
        'limit?': 'number.integer >= 1 & number.integer <= 10000',
        'search?': 'string',
        'filters?': type(
          type({
            'comparator?': "'=' | '<' | '>' | '<=' | '>=' | '!=' | 'LIKE' | 'IN' | 'REGEX'",
            'name?': 'string',
            'value?': 'string',
          }),
        ).array(),
        'order?': type(type({ 'direction?': "'asc' | 'desc'", 'name?': 'string' })).array(),
      }),
    )
    .output(type(TransactionSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdTransactions: t.procedure
    .input(
      type({
        appId: 'number.integer',
        'contact_organization_id?': 'number.integer',
        'contact_person_id?': 'number.integer',
        'account_id?': 'number.integer',
        cashflow_source_id: 'number.integer',
        'contact_name?': 'string',
        amount: 'number.integer',
        'method?':
          "'check' | 'transfer' | 'cash' | 'creditcard' | 'automatic_debit' | 'creditnote'",
        received_at: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'label?': 'string',
        'details?': 'string',
      }),
    )
    .output(TransactionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdTransactionsBatch: t.procedure
    .input(type({ appId: 'number.integer', data: type(TransactionSchema).array() }))
    .output(TransactionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdTransactionsId: t.procedure
    .input(type({ appId: 'number.integer', id: 'number.integer' }))
    .output(TransactionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdTransactionsId: t.procedure
    .input(
      type({
        appId: 'number.integer',
        id: 'number.integer',
        'contact_organization_id?': 'number.integer',
        'contact_person_id?': 'number.integer',
        'account_id?': 'number.integer',
        'cashflow_source_id?': 'number.integer',
        'contact_name?': 'string',
        'amount?': 'number.integer',
        'method?':
          "'check' | 'transfer' | 'cash' | 'creditcard' | 'automatic_debit' | 'creditnote'",
        'received_at?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'label?': 'string',
        'details?': 'string',
      }),
    )
    .output(TransactionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAppsAppIdTransactionsId: t.procedure
    .input(type({ appId: 'number.integer', id: 'number.integer' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdTransactionsIdAttach: t.procedure
    .input(type({ appId: 'number.integer', id: 'number.integer', 'file?': 'File' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAppsAppIdTransactionsIdAttach: t.procedure
    .input(type({ appId: 'number.integer', id: 'number.integer', 'file_id?': 'number.integer' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdUrssafAuth: t.procedure
    .input(type({ appId: 'number.integer', client_id: 'string', client_secret: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdUrssafPayment: t.procedure
    .input(type({ appId: 'number.integer', invoices_ids: 'number.integer[]' }))
    .output(type({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdUrssafPayment: t.procedure.input(type({ appId: 'number.integer' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getAppsAppIdUrssafPreview: t.procedure
    .input(
      type({
        appId: 'number.integer',
        type: "'invoice' | 'quote' | 'contact'",
        ids: 'number.integer[]',
      }),
    )
    .output(type({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdUrssafRegisterCustomer: t.procedure
    .input(type({ appId: 'number.integer' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
