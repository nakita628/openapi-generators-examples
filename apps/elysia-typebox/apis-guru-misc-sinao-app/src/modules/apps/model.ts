import { t, type UnwrapSchema } from 'elysia'
import {
  AccessInvitationSchema,
  AccountSchema,
  AccountCategorySchema,
  AppSchema,
  AttachmentSchema,
  BankDetailsSchema,
  CashflowSourceSchema,
  ContactOrganizationSchema,
  ContactPersonSchema,
  ExportEntitySchema,
  InvoiceSchema,
  OrganizationIdentitySchema,
  PaymentSchema,
  PersonIdentitySchema,
  PolicyProfileSchema,
  ProductSchema,
  ProductCategorySchema,
  ProductStockSchema,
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
  TransactionSchema,
} from '../../components/schemas'

export const AppsModel = {
  appListQuery: t.Object({
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 10000, default: 10 })),
    search: t.Optional(t.String()),
    filters: t.Optional(
      t.Array(
        t.Object({
          comparator: t.Optional(
            t.UnionEnum(['=', '<', '>', '<=', '>=', '!=', 'LIKE', 'IN', 'REGEX'], {
              default: undefined,
            }),
          ),
          name: t.Optional(t.String()),
          value: t.Optional(t.String()),
        }),
      ),
    ),
    order: t.Optional(
      t.Array(
        t.Object({
          direction: t.Optional(t.UnionEnum(['asc', 'desc'], { default: undefined })),
          name: t.Optional(t.String()),
        }),
      ),
    ),
  }),
  appListResponse200: t.Array(AppSchema),
  appCreateQuery: t.Object({ organization_name: t.String({ pattern: '/^.*[a-z]+.*$/i' }) }),
  appPoliciesRegistrationGetParams: t.Object({ accessToken: t.String() }),
  appPoliciesRegistrationDeleteParams: t.Object({ accessToken: t.String() }),
  appPoliciesRegistrationRegisterParams: t.Object({ accessToken: t.String() }),
  appPoliciesRegistrationRegisterQuery: t.Object({
    password: t.String(),
    firstname: t.Optional(t.String()),
    lastname: t.Optional(t.String()),
    cgu: t.Boolean(),
  }),
  appGetParams: t.Object({ appId: t.Integer({ maximum: 9007199254740991 }) }),
  appPoliciesListParams: t.Object({ appId: t.Integer({ maximum: 9007199254740991 }) }),
  appPoliciesListQuery: t.Object({
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 10000, default: 10 })),
    search: t.Optional(t.String()),
    filters: t.Optional(
      t.Array(
        t.Object({
          comparator: t.Optional(
            t.UnionEnum(['=', '<', '>', '<=', '>=', '!=', 'LIKE', 'IN', 'REGEX'], {
              default: undefined,
            }),
          ),
          name: t.Optional(t.String()),
          value: t.Optional(t.String()),
        }),
      ),
    ),
    order: t.Optional(
      t.Array(
        t.Object({
          direction: t.Optional(t.UnionEnum(['asc', 'desc'], { default: undefined })),
          name: t.Optional(t.String()),
        }),
      ),
    ),
  }),
  appPoliciesListResponse200: t.Array(PolicyProfileSchema),
  appPoliciesInvitationsListParams: t.Object({ appId: t.Integer({ maximum: 9007199254740991 }) }),
  appPoliciesInvitationsListQuery: t.Object({
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 10000, default: 10 })),
    search: t.Optional(t.String()),
    filters: t.Optional(
      t.Array(
        t.Object({
          comparator: t.Optional(
            t.UnionEnum(['=', '<', '>', '<=', '>=', '!=', 'LIKE', 'IN', 'REGEX'], {
              default: undefined,
            }),
          ),
          name: t.Optional(t.String()),
          value: t.Optional(t.String()),
        }),
      ),
    ),
    order: t.Optional(
      t.Array(
        t.Object({
          direction: t.Optional(t.UnionEnum(['asc', 'desc'], { default: undefined })),
          name: t.Optional(t.String()),
        }),
      ),
    ),
  }),
  appPoliciesInvitationsListResponse200: t.Array(AccessInvitationSchema),
  appPoliciesInvitationsCreateParams: t.Object({ appId: t.Integer({ maximum: 9007199254740991 }) }),
  appPoliciesInvitationsCreateQuery: t.Object({
    email: t.String(),
    policy_profile_id: t.Integer({ minimum: 0, maximum: 9007199254740991 }),
    firstname: t.Optional(t.String()),
    lastname: t.Optional(t.String()),
    civility: t.Optional(t.String()),
    password: t.Optional(t.String()),
  }),
  appPoliciesInvitationsDeleteParams: t.Object({
    appId: t.Integer({ maximum: 9007199254740991 }),
    id: t.Integer({ maximum: 9007199254740991 }),
  }),
  appPoliciesProfilesListParams: t.Object({ appId: t.Integer({ maximum: 9007199254740991 }) }),
  appPoliciesProfilesListResponse200: t.Array(PolicyProfileSchema),
  appPoliciesGetParams: t.Object({
    appId: t.Integer({ maximum: 9007199254740991 }),
    userId: t.String(),
  }),
  appPoliciesUpdateParams: t.Object({
    appId: t.Integer({ maximum: 9007199254740991 }),
    userId: t.String(),
  }),
  appPoliciesUpdateQuery: t.Object({
    policy_profile_id: t.Integer({ minimum: 0, maximum: 9007199254740991 }),
  }),
  appPoliciesDeleteParams: t.Object({
    appId: t.Integer({ maximum: 9007199254740991 }),
    userId: t.String(),
  }),
  appAccountingCategoriesListParams: t.Object({ appId: t.Integer({ maximum: 9007199254740991 }) }),
  appAccountingCategoriesListQuery: t.Object({
    offset: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991 })),
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 10000, default: 10 })),
    search: t.Optional(t.String()),
    filters: t.Optional(
      t.Array(
        t.Object({
          comparator: t.Optional(
            t.UnionEnum(['=', '<', '>', '<=', '>=', '!=', 'LIKE', 'IN', 'REGEX'], {
              default: undefined,
            }),
          ),
          name: t.Optional(t.String()),
          value: t.Optional(t.String()),
        }),
      ),
    ),
    order: t.Optional(
      t.Array(
        t.Object({
          direction: t.Optional(t.UnionEnum(['asc', 'desc'], { default: undefined })),
          name: t.Optional(t.String()),
        }),
      ),
    ),
  }),
  appAccountingCategoriesListResponse200: t.Array(AccountCategorySchema),
  appAccountingCategoriesCreateParams: t.Object({
    appId: t.Integer({ maximum: 9007199254740991 }),
  }),
  appAccountingCategoriesCreateQuery: t.Object({
    name: t.Optional(t.String()),
    description: t.Optional(t.String()),
    type: t.Optional(t.String()),
  }),
  appAccountingCategoriesGetParams: t.Object({
    appId: t.Integer({ maximum: 9007199254740991 }),
    id: t.Integer({ maximum: 9007199254740991 }),
  }),
  appAccountingCategoriesUpdateParams: t.Object({
    appId: t.Integer({ maximum: 9007199254740991 }),
    id: t.Integer({ maximum: 9007199254740991 }),
  }),
  appAccountingCategoriesUpdateQuery: t.Object({
    name: t.Optional(t.String()),
    description: t.Optional(t.String()),
    type: t.Optional(t.String()),
  }),
  appAccountingCategoriesDeleteParams: t.Object({
    appId: t.Integer({ maximum: 9007199254740991 }),
    id: t.Integer({ maximum: 9007199254740991 }),
  }),
  appAccountingEntriesListParams: t.Object({ appId: t.Integer({ maximum: 9007199254740991 }) }),
  appAccountingEntriesListQuery: t.Object({
    offset: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991 })),
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 10000, default: 10 })),
    search: t.Optional(t.String()),
    filters: t.Optional(
      t.Array(
        t.Object({
          comparator: t.Optional(
            t.UnionEnum(['=', '<', '>', '<=', '>=', '!=', 'LIKE', 'IN', 'REGEX'], {
              default: undefined,
            }),
          ),
          name: t.Optional(t.String()),
          value: t.Optional(t.String()),
        }),
      ),
    ),
    order: t.Optional(
      t.Array(
        t.Object({
          direction: t.Optional(t.UnionEnum(['asc', 'desc'], { default: undefined })),
          name: t.Optional(t.String()),
        }),
      ),
    ),
  }),
  appAccountingEntriesListResponse200: t.Array(AccountSchema),
  appAccountingAccountsListParams: t.Object({ appId: t.Integer({ maximum: 9007199254740991 }) }),
  appAccountingAccountsListQuery: t.Object({
    offset: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991 })),
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 10000, default: 10 })),
    search: t.Optional(t.String()),
    filters: t.Optional(
      t.Array(
        t.Object({
          comparator: t.Optional(
            t.UnionEnum(['=', '<', '>', '<=', '>=', '!=', 'LIKE', 'IN', 'REGEX'], {
              default: undefined,
            }),
          ),
          name: t.Optional(t.String()),
          value: t.Optional(t.String()),
        }),
      ),
    ),
    order: t.Optional(
      t.Array(
        t.Object({
          direction: t.Optional(t.UnionEnum(['asc', 'desc'], { default: undefined })),
          name: t.Optional(t.String()),
        }),
      ),
    ),
  }),
  appAccountingAccountsListResponse200: t.Array(AccountSchema),
  appAccountingAccountsCreateParams: t.Object({ appId: t.Integer({ maximum: 9007199254740991 }) }),
  appAccountingAccountsCreateQuery: t.Object({
    journalcode: t.Optional(t.String()),
    name: t.Optional(t.String()),
    description: t.Optional(t.String()),
    keywords: t.Optional(t.String()),
    accounting_number: t.Optional(t.String()),
    is_cashflow: t.Optional(t.Boolean()),
    is_sales: t.Optional(t.Boolean()),
    is_purchase: t.Optional(t.Boolean()),
  }),
  appAccountingAccountsBatchParams: t.Object({ appId: t.Integer({ maximum: 9007199254740991 }) }),
  appAccountingAccountsBatchQuery: t.Object({ data: t.Array(AccountSchema) }),
  appAccountingAccountsGetParams: t.Object({
    appId: t.Integer({ maximum: 9007199254740991 }),
    id: t.Integer({ maximum: 9007199254740991 }),
  }),
  appAccountingAccountsUpdateParams: t.Object({
    appId: t.Integer({ maximum: 9007199254740991 }),
    id: t.Integer({ maximum: 9007199254740991 }),
  }),
  appAccountingAccountsUpdateQuery: t.Object({
    journalcode: t.Optional(t.String()),
    name: t.Optional(t.String()),
    description: t.Optional(t.String()),
    keywords: t.Optional(t.String()),
    accounting_number: t.Optional(t.String()),
    is_cashflow: t.Optional(t.Boolean()),
    is_sales: t.Optional(t.Boolean()),
    is_purchase: t.Optional(t.Boolean()),
  }),
  appAccountingAccountsDeleteParams: t.Object({
    appId: t.Integer({ maximum: 9007199254740991 }),
    id: t.Integer({ maximum: 9007199254740991 }),
  }),
  appApikeysListParams: t.Object({ appId: t.Integer({ maximum: 9007199254740991 }) }),
  appApikeysListQuery: t.Object({
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 10000, default: 10 })),
    search: t.Optional(t.String()),
    filters: t.Optional(
      t.Array(
        t.Object({
          comparator: t.Optional(
            t.UnionEnum(['=', '<', '>', '<=', '>=', '!=', 'LIKE', 'IN', 'REGEX'], {
              default: undefined,
            }),
          ),
          name: t.Optional(t.String()),
          value: t.Optional(t.String()),
        }),
      ),
    ),
    order: t.Optional(
      t.Array(
        t.Object({
          direction: t.Optional(t.UnionEnum(['asc', 'desc'], { default: undefined })),
          name: t.Optional(t.String()),
        }),
      ),
    ),
  }),
  appApikeysListResponse200: t.Object({}),
  appApikeysCreateParams: t.Object({ appId: t.Integer({ maximum: 9007199254740991 }) }),
  appApikeysCreateQuery: t.Object({
    name: t.String(),
    api_partner_id: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
  }),
  appApikeysDeleteParams: t.Object({
    appId: t.Integer({ maximum: 9007199254740991 }),
    id: t.String(),
  }),
  appApipartnersListParams: t.Object({ appId: t.Integer({ maximum: 9007199254740991 }) }),
  appApipartnersListQuery: t.Object({
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 10000, default: 10 })),
    search: t.Optional(t.String()),
    filters: t.Optional(
      t.Array(
        t.Object({
          comparator: t.Optional(
            t.UnionEnum(['=', '<', '>', '<=', '>=', '!=', 'LIKE', 'IN', 'REGEX'], {
              default: undefined,
            }),
          ),
          name: t.Optional(t.String()),
          value: t.Optional(t.String()),
        }),
      ),
    ),
    order: t.Optional(
      t.Array(
        t.Object({
          direction: t.Optional(t.UnionEnum(['asc', 'desc'], { default: undefined })),
          name: t.Optional(t.String()),
        }),
      ),
    ),
  }),
  appApipartnersListResponse200: t.Object({}),
  appAttachmentsListParams: t.Object({ appId: t.Integer({ maximum: 9007199254740991 }) }),
  appAttachmentsListQuery: t.Object({
    offset: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991 })),
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 10000, default: 10 })),
    search: t.Optional(t.String()),
    filters: t.Optional(
      t.Array(
        t.Object({
          comparator: t.Optional(
            t.UnionEnum(['=', '<', '>', '<=', '>=', '!=', 'LIKE', 'IN', 'REGEX'], {
              default: undefined,
            }),
          ),
          name: t.Optional(t.String()),
          value: t.Optional(t.String()),
        }),
      ),
    ),
    order: t.Optional(
      t.Array(
        t.Object({
          direction: t.Optional(t.UnionEnum(['asc', 'desc'], { default: undefined })),
          name: t.Optional(t.String()),
        }),
      ),
    ),
  }),
  appAttachmentsListResponse200: t.Array(AttachmentSchema),
  appSapAttestationsGenerateSapAttestationsParams: t.Object({
    appId: t.Integer({ maximum: 9007199254740991 }),
  }),
  appAttachmentsCreateParams: t.Object({ appId: t.Integer({ maximum: 9007199254740991 }) }),
  appAttachmentsCreateQuery: t.Object({
    type: t.UnionEnum(['none', 'purchase', 'invoice', 'quote', 'transaction', 'relationship'], {
      default: undefined,
    }),
    attachable_id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    file: t.Optional(t.File()),
  }),
  appAttachmentsDownloadParams: t.Object({ appId: t.Integer({ maximum: 9007199254740991 }) }),
  appAttachmentsDownloadQuery: t.Object({ ids: t.String(), type: t.Literal('sap') }),
  appSapAttestationsDownloadParams: t.Object({ appId: t.Integer({ maximum: 9007199254740991 }) }),
  appSapAttestationsDownloadQuery: t.Object({ ids: t.String(), type: t.Literal('sap') }),
  appAttachmentsGetParams: t.Object({
    appId: t.Integer({ maximum: 9007199254740991 }),
    id: t.Integer({ maximum: 9007199254740991 }),
  }),
  appAttachmentsDeleteParams: t.Object({
    appId: t.Integer({ maximum: 9007199254740991 }),
    id: t.Integer({ maximum: 9007199254740991 }),
  }),
  appAttachmentsRedirectToPublicUrlParams: t.Object({
    appId: t.Integer({ maximum: 9007199254740991 }),
    id: t.Integer({ maximum: 9007199254740991 }),
  }),
  appAttachmentsRedirectToPublicUrlQuery: t.Object({
    random: t.Integer({ maximum: 9007199254740991 }),
  }),
  appDocumentsSalesBankdetailsListParams: t.Object({
    appId: t.Integer({ maximum: 9007199254740991 }),
  }),
  appDocumentsSalesBankdetailsListQuery: t.Object({
    offset: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991 })),
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 10000, default: 10 })),
    search: t.Optional(t.String()),
    filters: t.Optional(
      t.Array(
        t.Object({
          comparator: t.Optional(
            t.UnionEnum(['=', '<', '>', '<=', '>=', '!=', 'LIKE', 'IN', 'REGEX'], {
              default: undefined,
            }),
          ),
          name: t.Optional(t.String()),
          value: t.Optional(t.String()),
        }),
      ),
    ),
    order: t.Optional(
      t.Array(
        t.Object({
          direction: t.Optional(t.UnionEnum(['asc', 'desc'], { default: undefined })),
          name: t.Optional(t.String()),
        }),
      ),
    ),
  }),
  appDocumentsSalesBankdetailsListResponse200: t.Array(BankDetailsSchema),
  appDocumentsSalesBankdetailsCreateParams: t.Object({
    appId: t.Integer({ maximum: 9007199254740991 }),
  }),
  appDocumentsSalesBankdetailsCreateQuery: t.Object({
    name: t.Optional(t.String()),
    iban: t.Optional(t.String()),
    bic: t.Optional(t.String()),
  }),
  appDocumentsSalesBankdetailsGetParams: t.Object({
    appId: t.Integer({ maximum: 9007199254740991 }),
    id: t.Integer({ maximum: 9007199254740991 }),
  }),
  appDocumentsSalesBankdetailsUpdateParams: t.Object({
    appId: t.Integer({ maximum: 9007199254740991 }),
    id: t.Integer({ maximum: 9007199254740991 }),
  }),
  appDocumentsSalesBankdetailsUpdateQuery: t.Object({
    name: t.Optional(t.String()),
    iban: t.Optional(t.String()),
    bic: t.Optional(t.String()),
  }),
  appDocumentsSalesBankdetailsDeleteParams: t.Object({
    appId: t.Integer({ maximum: 9007199254740991 }),
    id: t.Integer({ maximum: 9007199254740991 }),
  }),
  appCashflowBanksListParams: t.Object({ appId: t.Integer({ maximum: 9007199254740991 }) }),
  appCashflowBanksListResponse200: t.Object({}),
  appCashflowBanksDeleteParams: t.Object({ appId: t.Integer({ maximum: 9007199254740991 }) }),
  appCashflowBanksDeleteQuery: t.Object({ item_id: t.Integer({ maximum: 9007199254740991 }) }),
  appCashflowBanksDeleteResponse200: t.Object({}),
  appCashflowBanksConnectParams: t.Object({ appId: t.Integer({ maximum: 9007199254740991 }) }),
  appCashflowBanksConnectResponse200: t.Object({ url: t.Optional(t.String({ format: 'uri' })) }),
  appCashflowBanksSynchronizeParams: t.Object({ appId: t.Integer({ maximum: 9007199254740991 }) }),
  appCashflowBanksSynchronizeQuery: t.Object({
    id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    is_incremential: t.Optional(t.Boolean()),
  }),
  appCashflowBanksUrlEditParams: t.Object({
    appId: t.Integer({ maximum: 9007199254740991 }),
    id: t.Integer({ maximum: 9007199254740991 }),
  }),
  appCashflowBanksUrlEditResponse200: t.Object({ url: t.Optional(t.String({ format: 'uri' })) }),
  appCashflowBanksUrlSyncParams: t.Object({
    appId: t.Integer({ maximum: 9007199254740991 }),
    id: t.Integer({ maximum: 9007199254740991 }),
  }),
  appCashflowBanksUrlSyncResponse200: t.Object({ url: t.Optional(t.String({ format: 'uri' })) }),
  appCashflowBanksUrlValidateParams: t.Object({
    appId: t.Integer({ maximum: 9007199254740991 }),
    id: t.Integer({ maximum: 9007199254740991 }),
  }),
  appCashflowBanksUrlValidateResponse200: t.Object({
    url: t.Optional(t.String({ format: 'uri' })),
  }),
  appCashflowBanksSelectAccountsParams: t.Object({
    appId: t.Integer({ maximum: 9007199254740991 }),
    id: t.Integer({ maximum: 9007199254740991 }),
  }),
  appCashflowBanksSelectAccountsQuery: t.Object({
    bank_account_ids: t.Optional(
      t.Union([t.Array(t.Integer({ maximum: 9007199254740991 })), t.Null()]),
    ),
  }),
  appCashflowCashflowsourcesListParams: t.Object({
    appId: t.Integer({ maximum: 9007199254740991 }),
  }),
  appCashflowCashflowsourcesListQuery: t.Object({
    offset: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991 })),
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 10000, default: 10 })),
    search: t.Optional(t.String()),
    filters: t.Optional(
      t.Array(
        t.Object({
          comparator: t.Optional(
            t.UnionEnum(['=', '<', '>', '<=', '>=', '!=', 'LIKE', 'IN', 'REGEX'], {
              default: undefined,
            }),
          ),
          name: t.Optional(t.String()),
          value: t.Optional(t.String()),
        }),
      ),
    ),
    order: t.Optional(
      t.Array(
        t.Object({
          direction: t.Optional(t.UnionEnum(['asc', 'desc'], { default: undefined })),
          name: t.Optional(t.String()),
        }),
      ),
    ),
  }),
  appCashflowCashflowsourcesListResponse200: t.Array(CashflowSourceSchema),
  appCashflowCashflowsourcesCreateParams: t.Object({
    appId: t.Integer({ maximum: 9007199254740991 }),
  }),
  appCashflowCashflowsourcesCreateQuery: t.Object({
    name: t.Optional(t.String()),
    identifiant: t.Optional(t.String()),
    type: t.Optional(t.UnionEnum(['bank', 'cashdesk', 'waiting'], { default: undefined })),
    balance_amount: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    account_type: t.Optional(
      t.UnionEnum(
        [
          'checking',
          'card',
          'savings',
          'special',
          'securities',
          'loan',
          'life_insurance',
          'unknown',
          'pending',
          'share_savings_plan',
        ],
        { default: undefined },
      ),
    ),
    parent_cashflow_source_id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  appCashflowCashflowsourcesGetParams: t.Object({
    appId: t.Integer({ maximum: 9007199254740991 }),
    id: t.Integer({ maximum: 9007199254740991 }),
  }),
  appCashflowCashflowsourcesUpdateParams: t.Object({
    appId: t.Integer({ maximum: 9007199254740991 }),
    id: t.Integer({ maximum: 9007199254740991 }),
  }),
  appCashflowCashflowsourcesUpdateQuery: t.Object({
    name: t.Optional(t.String()),
    identifiant: t.Optional(t.String()),
    type: t.Optional(t.UnionEnum(['bank', 'cashdesk', 'waiting'], { default: undefined })),
    balance_amount: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    account_type: t.Optional(
      t.UnionEnum(
        [
          'checking',
          'card',
          'savings',
          'special',
          'securities',
          'loan',
          'life_insurance',
          'unknown',
          'pending',
          'share_savings_plan',
        ],
        { default: undefined },
      ),
    ),
    parent_cashflow_source_id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  appCashflowCashflowsourcesDeleteParams: t.Object({
    appId: t.Integer({ maximum: 9007199254740991 }),
    id: t.Integer({ maximum: 9007199254740991 }),
  }),
  appContactsTransformMergeParams: t.Object({ appId: t.Integer({ maximum: 9007199254740991 }) }),
  appContactsTransformMergeQuery: t.Object({
    contacts: t.Union([
      t.Array(
        t.Object({
          id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          type: t.Optional(t.UnionEnum(['organization', 'person'], { default: undefined })),
        }),
      ),
      t.Null(),
    ]),
  }),
  appContactsEmailBatchParams: t.Object({ appId: t.Integer({ maximum: 9007199254740991 }) }),
  appContactsEmailBatchQuery: t.Object({
    from: t.Optional(t.String({ format: 'email' })),
    messages: t.Optional(
      t.Array(
        t.Object({
          content: t.Optional(t.String()),
          documents: t.Optional(
            t.Array(
              t.Object({
                id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
                type: t.Optional(
                  t.UnionEnum(['invoice', 'quote', 'attachment'], { default: undefined }),
                ),
              }),
            ),
          ),
          recipients: t.Optional(t.Array(t.String({ format: 'email' }))),
          recipients_bcc: t.Optional(t.Array(t.String({ format: 'email' }))),
          recipients_cc: t.Optional(t.Array(t.String({ format: 'email' }))),
          title: t.Optional(t.String()),
        }),
      ),
    ),
    need_copy_bcc: t.Optional(t.Boolean({ default: false })),
  }),
  appContactsEmailSendParams: t.Object({ appId: t.Integer({ maximum: 9007199254740991 }) }),
  appContactsEmailSendQuery: t.Object({
    from: t.Optional(t.String({ format: 'email' })),
    recipients: t.Array(t.String({ format: 'email' })),
    recipients_cc: t.Optional(t.Array(t.String({ format: 'email' }))),
    recipients_bcc: t.Optional(t.Array(t.String({ format: 'email' }))),
    title: t.Optional(t.String()),
    body: t.Optional(t.String()),
    documents: t.Array(
      t.Object({
        id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        type: t.Optional(t.UnionEnum(['invoice', 'quote', 'attachment'], { default: undefined })),
      }),
    ),
    need_copy_bcc: t.Optional(t.Boolean({ default: false })),
  }),
  appContactsEstablishmentsGetParams: t.Object({
    appId: t.Integer({ maximum: 9007199254740991 }),
    id: t.Integer({ maximum: 9007199254740991 }),
  }),
  appContactsEstablishmentsUpdateParams: t.Object({
    appId: t.Integer({ maximum: 9007199254740991 }),
    id: t.Integer({ maximum: 9007199254740991 }),
  }),
  appContactsEstablishmentsUpdateQuery: t.Object({
    name: t.Optional(t.String()),
    phones: t.Optional(t.Array(t.String())),
    emails: t.Optional(t.Array(t.String())),
    nic: t.Optional(t.Union([t.String({ pattern: '/^[0-9]{5}$/i' }), t.Null()])),
    place: t.Optional(
      t.ObjectString({
        administrative_area_level1: t.Optional(t.String()),
        administrative_area_level2: t.Optional(t.String()),
        administrative_area_level3: t.Optional(t.String()),
        country: t.Optional(t.String()),
        countryiso2: t.Optional(t.String()),
        formatted_address: t.Optional(
          t.String({ description: 'Address formatted for intelligent analysis by google maps' }),
        ),
        latitude: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        locality: t.Optional(t.String()),
        longitude: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        postal_code: t.Optional(t.String()),
        route: t.Optional(t.String()),
        route2: t.Optional(t.String()),
        street_number: t.Optional(t.String()),
        sublocality: t.Optional(t.String()),
      }),
    ),
  }),
  appContactsEstablishmentsDeleteParams: t.Object({
    appId: t.Integer({ maximum: 9007199254740991 }),
    id: t.Integer({ maximum: 9007199254740991 }),
  }),
  appAccountingExportListParams: t.Object({ appId: t.Integer({ maximum: 9007199254740991 }) }),
  appAccountingExportListQuery: t.Object({
    offset: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991 })),
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 10000, default: 10 })),
    search: t.Optional(t.String()),
    filters: t.Optional(
      t.Array(
        t.Object({
          comparator: t.Optional(
            t.UnionEnum(['=', '<', '>', '<=', '>=', '!=', 'LIKE', 'IN', 'REGEX'], {
              default: undefined,
            }),
          ),
          name: t.Optional(t.String()),
          value: t.Optional(t.String()),
        }),
      ),
    ),
    order: t.Optional(
      t.Array(
        t.Object({
          direction: t.Optional(t.UnionEnum(['asc', 'desc'], { default: undefined })),
          name: t.Optional(t.String()),
        }),
      ),
    ),
  }),
  appAccountingExportListResponse200: t.Array(ExportEntitySchema),
  appAccountingExportCreateParams: t.Object({ appId: t.Integer({ maximum: 9007199254740991 }) }),
  appAccountingExportCreateQuery: t.Object({ until: t.Date() }),
  appAccountingExportAcdComptaGetUuidParams: t.Object({
    appId: t.Integer({ maximum: 9007199254740991 }),
  }),
  appAccountingExportAcdComptaGetUuidResponse200: t.Object({ uuid: t.Optional(t.String()) }),
  appAccountingExportAcdComptaSetUuidParams: t.Object({
    appId: t.Integer({ maximum: 9007199254740991 }),
  }),
  appAccountingExportAcdComptaSetUuidQuery: t.Object({
    login: t.String(),
    password: t.String(),
    base: t.String({ pattern: '/^3[A-Z]{3,}$/i' }),
    cnx: t.String(),
  }),
  appAccountingExportAcdComptaSetUuidResponse200: t.Object({ uuid: t.Optional(t.String()) }),
  appAccountingExportDownloadParams: t.Object({ appId: t.Integer({ maximum: 9007199254740991 }) }),
  appAccountingExportDownloadQuery: t.Object({
    format: t.Optional(
      t.UnionEnum(['universal', 'quadra', 'fiducial', 'acd'], { default: undefined }),
    ),
    export_entities_ids: t.Optional(t.Array(t.Integer({ maximum: 9007199254740991 }))),
    start_at: t.Optional(t.Date()),
    end_at: t.Optional(t.Date()),
    since: t.Optional(t.Date()),
    since_last: t.Optional(t.Boolean()),
  }),
  appAccountingExportListByMonthsParams: t.Object({
    appId: t.Integer({ maximum: 9007199254740991 }),
  }),
  appAccountingExportListByMonthsResponse200: t.Array(ExportEntitySchema),
  appAccountingExportGetParams: t.Object({
    appId: t.Integer({ maximum: 9007199254740991 }),
    id: t.Integer({ maximum: 9007199254740991 }),
  }),
  appAccountingExportDeleteParams: t.Object({
    appId: t.Integer({ maximum: 9007199254740991 }),
    id: t.Integer({ maximum: 9007199254740991 }),
  }),
  appDocumentsSalesInvoicesListParams: t.Object({
    appId: t.Integer({ maximum: 9007199254740991 }),
  }),
  appDocumentsSalesInvoicesListQuery: t.Object({
    offset: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991 })),
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 10000, default: 10 })),
    search: t.Optional(t.String()),
    filters: t.Optional(
      t.Array(
        t.Object({
          comparator: t.Optional(
            t.UnionEnum(['=', '<', '>', '<=', '>=', '!=', 'LIKE', 'IN', 'REGEX'], {
              default: undefined,
            }),
          ),
          name: t.Optional(t.String()),
          value: t.Optional(t.String()),
        }),
      ),
    ),
    order: t.Optional(
      t.Array(
        t.Object({
          direction: t.Optional(t.UnionEnum(['asc', 'desc'], { default: undefined })),
          name: t.Optional(t.String()),
        }),
      ),
    ),
  }),
  appDocumentsSalesInvoicesListResponse200: t.Array(InvoiceSchema),
  appDocumentsSalesInvoicesCreateParams: t.Object({
    appId: t.Integer({ maximum: 9007199254740991 }),
  }),
  appDocumentsSalesInvoicesCreateQuery: t.Object({
    contact_infos: t.Optional(
      t.Union([
        t.ObjectString({
          address: t.Optional(
            t.Union([
              t.String({
                description:
                  'Customer addresss (street number and address) obtained from customer object or set manually',
              }),
              t.Null(),
            ]),
          ),
          address2: t.Optional(
            t.Union([
              t.String({
                description:
                  'Customer address subline obtained from customer object or set manually',
              }),
              t.Null(),
            ]),
          ),
          details: t.Optional(t.Union([t.String(), t.Null()])),
          id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          location: t.Optional(
            t.Union([
              t.String({
                description:
                  'Customer address location (city, postal code and country) obtained from customer object or set manually',
              }),
              t.Null(),
            ]),
          ),
          name: t.Optional(
            t.Union([
              t.String({
                description: 'Customer name obtained from customer object or set manually',
              }),
              t.Null(),
            ]),
          ),
          type: t.Optional(t.UnionEnum(['organization', 'person'], { default: undefined })),
        }),
        t.Null(),
      ]),
    ),
    third_account: t.Optional(
      t.Union([
        t.ObjectString({
          address: t.Optional(
            t.Union([
              t.String({
                description:
                  'Third account addresss (street number and address) obtained from customer object or set manually',
              }),
              t.Null(),
            ]),
          ),
          id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          location: t.Optional(
            t.Union([
              t.String({
                description:
                  'Third account address location (city, postal code and country) obtained from customer object or set manually',
              }),
              t.Null(),
            ]),
          ),
          name: t.Optional(
            t.Union([
              t.String({
                description: 'Third account name obtained from customer object or set manually',
              }),
              t.Null(),
            ]),
          ),
          type: t.Optional(t.UnionEnum(['organization', 'person'], { default: undefined })),
        }),
        t.Null(),
      ]),
    ),
    title: t.Optional(t.Union([t.String(), t.Null()])),
    content: t.Optional(t.Array(SalesLineSchema)),
    columns: t.Optional(
      t.ObjectString({
        amount: t.Optional(t.String()),
        designation: t.Optional(t.String()),
        discount: t.Optional(t.String()),
        due: t.Optional(t.String()),
        info_total_quantity: t.Optional(t.String()),
        quantity: t.Optional(t.String()),
        quantity_name: t.Optional(t.String()),
        subtotal: t.Optional(t.String()),
        vat_percent: t.Optional(t.String()),
      }),
    ),
    reference: t.Optional(t.Union([t.String(), t.Null()])),
    discount: t.Optional(
      t.ObjectString({
        amount: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        name: t.Optional(t.String()),
        percent: t.Optional(t.Integer({ maximum: 9007199254740991 })),
      }),
    ),
    currency: t.Optional(t.String()),
    legal_notice: t.Optional(t.Union([t.String(), t.Null()])),
    bank_details_id: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    vat_exemption: t.Optional(
      t.ObjectString({
        article: t.Optional(t.Union([t.String(), t.Null()])),
        exempted: t.Optional(t.Boolean({ description: 'specify if exempted or not' })),
        reason: t.Optional(
          t.Union([t.String({ description: 'example : micro for microentrepreneur' }), t.Null()]),
        ),
      }),
    ),
    tags: t.Optional(t.Union([t.Array(t.Unknown()), t.Null()])),
    metadata: t.Optional(t.Union([t.Array(t.Unknown()), t.Null()])),
    downpayments: t.Optional(
      t.Union([t.Array(t.Integer({ maximum: 9007199254740991 })), t.Null()]),
    ),
    downpayment_cash: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    avoid_of: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    delivered_at: t.Optional(t.Union([t.Date(), t.Null()])),
    payment_period: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([t.Integer({ maximum: 9007199254740991, default: 30 }), t.Null()]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    payment_methods: t.Optional(t.String({ default: 'virement bancaire, chèque' })),
    number_from_other_software: t.Optional(t.String()),
  }),
  appDocumentsSalesInvoicesBatchParams: t.Object({
    appId: t.Integer({ maximum: 9007199254740991 }),
  }),
  appDocumentsSalesInvoicesBatchQuery: t.Object({
    data: t.Array(
      t.Intersect([
        SalesDocumentContractSchema,
        t.Object({
          avoid_of: t.Optional(InvoiceSchema),
          delivered_at: t.Optional(t.Union([t.Date(), t.Null()])),
          downpayments: t.Optional(t.Array(InvoiceSchema)),
          invoice_of: t.Optional(QuoteSchema),
          paid_at: t.Optional(t.Date()),
          payment_methods: t.Optional(
            t.String({
              description: 'Accepted methods of payment for this invoice. Methods comma separated',
            }),
          ),
          payment_period: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              description: 'Days count before considere this invoice as late',
            }),
          ),
          related_recurring_invoice: t.Optional(RecurringInvoiceSchema),
          sepa_direct_debit_exported_at: t.Optional(t.Union([t.Date(), t.Null()])),
          status: t.Optional(t.UnionEnum(['draft', 'final', 'paid'], { default: undefined })),
        }),
      ]),
    ),
  }),
  appDocumentsSalesInvoicesBatchDeleteParams: t.Object({
    appId: t.Integer({ maximum: 9007199254740991 }),
  }),
  appDocumentsSalesInvoicesBatchDeleteQuery: t.Object({
    ids: t.Array(t.Integer({ maximum: 9007199254740991 })),
  }),
  appDocumentsSalesInvoicesDownloadParams: t.Object({
    appId: t.Integer({ maximum: 9007199254740991 }),
  }),
  appDocumentsSalesInvoicesDownloadQuery: t.Object({
    ids: t.Array(t.Integer({ maximum: 9007199254740991 })),
    template: t.Optional(
      t.Union([t.UnionEnum(['delivery', 'command'], { default: undefined }), t.Null()]),
    ),
  }),
  appDocumentsSalesInvoicesFreshParams: t.Object({
    appId: t.Integer({ maximum: 9007199254740991 }),
  }),
  appDocumentsSalesInvoicesFreshQuery: t.Object({
    ids: t.Array(t.Integer({ maximum: 9007199254740991 })),
  }),
  appDocumentsSalesInvoicesFreshResponse200: t.Object({}),
  appDocumentsSalesInvoicesNextnumberParams: t.Object({
    appId: t.Integer({ maximum: 9007199254740991 }),
  }),
  appDocumentsSalesInvoicesNextnumberQuery: t.Object({ written_at: t.Optional(t.Date()) }),
  appDocumentsSalesInvoicesStatisticsParams: t.Object({
    appId: t.Integer({ maximum: 9007199254740991 }),
  }),
  appDocumentsSalesInvoicesStatisticsQuery: t.Object({
    search: t.Optional(t.String()),
    filters: t.Optional(
      t.Array(
        t.Object({
          comparator: t.Optional(
            t.UnionEnum(['=', '<', '>', '<=', '>=', '!=', 'LIKE', 'IN', 'REGEX'], {
              default: undefined,
            }),
          ),
          name: t.Optional(t.String()),
          value: t.Optional(t.String()),
        }),
      ),
    ),
  }),
  appDocumentsSalesInvoicesStatisticsResponse200: t.Object({}),
  appDocumentsSalesInvoicesGetParams: t.Object({
    appId: t.Integer({ maximum: 9007199254740991 }),
    id: t.Integer({ maximum: 9007199254740991 }),
  }),
  appDocumentsSalesInvoicesUpdateParams: t.Object({
    appId: t.Integer({ maximum: 9007199254740991 }),
    id: t.Integer({ maximum: 9007199254740991 }),
  }),
  appDocumentsSalesInvoicesUpdateQuery: t.Object({
    contact_infos: t.Optional(
      t.Union([
        t.ObjectString({
          address: t.Optional(
            t.Union([
              t.String({
                description:
                  'Customer addresss (street number and address) obtained from customer object or set manually',
              }),
              t.Null(),
            ]),
          ),
          address2: t.Optional(
            t.Union([
              t.String({
                description:
                  'Customer address subline obtained from customer object or set manually',
              }),
              t.Null(),
            ]),
          ),
          details: t.Optional(t.Union([t.String(), t.Null()])),
          id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          location: t.Optional(
            t.Union([
              t.String({
                description:
                  'Customer address location (city, postal code and country) obtained from customer object or set manually',
              }),
              t.Null(),
            ]),
          ),
          name: t.Optional(
            t.Union([
              t.String({
                description: 'Customer name obtained from customer object or set manually',
              }),
              t.Null(),
            ]),
          ),
          type: t.Optional(t.UnionEnum(['organization', 'person'], { default: undefined })),
        }),
        t.Null(),
      ]),
    ),
    third_account: t.Optional(
      t.Union([
        t.ObjectString({
          address: t.Optional(
            t.Union([
              t.String({
                description:
                  'Third account addresss (street number and address) obtained from customer object or set manually',
              }),
              t.Null(),
            ]),
          ),
          id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          location: t.Optional(
            t.Union([
              t.String({
                description:
                  'Third account address location (city, postal code and country) obtained from customer object or set manually',
              }),
              t.Null(),
            ]),
          ),
          name: t.Optional(
            t.Union([
              t.String({
                description: 'Third account name obtained from customer object or set manually',
              }),
              t.Null(),
            ]),
          ),
          type: t.Optional(t.UnionEnum(['organization', 'person'], { default: undefined })),
        }),
        t.Null(),
      ]),
    ),
    title: t.Optional(t.Union([t.String(), t.Null()])),
    content: t.Optional(t.Array(SalesLineSchema)),
    columns: t.Optional(
      t.ObjectString({
        amount: t.Optional(t.String()),
        designation: t.Optional(t.String()),
        discount: t.Optional(t.String()),
        due: t.Optional(t.String()),
        info_total_quantity: t.Optional(t.String()),
        quantity: t.Optional(t.String()),
        quantity_name: t.Optional(t.String()),
        subtotal: t.Optional(t.String()),
        vat_percent: t.Optional(t.String()),
      }),
    ),
    reference: t.Optional(t.Union([t.String(), t.Null()])),
    discount: t.Optional(
      t.ObjectString({
        amount: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        name: t.Optional(t.String()),
        percent: t.Optional(t.Integer({ maximum: 9007199254740991 })),
      }),
    ),
    currency: t.Optional(t.String()),
    legal_notice: t.Optional(t.Union([t.String(), t.Null()])),
    bank_details_id: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    vat_exemption: t.Optional(
      t.ObjectString({
        article: t.Optional(t.Union([t.String(), t.Null()])),
        exempted: t.Optional(t.Boolean({ description: 'specify if exempted or not' })),
        reason: t.Optional(
          t.Union([t.String({ description: 'example : micro for microentrepreneur' }), t.Null()]),
        ),
      }),
    ),
    tags: t.Optional(t.Union([t.Array(t.Unknown()), t.Null()])),
    metadata: t.Optional(t.Union([t.Array(t.Unknown()), t.Null()])),
    downpayments: t.Optional(
      t.Union([t.Array(t.Integer({ maximum: 9007199254740991 })), t.Null()]),
    ),
    downpayment_cash: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    avoid_of: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    delivered_at: t.Optional(t.Union([t.Date(), t.Null()])),
    payment_period: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([t.Integer({ maximum: 9007199254740991, default: 30 }), t.Null()]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    payment_methods: t.Optional(t.String({ default: 'virement bancaire, chèque' })),
  }),
  appDocumentsSalesInvoicesDeleteParams: t.Object({
    appId: t.Integer({ maximum: 9007199254740991 }),
    id: t.Integer({ maximum: 9007199254740991 }),
  }),
  appDocumentsSalesInvoicesAttachParams: t.Object({
    appId: t.Integer({ maximum: 9007199254740991 }),
    id: t.Integer({ maximum: 9007199254740991 }),
  }),
  appDocumentsSalesInvoicesAttachQuery: t.Object({ file: t.Optional(t.File()) }),
  appDocumentsSalesInvoicesDetachParams: t.Object({
    appId: t.Integer({ maximum: 9007199254740991 }),
    id: t.Integer({ maximum: 9007199254740991 }),
  }),
  appDocumentsSalesInvoicesDetachQuery: t.Object({
    file_id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  appDocumentsSalesInvoicesAvoidParams: t.Object({
    appId: t.Integer({ maximum: 9007199254740991 }),
    id: t.Integer({ maximum: 9007199254740991 }),
  }),
  appDocumentsSalesInvoicesDuplicateParams: t.Object({
    appId: t.Integer({ maximum: 9007199254740991 }),
    id: t.Integer({ maximum: 9007199254740991 }),
  }),
  appDocumentsSalesInvoicesFinalizeParams: t.Object({
    appId: t.Integer({ maximum: 9007199254740991 }),
    id: t.Integer({ maximum: 9007199254740991 }),
  }),
  appDocumentsSalesInvoicesFinalizeQuery: t.Object({ force_date: t.Optional(t.Boolean()) }),
  appDocumentsSalesInvoicesPdfParams: t.Object({
    appId: t.Integer({ maximum: 9007199254740991 }),
    id: t.Integer({ maximum: 9007199254740991 }),
  }),
  appDocumentsSalesInvoicesPdfQuery: t.Object({
    template: t.Optional(
      t.Union([t.UnionEnum(['delivery', 'command'], { default: undefined }), t.Null()]),
    ),
  }),
  appDocumentsSalesInvoicesPreviewParams: t.Object({
    appId: t.Integer({ maximum: 9007199254740991 }),
    id: t.Integer({ maximum: 9007199254740991 }),
  }),
  appDocumentsSalesInvoicesPreviewQuery: t.Object({
    template: t.Optional(t.Union([t.String(), t.Null()])),
    disable_cache: t.Optional(
      t
        .Transform(t.Union([t.Literal('null'), t.Union([t.Boolean(), t.Null()])]))
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    base64: t.Optional(
      t
        .Transform(t.Union([t.Literal('null'), t.Union([t.Boolean(), t.Null()])]))
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
  }),
  appDocumentsSalesInvoicesTagParams: t.Object({
    appId: t.Integer({ maximum: 9007199254740991 }),
    id: t.Integer({ maximum: 9007199254740991 }),
  }),
  appDocumentsSalesInvoicesTagQuery: t.Object({ tag: t.Optional(t.String()) }),
  appDocumentsSalesInvoicesUntagParams: t.Object({
    appId: t.Integer({ maximum: 9007199254740991 }),
    id: t.Integer({ maximum: 9007199254740991 }),
  }),
  appDocumentsSalesInvoicesUntagQuery: t.Object({ tag: t.Optional(t.String()) }),
  appDocumentsSalesInvoicesUpdatestatusParams: t.Object({
    appId: t.Integer({ maximum: 9007199254740991 }),
    id: t.Integer({ maximum: 9007199254740991 }),
  }),
  appDocumentsSalesInvoicesUpdatestatusQuery: t.Object({
    status: t.Optional(t.UnionEnum(['draft', 'final', 'paid'], { default: undefined })),
  }),
  appCashflowLogsautoreconciliationsListParams: t.Object({
    appId: t.Integer({ maximum: 9007199254740991 }),
  }),
  appCashflowLogsautoreconciliationsListQuery: t.Object({
    offset: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991 })),
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 10000, default: 10 })),
    search: t.Optional(t.String()),
    filters: t.Optional(
      t.Array(
        t.Object({
          comparator: t.Optional(
            t.UnionEnum(['=', '<', '>', '<=', '>=', '!=', 'LIKE', 'IN', 'REGEX'], {
              default: undefined,
            }),
          ),
          name: t.Optional(t.String()),
          value: t.Optional(t.String()),
        }),
      ),
    ),
    order: t.Optional(
      t.Array(
        t.Object({
          direction: t.Optional(t.UnionEnum(['asc', 'desc'], { default: undefined })),
          name: t.Optional(t.String()),
        }),
      ),
    ),
  }),
  appCashflowLogsautoreconciliationsStartParams: t.Object({
    appId: t.Integer({ maximum: 9007199254740991 }),
  }),
  appCashflowLogsautoreconciliationsClearParams: t.Object({
    appId: t.Integer({ maximum: 9007199254740991 }),
  }),
  appOrganizationGetParams: t.Object({ appId: t.Integer({ maximum: 9007199254740991 }) }),
  appOrganizationGetResponse200: t.Array(SinaoOrganizationSchema),
  appOrganizationUpdateParams: t.Object({ appId: t.Integer({ maximum: 9007199254740991 }) }),
  appOrganizationUpdateQuery: t.Object({
    name: t.Optional(t.String({ pattern: '/^.*[a-z]+.*$/i' })),
    billing_name: t.Optional(t.String()),
    logo: t.Optional(t.Union([t.String({ format: 'byte' }), t.String({ format: 'uri' })])),
    legal_form: t.Optional(t.String()),
    country_iso2: t.Optional(t.String()),
    founding_date: t.Optional(t.Date()),
    founding_location: t.Optional(t.String()),
    dissolution_date: t.Optional(t.Date()),
    closeaccounting_period: t.Optional(t.String()),
    national_id: t.Optional(t.String()),
    trade_directory_registration: t.Optional(t.String()),
    vat_id: t.Optional(t.Union([t.String(), t.Null()])),
    code_naf: t.Optional(t.Union([t.String({ pattern: '/^[0-9]+[a-z]$/i' }), t.Null()])),
    number_of_employees: t.Optional(t.String()),
    industry: t.Optional(t.String()),
    slogan: t.Optional(t.String()),
    rcs: t.Optional(t.String()),
    greffe: t.Optional(t.String()),
    sap_number_registration: t.Optional(
      t.Union([t.String({ pattern: '/^SAP[0-9]{9}$/i' }), t.Null()]),
    ),
    sap_activities: t.Optional(t.Union([t.String(), t.Null()])),
    sap_date_registration: t.Optional(
      t.Union([t.String({ pattern: '/^[0-9]{2}\\/[0-9]{2}\\/[0-9]{4}$/i' }), t.Null()]),
    ),
    capital: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  appContactsOrganizationsListParams: t.Object({ appId: t.Integer({ maximum: 9007199254740991 }) }),
  appContactsOrganizationsListQuery: t.Object({
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 10000, default: 10 })),
    search: t.Optional(t.String()),
    filters: t.Optional(
      t.Array(
        t.Object({
          comparator: t.Optional(
            t.UnionEnum(['=', '<', '>', '<=', '>=', '!=', 'LIKE', 'IN', 'REGEX'], {
              default: undefined,
            }),
          ),
          name: t.Optional(t.String()),
          value: t.Optional(t.String()),
        }),
      ),
    ),
    order: t.Optional(
      t.Array(
        t.Object({
          direction: t.Optional(t.UnionEnum(['asc', 'desc'], { default: undefined })),
          name: t.Optional(t.String()),
        }),
      ),
    ),
  }),
  appContactsOrganizationsListResponse200: t.Array(ContactOrganizationSchema),
  appContactsOrganizationsCreateParams: t.Object({
    appId: t.Integer({ maximum: 9007199254740991 }),
  }),
  appContactsOrganizationsCreateQuery: t.Object({
    name: t.String({ pattern: '/^.*[a-z0-9]+.*$/i' }),
    billing_name: t.Optional(t.String()),
    logo: t.Optional(t.Union([t.String({ format: 'byte' }), t.String({ format: 'uri' })])),
    legal_form: t.Optional(t.String()),
    country_iso2: t.Optional(t.String()),
    founding_date: t.Optional(t.Date()),
    founding_location: t.Optional(t.String()),
    dissolution_date: t.Optional(t.Date()),
    vat_system: t.Optional(t.String()),
    closeaccounting_period: t.Optional(t.String()),
    national_id: t.Optional(t.String()),
    vat_id: t.Optional(t.Union([t.String(), t.Null()])),
    code_naf: t.Optional(t.Union([t.String({ pattern: '/^[0-9]{4}[a-z]$/i' }), t.Null()])),
    number_of_employees: t.Optional(t.String()),
    slogan: t.Optional(t.String()),
    rcs: t.Optional(t.String()),
    greffe: t.Optional(t.String()),
    capital: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    metadata: t.Optional(t.Union([t.Array(t.Unknown()), t.Null()])),
  }),
  appContactsOrganizationsBatchParams: t.Object({
    appId: t.Integer({ maximum: 9007199254740991 }),
  }),
  appContactsOrganizationsBatchQuery: t.Object({ data: t.Array(OrganizationIdentitySchema) }),
  appContactsOrganizationsGetParams: t.Object({
    appId: t.Integer({ maximum: 9007199254740991 }),
    id: t.Integer({ maximum: 9007199254740991 }),
  }),
  appContactsOrganizationsUpdateParams: t.Object({
    appId: t.Integer({ maximum: 9007199254740991 }),
    id: t.Integer({ maximum: 9007199254740991 }),
  }),
  appContactsOrganizationsUpdateQuery: t.Object({
    name: t.Optional(t.String({ pattern: '/^.*[a-z]+.*$/i' })),
    billing_name: t.Optional(t.String()),
    logo: t.Optional(t.Union([t.String({ format: 'byte' }), t.String({ format: 'uri' })])),
    legal_form: t.Optional(t.String()),
    country_iso2: t.Optional(t.String()),
    founding_date: t.Optional(t.Date()),
    founding_location: t.Optional(t.String()),
    dissolution_date: t.Optional(t.Date()),
    vat_system: t.Optional(t.String()),
    closeaccounting_period: t.Optional(t.String()),
    national_id: t.Optional(t.String()),
    vat_id: t.Optional(t.Union([t.String(), t.Null()])),
    code_naf: t.Optional(t.Union([t.String({ pattern: '/^[0-9]{4}[a-z]$/i' }), t.Null()])),
    number_of_employees: t.Optional(t.String()),
    slogan: t.Optional(t.String()),
    rcs: t.Optional(t.String()),
    greffe: t.Optional(t.String()),
    capital: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    metadata: t.Optional(t.Union([t.Array(t.Unknown()), t.Null()])),
  }),
  appContactsOrganizationsDeleteParams: t.Object({
    appId: t.Integer({ maximum: 9007199254740991 }),
    id: t.Integer({ maximum: 9007199254740991 }),
  }),
  appContactsOrganizationsRestoreParams: t.Object({
    appId: t.Integer({ maximum: 9007199254740991 }),
    id: t.Integer({ maximum: 9007199254740991 }),
  }),
  appPaymentsPaymentsListParams: t.Object({ appId: t.Integer({ maximum: 9007199254740991 }) }),
  appPaymentsPaymentsListQuery: t.Object({
    offset: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991 })),
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 10000, default: 10 })),
    search: t.Optional(t.String()),
    filters: t.Optional(
      t.Array(
        t.Object({
          comparator: t.Optional(
            t.UnionEnum(['=', '<', '>', '<=', '>=', '!=', 'LIKE', 'IN', 'REGEX'], {
              default: undefined,
            }),
          ),
          name: t.Optional(t.String()),
          value: t.Optional(t.String()),
        }),
      ),
    ),
    order: t.Optional(
      t.Array(
        t.Object({
          direction: t.Optional(t.UnionEnum(['asc', 'desc'], { default: undefined })),
          name: t.Optional(t.String()),
        }),
      ),
    ),
  }),
  appPaymentsPaymentsListResponse200: t.Array(PaymentSchema),
  appPaymentsPaymentsRecipeBookParams: t.Object({
    appId: t.Integer({ maximum: 9007199254740991 }),
  }),
  appPaymentsPaymentsGetParams: t.Object({
    appId: t.Integer({ maximum: 9007199254740991 }),
    id: t.Integer({ maximum: 9007199254740991 }),
  }),
  appPaymentsPaymentsDeleteParams: t.Object({
    appId: t.Integer({ maximum: 9007199254740991 }),
    id: t.Integer({ maximum: 9007199254740991 }),
  }),
  appContactsPersonsListParams: t.Object({ appId: t.Integer({ maximum: 9007199254740991 }) }),
  appContactsPersonsListQuery: t.Object({
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 10000, default: 10 })),
    search: t.Optional(t.String()),
    filters: t.Optional(
      t.Array(
        t.Object({
          comparator: t.Optional(
            t.UnionEnum(['=', '<', '>', '<=', '>=', '!=', 'LIKE', 'IN', 'REGEX'], {
              default: undefined,
            }),
          ),
          name: t.Optional(t.String()),
          value: t.Optional(t.String()),
        }),
      ),
    ),
    order: t.Optional(
      t.Array(
        t.Object({
          direction: t.Optional(t.UnionEnum(['asc', 'desc'], { default: undefined })),
          name: t.Optional(t.String()),
        }),
      ),
    ),
  }),
  appContactsPersonsListResponse200: t.Array(ContactPersonSchema),
  appContactsPersonsCreateParams: t.Object({ appId: t.Integer({ maximum: 9007199254740991 }) }),
  appContactsPersonsCreateQuery: t.Object({
    civility: t.Optional(t.String()),
    lastname: t.String(),
    firstname: t.Optional(t.String()),
    picture: t.Optional(t.Union([t.String({ format: 'byte' }), t.String({ format: 'uri' })])),
    metadata: t.Optional(t.Union([t.Array(t.Unknown()), t.Null()])),
  }),
  appContactsPersonsBatchParams: t.Object({ appId: t.Integer({ maximum: 9007199254740991 }) }),
  appContactsPersonsBatchQuery: t.Object({ data: t.Array(PersonIdentitySchema) }),
  appContactsPersonsGetParams: t.Object({
    appId: t.Integer({ maximum: 9007199254740991 }),
    id: t.Integer({ maximum: 9007199254740991 }),
  }),
  appContactsPersonsUpdateParams: t.Object({
    appId: t.Integer({ maximum: 9007199254740991 }),
    id: t.Integer({ maximum: 9007199254740991 }),
  }),
  appContactsPersonsUpdateQuery: t.Object({
    civility: t.Optional(t.Union([t.String(), t.Null()])),
    lastname: t.Optional(t.String()),
    firstname: t.Optional(t.String()),
    picture: t.Optional(t.Union([t.String({ format: 'byte' }), t.String({ format: 'uri' })])),
    metadata: t.Optional(t.Union([t.Array(t.Unknown()), t.Null()])),
  }),
  appContactsPersonsDeleteParams: t.Object({
    appId: t.Integer({ maximum: 9007199254740991 }),
    id: t.Integer({ maximum: 9007199254740991 }),
  }),
  appContactsPersonsRestoreParams: t.Object({
    appId: t.Integer({ maximum: 9007199254740991 }),
    id: t.Integer({ maximum: 9007199254740991 }),
  }),
  appPingParams: t.Object({ appId: t.Integer({ maximum: 9007199254740991 }) }),
  appCatalogCategoriesListParams: t.Object({ appId: t.Integer({ maximum: 9007199254740991 }) }),
  appCatalogCategoriesListQuery: t.Object({
    offset: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991 })),
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 10000, default: 10 })),
    search: t.Optional(t.String()),
    filters: t.Optional(
      t.Array(
        t.Object({
          comparator: t.Optional(
            t.UnionEnum(['=', '<', '>', '<=', '>=', '!=', 'LIKE', 'IN', 'REGEX'], {
              default: undefined,
            }),
          ),
          name: t.Optional(t.String()),
          value: t.Optional(t.String()),
        }),
      ),
    ),
    order: t.Optional(
      t.Array(
        t.Object({
          direction: t.Optional(t.UnionEnum(['asc', 'desc'], { default: undefined })),
          name: t.Optional(t.String()),
        }),
      ),
    ),
  }),
  appCatalogCategoriesListResponse200: t.Array(ProductCategorySchema),
  appCatalogCategoriesCreateParams: t.Object({ appId: t.Integer({ maximum: 9007199254740991 }) }),
  appCatalogCategoriesCreateQuery: t.Object({
    name: t.String(),
    image: t.Optional(t.Union([t.File(), t.String({ format: 'uri' })])),
    parent_category_id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  appCatalogCategoriesGetParams: t.Object({
    appId: t.Integer({ maximum: 9007199254740991 }),
    id: t.Integer({ maximum: 9007199254740991 }),
  }),
  appCatalogCategoriesUpdateParams: t.Object({
    appId: t.Integer({ maximum: 9007199254740991 }),
    id: t.Integer({ maximum: 9007199254740991 }),
  }),
  appCatalogCategoriesUpdateQuery: t.Object({
    name: t.String(),
    image: t.Optional(t.Union([t.File(), t.String({ format: 'uri' })])),
    parent_category_id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  appCatalogCategoriesDeleteParams: t.Object({
    appId: t.Integer({ maximum: 9007199254740991 }),
    id: t.Integer({ maximum: 9007199254740991 }),
  }),
  appCatalogProductsListParams: t.Object({ appId: t.Integer({ maximum: 9007199254740991 }) }),
  appCatalogProductsListQuery: t.Object({
    offset: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991 })),
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 10000, default: 10 })),
    search: t.Optional(t.String()),
    filters: t.Optional(
      t.Array(
        t.Object({
          comparator: t.Optional(
            t.UnionEnum(['=', '<', '>', '<=', '>=', '!=', 'LIKE', 'IN', 'REGEX'], {
              default: undefined,
            }),
          ),
          name: t.Optional(t.String()),
          value: t.Optional(t.String()),
        }),
      ),
    ),
    order: t.Optional(
      t.Array(
        t.Object({
          direction: t.Optional(t.UnionEnum(['asc', 'desc'], { default: undefined })),
          name: t.Optional(t.String()),
        }),
      ),
    ),
  }),
  appCatalogProductsListResponse200: t.Array(ProductSchema),
  appCatalogProductsCreateParams: t.Object({ appId: t.Integer({ maximum: 9007199254740991 }) }),
  appCatalogProductsCreateQuery: t.Object({
    name: t.String(),
    amount: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    amount_accurately: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    vat_percent: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991 })),
    image: t.Optional(t.Union([t.File(), t.String({ format: 'uri' })])),
    lifetime: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    description: t.Optional(t.String()),
    type: t.Optional(t.UnionEnum(['product', 'service'], { default: undefined })),
    quantity_name: t.Optional(t.String()),
    reference: t.Optional(t.String()),
    account_id: t.Optional(t.String()),
    tags: t.Optional(t.Array(t.Unknown())),
    category_id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    metadata: t.Optional(t.Union([t.Array(t.Unknown()), t.Null()])),
  }),
  appCatalogProductsBatchParams: t.Object({ appId: t.Integer({ maximum: 9007199254740991 }) }),
  appCatalogProductsBatchQuery: t.Object({ data: t.Array(ProductSchema) }),
  appCatalogProductsGetParams: t.Object({
    appId: t.Integer({ maximum: 9007199254740991 }),
    id: t.Integer({ maximum: 9007199254740991 }),
  }),
  appCatalogProductsUpdateParams: t.Object({
    appId: t.Integer({ maximum: 9007199254740991 }),
    id: t.Integer({ maximum: 9007199254740991 }),
  }),
  appCatalogProductsUpdateQuery: t.Object({
    name: t.Optional(t.String()),
    amount: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    amount_accurately: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    vat_percent: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991 })),
    image: t.Optional(t.Union([t.File(), t.String({ format: 'uri' })])),
    lifetime: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    description: t.Optional(t.String()),
    type: t.Optional(t.UnionEnum(['product', 'service'], { default: undefined })),
    quantity_name: t.Optional(t.String()),
    reference: t.Optional(t.String()),
    account_id: t.Optional(t.String()),
    tags: t.Optional(t.Array(t.Unknown())),
    category_id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    metadata: t.Optional(t.Union([t.Array(t.Unknown()), t.Null()])),
  }),
  appCatalogProductsDeleteParams: t.Object({
    appId: t.Integer({ maximum: 9007199254740991 }),
    id: t.Integer({ maximum: 9007199254740991 }),
  }),
  appCatalogProductsAttachParams: t.Object({
    appId: t.Integer({ maximum: 9007199254740991 }),
    id: t.Integer({ maximum: 9007199254740991 }),
  }),
  appCatalogProductsAttachQuery: t.Object({ file: t.Optional(t.File()) }),
  appCatalogProductsDetachParams: t.Object({
    appId: t.Integer({ maximum: 9007199254740991 }),
    id: t.Integer({ maximum: 9007199254740991 }),
  }),
  appCatalogProductsDetachQuery: t.Object({
    file_id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  appCatalogStocksListParams: t.Object({ appId: t.Integer({ maximum: 9007199254740991 }) }),
  appCatalogStocksListQuery: t.Object({
    offset: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991 })),
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 10000, default: 10 })),
    search: t.Optional(t.String()),
    filters: t.Optional(
      t.Array(
        t.Object({
          comparator: t.Optional(
            t.UnionEnum(['=', '<', '>', '<=', '>=', '!=', 'LIKE', 'IN', 'REGEX'], {
              default: undefined,
            }),
          ),
          name: t.Optional(t.String()),
          value: t.Optional(t.String()),
        }),
      ),
    ),
    order: t.Optional(
      t.Array(
        t.Object({
          direction: t.Optional(t.UnionEnum(['asc', 'desc'], { default: undefined })),
          name: t.Optional(t.String()),
        }),
      ),
    ),
  }),
  appCatalogStocksListResponse200: t.Array(ProductStockSchema),
  appCatalogStocksCreateParams: t.Object({ appId: t.Integer({ maximum: 9007199254740991 }) }),
  appCatalogStocksCreateQuery: t.Object({
    product_id: t.Integer({ maximum: 9007199254740991 }),
    purchase_id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    quantity: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    bar_code: t.Optional(t.String()),
    location: t.Optional(t.String()),
    entered_at: t.Optional(t.Date()),
    expired_at: t.Optional(t.Date()),
    cost_amount: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    use_duration: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  appCatalogStocksGetParams: t.Object({
    appId: t.Integer({ maximum: 9007199254740991 }),
    id: t.Integer({ maximum: 9007199254740991 }),
  }),
  appCatalogStocksUpdateParams: t.Object({
    appId: t.Integer({ maximum: 9007199254740991 }),
    id: t.Integer({ maximum: 9007199254740991 }),
  }),
  appCatalogStocksUpdateQuery: t.Object({
    purchase_id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    bar_code: t.Optional(t.String()),
    location: t.Optional(t.String()),
    entered_at: t.Optional(t.Date()),
    expired_at: t.Optional(t.Date()),
    cost_amount: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    use_duration: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  appCatalogStocksDeleteParams: t.Object({
    appId: t.Integer({ maximum: 9007199254740991 }),
    id: t.Integer({ maximum: 9007199254740991 }),
  }),
  appCatalogStocksDestructParams: t.Object({
    appId: t.Integer({ maximum: 9007199254740991 }),
    id: t.Integer({ maximum: 9007199254740991 }),
  }),
  appCatalogStocksDestructQuery: t.Object({
    quantity: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    comment: t.Optional(t.String()),
  }),
  appCatalogStocksRentalBackParams: t.Object({
    appId: t.Integer({ maximum: 9007199254740991 }),
    id: t.Integer({ maximum: 9007199254740991 }),
  }),
  appCatalogStocksRentalBackQuery: t.Object({
    quantity: t.Integer({ maximum: 9007199254740991 }),
    current_return_date: t.Optional(t.Date({ default: 'now' })),
    use_duration: t.Optional(t.Integer({ maximum: 9007199254740991, default: 0 })),
    comment: t.Optional(t.String()),
  }),
  appCatalogStocksRentalExitParams: t.Object({
    appId: t.Integer({ maximum: 9007199254740991 }),
    id: t.Integer({ maximum: 9007199254740991 }),
  }),
  appCatalogStocksRentalExitQuery: t.Object({
    quantity: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    future_return_date: t.Optional(t.Date()),
    comment: t.Optional(t.String()),
  }),
  appDocumentsPurchasesPurchasesListParams: t.Object({
    appId: t.Integer({ maximum: 9007199254740991 }),
  }),
  appDocumentsPurchasesPurchasesListQuery: t.Object({
    offset: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991 })),
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 10000, default: 10 })),
    search: t.Optional(t.String()),
    filters: t.Optional(
      t.Array(
        t.Object({
          comparator: t.Optional(
            t.UnionEnum(['=', '<', '>', '<=', '>=', '!=', 'LIKE', 'IN', 'REGEX'], {
              default: undefined,
            }),
          ),
          name: t.Optional(t.String()),
          value: t.Optional(t.String()),
        }),
      ),
    ),
    order: t.Optional(
      t.Array(
        t.Object({
          direction: t.Optional(t.UnionEnum(['asc', 'desc'], { default: undefined })),
          name: t.Optional(t.String()),
        }),
      ),
    ),
    expand: t.Optional(
      t.Array(t.UnionEnum(['account', 'supplier', 'balance'], { default: undefined })),
    ),
  }),
  appDocumentsPurchasesPurchasesListResponse200: t.Array(PurchaseSchema),
  appDocumentsPurchasesPurchasesCreateParams: t.Object({
    appId: t.Integer({ maximum: 9007199254740991 }),
  }),
  appDocumentsPurchasesPurchasesCreateQuery: t.Object({
    invoice: t.Optional(t.File()),
    account_id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    supplier_organization_id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    title: t.Optional(t.String()),
    supplier_name: t.Optional(t.String()),
    amount: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    amount_tax: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    currency: t.Optional(t.String()),
    vat_detail: t.Optional(t.ObjectString({})),
    billed_at: t.Optional(t.Date()),
    comment: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    tags: t.Optional(t.Array(t.Unknown())),
    vat_repayment: t.Optional(t.UnionEnum(['payment', 'billing'], { default: undefined })),
    payment_deadline_at: t.Optional(t.Union([t.Date(), t.Null()])),
    payment_account_number: t.Optional(t.Union([t.String(), t.Null()])),
    payment_routing_number: t.Optional(t.Union([t.String(), t.Null()])),
    payment_swift: t.Optional(t.Union([t.String(), t.Null()])),
    payment_iban: t.Optional(t.Union([t.String(), t.Null()])),
  }),
  appDocumentsPurchasesPurchasesBatchParams: t.Object({
    appId: t.Integer({ maximum: 9007199254740991 }),
  }),
  appDocumentsPurchasesPurchasesBatchQuery: t.Object({ data: t.Array(PurchaseSchema) }),
  appDocumentsPurchasesPurchasesBatchDeleteParams: t.Object({
    appId: t.Integer({ maximum: 9007199254740991 }),
  }),
  appDocumentsPurchasesPurchasesBatchDeleteQuery: t.Object({
    ids: t.Array(t.Integer({ maximum: 9007199254740991 })),
  }),
  appDocumentsPurchasesPurchasesDownloadParams: t.Object({
    appId: t.Integer({ maximum: 9007199254740991 }),
  }),
  appDocumentsPurchasesPurchasesDownloadQuery: t.Object({
    ids: t.Array(t.Integer({ maximum: 9007199254740991 })),
  }),
  appDocumentsPurchasesPurchasesStatisticsParams: t.Object({
    appId: t.Integer({ maximum: 9007199254740991 }),
  }),
  appDocumentsPurchasesPurchasesStatisticsQuery: t.Object({
    search: t.Optional(t.String()),
    filters: t.Optional(
      t.Array(
        t.Object({
          comparator: t.Optional(
            t.UnionEnum(['=', '<', '>', '<=', '>=', '!=', 'LIKE', 'IN', 'REGEX'], {
              default: undefined,
            }),
          ),
          name: t.Optional(t.String()),
          value: t.Optional(t.String()),
        }),
      ),
    ),
  }),
  appDocumentsPurchasesPurchasesStatisticsResponse200: t.Object({}),
  appDocumentsPurchasesPurchasesGetParams: t.Object({
    appId: t.Integer({ maximum: 9007199254740991 }),
    id: t.Integer({ maximum: 9007199254740991 }),
  }),
  appDocumentsPurchasesPurchasesUpdateParams: t.Object({
    appId: t.Integer({ maximum: 9007199254740991 }),
    id: t.Integer({ maximum: 9007199254740991 }),
  }),
  appDocumentsPurchasesPurchasesUpdateQuery: t.Object({
    account_id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    supplier_organization_id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    title: t.Optional(t.String()),
    supplier_name: t.Optional(t.String()),
    amount: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    amount_tax: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    currency: t.Optional(t.String()),
    vat_detail: t.Optional(t.ObjectString({})),
    billed_at: t.Optional(t.Date()),
    comment: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    tags: t.Optional(t.Array(t.Unknown())),
    vat_repayment: t.Optional(t.UnionEnum(['payment', 'billing'], { default: undefined })),
    payment_deadline_at: t.Optional(t.Union([t.Date(), t.Null()])),
    payment_account_number: t.Optional(t.Union([t.String(), t.Null()])),
    payment_routing_number: t.Optional(t.Union([t.String(), t.Null()])),
    payment_swift: t.Optional(t.Union([t.String(), t.Null()])),
    payment_iban: t.Optional(t.Union([t.String(), t.Null()])),
    purchase_lines: t.Optional(
      t.Array(
        t.Object({
          account_id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          amount: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        }),
      ),
    ),
  }),
  appDocumentsPurchasesPurchasesDeleteParams: t.Object({
    appId: t.Integer({ maximum: 9007199254740991 }),
    id: t.Integer({ maximum: 9007199254740991 }),
  }),
  appDocumentsPurchasesPurchasesAttachParams: t.Object({
    appId: t.Integer({ maximum: 9007199254740991 }),
    id: t.Integer({ maximum: 9007199254740991 }),
  }),
  appDocumentsPurchasesPurchasesAttachQuery: t.Object({ file: t.Optional(t.File()) }),
  appDocumentsPurchasesPurchasesDetachParams: t.Object({
    appId: t.Integer({ maximum: 9007199254740991 }),
    id: t.Integer({ maximum: 9007199254740991 }),
  }),
  appDocumentsPurchasesPurchasesDetachQuery: t.Object({
    file_id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  appDocumentsPurchasesPurchasesOriginalParams: t.Object({
    appId: t.Integer({ maximum: 9007199254740991 }),
    id: t.Integer({ maximum: 9007199254740991 }),
  }),
  appDocumentsPurchasesPurchasesPreviewParams: t.Object({
    appId: t.Integer({ maximum: 9007199254740991 }),
    id: t.Integer({ maximum: 9007199254740991 }),
  }),
  appDocumentsPurchasesPurchasesTagParams: t.Object({
    appId: t.Integer({ maximum: 9007199254740991 }),
    id: t.Integer({ maximum: 9007199254740991 }),
  }),
  appDocumentsPurchasesPurchasesTagQuery: t.Object({ tag: t.Optional(t.String()) }),
  appDocumentsPurchasesPurchasesUntagParams: t.Object({
    appId: t.Integer({ maximum: 9007199254740991 }),
    id: t.Integer({ maximum: 9007199254740991 }),
  }),
  appDocumentsPurchasesPurchasesUntagQuery: t.Object({ tag: t.Optional(t.String()) }),
  appDocumentsPurchasesPurchasesThumbnailParams: t.Object({
    appId: t.Integer({ maximum: 9007199254740991 }),
    id: t.Integer({ maximum: 9007199254740991 }),
  }),
  appDocumentsPurchasesPurchasesUpdatestatusParams: t.Object({
    appId: t.Integer({ maximum: 9007199254740991 }),
    id: t.Integer({ maximum: 9007199254740991 }),
  }),
  appDocumentsPurchasesPurchasesUpdatestatusQuery: t.Object({
    status: t.Optional(t.UnionEnum(['completed', 'paid'], { default: undefined })),
  }),
  appDocumentsSalesQuotesListParams: t.Object({ appId: t.Integer({ maximum: 9007199254740991 }) }),
  appDocumentsSalesQuotesListQuery: t.Object({
    offset: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991 })),
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 10000, default: 10 })),
    search: t.Optional(t.String()),
    filters: t.Optional(
      t.Array(
        t.Object({
          comparator: t.Optional(
            t.UnionEnum(['=', '<', '>', '<=', '>=', '!=', 'LIKE', 'IN', 'REGEX'], {
              default: undefined,
            }),
          ),
          name: t.Optional(t.String()),
          value: t.Optional(t.String()),
        }),
      ),
    ),
    order: t.Optional(
      t.Array(
        t.Object({
          direction: t.Optional(t.UnionEnum(['asc', 'desc'], { default: undefined })),
          name: t.Optional(t.String()),
        }),
      ),
    ),
  }),
  appDocumentsSalesQuotesListResponse200: t.Array(QuoteSchema),
  appDocumentsSalesQuotesCreateParams: t.Object({
    appId: t.Integer({ maximum: 9007199254740991 }),
  }),
  appDocumentsSalesQuotesCreateQuery: t.Object({
    contact_infos: t.Optional(
      t.Union([
        t.ObjectString({
          address: t.Optional(
            t.Union([
              t.String({
                description:
                  'Customer addresss (street number and address) obtained from customer object or set manually',
              }),
              t.Null(),
            ]),
          ),
          address2: t.Optional(
            t.Union([
              t.String({
                description:
                  'Customer address subline obtained from customer object or set manually',
              }),
              t.Null(),
            ]),
          ),
          details: t.Optional(t.Union([t.String(), t.Null()])),
          id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          location: t.Optional(
            t.Union([
              t.String({
                description:
                  'Customer address location (city, postal code and country) obtained from customer object or set manually',
              }),
              t.Null(),
            ]),
          ),
          name: t.Optional(
            t.Union([
              t.String({
                description: 'Customer name obtained from customer object or set manually',
              }),
              t.Null(),
            ]),
          ),
          type: t.Optional(t.UnionEnum(['organization', 'person'], { default: undefined })),
        }),
        t.Null(),
      ]),
    ),
    third_account: t.Optional(
      t.Union([
        t.ObjectString({
          address: t.Optional(
            t.Union([
              t.String({
                description:
                  'Third account addresss (street number and address) obtained from customer object or set manually',
              }),
              t.Null(),
            ]),
          ),
          id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          location: t.Optional(
            t.Union([
              t.String({
                description:
                  'Third account address location (city, postal code and country) obtained from customer object or set manually',
              }),
              t.Null(),
            ]),
          ),
          name: t.Optional(
            t.Union([
              t.String({
                description: 'Third account name obtained from customer object or set manually',
              }),
              t.Null(),
            ]),
          ),
          type: t.Optional(t.UnionEnum(['organization', 'person'], { default: undefined })),
        }),
        t.Null(),
      ]),
    ),
    title: t.Optional(t.String()),
    content: t.Optional(t.Array(SalesLineSchema)),
    columns: t.Optional(
      t.ObjectString({
        amount: t.Optional(t.String()),
        designation: t.Optional(t.String()),
        discount: t.Optional(t.String()),
        due: t.Optional(t.String()),
        info_total_quantity: t.Optional(t.String()),
        quantity: t.Optional(t.String()),
        quantity_name: t.Optional(t.String()),
        subtotal: t.Optional(t.String()),
        vat_percent: t.Optional(t.String()),
      }),
    ),
    reference: t.Optional(t.String()),
    discount: t.Optional(
      t.ObjectString({
        amount: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        name: t.Optional(t.String()),
        percent: t.Optional(t.Integer({ maximum: 9007199254740991 })),
      }),
    ),
    currency: t.Optional(t.String()),
    legal_notice: t.Optional(t.String()),
    bank_details_id: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    vat_exemption: t.Optional(
      t.ObjectString({
        article: t.Optional(t.String()),
        exempted: t.Optional(t.Boolean()),
        reason: t.Optional(t.String()),
      }),
    ),
    tags: t.Optional(t.Array(t.Unknown())),
    metadata: t.Optional(t.Union([t.Array(t.Unknown()), t.Null()])),
    downpayment_request: t.Optional(
      t.ObjectString({
        amount: t.Optional(
          t.Integer({
            maximum: 9007199254740991,
            description: 'Use downpayment request value for fix downpayment',
          }),
        ),
        percent: t.Optional(
          t.Integer({
            maximum: 9007199254740991,
            description: 'Use downpayment request in percent for variable downpayment',
          }),
        ),
      }),
    ),
    commercialvalidity_deadline: t.Optional(t.Union([t.Date(), t.Null()])),
    number_from_other_software: t.Optional(t.String()),
  }),
  appDocumentsSalesQuotesBatchParams: t.Object({ appId: t.Integer({ maximum: 9007199254740991 }) }),
  appDocumentsSalesQuotesBatchQuery: t.Object({
    data: t.Array(
      t.Intersect([
        SalesDocumentContractSchema,
        t.Object({
          commercialvalidity_deadline: t.Optional(t.Union([t.Date(), t.Null()])),
          status: t.Optional(
            t.UnionEnum(
              ['draft', 'waiting', 'goodforagreement', 'refused', 'transformed', 'deleted'],
              { default: undefined },
            ),
          ),
        }),
      ]),
    ),
  }),
  appDocumentsSalesQuotesBatchDeleteParams: t.Object({
    appId: t.Integer({ maximum: 9007199254740991 }),
  }),
  appDocumentsSalesQuotesBatchDeleteQuery: t.Object({
    ids: t.Array(t.Integer({ maximum: 9007199254740991 })),
  }),
  appDocumentsSalesQuotesDownloadParams: t.Object({
    appId: t.Integer({ maximum: 9007199254740991 }),
  }),
  appDocumentsSalesQuotesDownloadQuery: t.Object({
    ids: t.Array(t.Integer({ maximum: 9007199254740991 })),
    template: t.Optional(
      t.Union([t.UnionEnum(['delivery', 'command'], { default: undefined }), t.Null()]),
    ),
  }),
  appDocumentsSalesQuotesFreshParams: t.Object({ appId: t.Integer({ maximum: 9007199254740991 }) }),
  appDocumentsSalesQuotesFreshQuery: t.Object({
    ids: t.Array(t.Integer({ maximum: 9007199254740991 })),
  }),
  appDocumentsSalesQuotesFreshResponse200: t.Object({}),
  appDocumentsSalesQuotesInvoicesParams: t.Object({
    appId: t.Integer({ maximum: 9007199254740991 }),
  }),
  appDocumentsSalesQuotesInvoicesQuery: t.Object({
    ids: t.Array(t.Integer({ maximum: 9007199254740991 })),
  }),
  appDocumentsSalesQuotesNextnumberParams: t.Object({
    appId: t.Integer({ maximum: 9007199254740991 }),
  }),
  appDocumentsSalesQuotesNextnumberQuery: t.Object({ written_at: t.Optional(t.Date()) }),
  appDocumentsSalesQuotesStatisticsParams: t.Object({
    appId: t.Integer({ maximum: 9007199254740991 }),
  }),
  appDocumentsSalesQuotesStatisticsQuery: t.Object({
    search: t.Optional(t.String()),
    filters: t.Optional(
      t.Array(
        t.Object({
          comparator: t.Optional(
            t.UnionEnum(['=', '<', '>', '<=', '>=', '!=', 'LIKE', 'IN', 'REGEX'], {
              default: undefined,
            }),
          ),
          name: t.Optional(t.String()),
          value: t.Optional(t.String()),
        }),
      ),
    ),
  }),
  appDocumentsSalesQuotesStatisticsResponse200: t.Object({}),
  appDocumentsSalesQuotesGetParams: t.Object({
    appId: t.Integer({ maximum: 9007199254740991 }),
    id: t.Integer({ maximum: 9007199254740991 }),
  }),
  appDocumentsSalesQuotesUpdateParams: t.Object({
    appId: t.Integer({ maximum: 9007199254740991 }),
    id: t.Integer({ maximum: 9007199254740991 }),
  }),
  appDocumentsSalesQuotesUpdateQuery: t.Object({
    contact_infos: t.Optional(
      t.Union([
        t.ObjectString({
          address: t.Optional(
            t.Union([
              t.String({
                description:
                  'Customer addresss (street number and address) obtained from customer object or set manually',
              }),
              t.Null(),
            ]),
          ),
          address2: t.Optional(
            t.Union([
              t.String({
                description:
                  'Customer address subline obtained from customer object or set manually',
              }),
              t.Null(),
            ]),
          ),
          details: t.Optional(t.Union([t.String(), t.Null()])),
          id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          location: t.Optional(
            t.Union([
              t.String({
                description:
                  'Customer address location (city, postal code and country) obtained from customer object or set manually',
              }),
              t.Null(),
            ]),
          ),
          name: t.Optional(
            t.Union([
              t.String({
                description: 'Customer name obtained from customer object or set manually',
              }),
              t.Null(),
            ]),
          ),
          type: t.Optional(t.UnionEnum(['organization', 'person'], { default: undefined })),
        }),
        t.Null(),
      ]),
    ),
    third_account: t.Optional(
      t.Union([
        t.ObjectString({
          address: t.Optional(
            t.Union([
              t.String({
                description:
                  'Third account addresss (street number and address) obtained from customer object or set manually',
              }),
              t.Null(),
            ]),
          ),
          id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          location: t.Optional(
            t.Union([
              t.String({
                description:
                  'Third account address location (city, postal code and country) obtained from customer object or set manually',
              }),
              t.Null(),
            ]),
          ),
          name: t.Optional(
            t.Union([
              t.String({
                description: 'Third account name obtained from customer object or set manually',
              }),
              t.Null(),
            ]),
          ),
          type: t.Optional(t.UnionEnum(['organization', 'person'], { default: undefined })),
        }),
        t.Null(),
      ]),
    ),
    title: t.Optional(t.String()),
    content: t.Optional(t.Array(SalesLineSchema)),
    columns: t.Optional(
      t.ObjectString({
        amount: t.Optional(t.String()),
        designation: t.Optional(t.String()),
        discount: t.Optional(t.String()),
        due: t.Optional(t.String()),
        info_total_quantity: t.Optional(t.String()),
        quantity: t.Optional(t.String()),
        quantity_name: t.Optional(t.String()),
        subtotal: t.Optional(t.String()),
        vat_percent: t.Optional(t.String()),
      }),
    ),
    reference: t.Optional(t.String()),
    discount: t.Optional(
      t.ObjectString({
        amount: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        name: t.Optional(t.String()),
        percent: t.Optional(t.Integer({ maximum: 9007199254740991 })),
      }),
    ),
    currency: t.Optional(t.String()),
    legal_notice: t.Optional(t.String()),
    bank_details_id: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    vat_exemption: t.Optional(
      t.ObjectString({
        article: t.Optional(t.String()),
        exempted: t.Optional(t.Boolean()),
        reason: t.Optional(t.String()),
      }),
    ),
    tags: t.Optional(t.Array(t.Unknown())),
    metadata: t.Optional(t.Union([t.Array(t.Unknown()), t.Null()])),
    downpayment_request: t.Optional(
      t.ObjectString({
        amount: t.Optional(
          t.Integer({
            maximum: 9007199254740991,
            description: 'Use downpayment request value for fix downpayment',
          }),
        ),
        percent: t.Optional(
          t.Integer({
            maximum: 9007199254740991,
            description: 'Use downpayment request in percent for variable downpayment',
          }),
        ),
      }),
    ),
    commercialvalidity_deadline: t.Optional(t.Union([t.Date(), t.Null()])),
  }),
  appDocumentsSalesQuotesDeleteParams: t.Object({
    appId: t.Integer({ maximum: 9007199254740991 }),
    id: t.Integer({ maximum: 9007199254740991 }),
  }),
  appDocumentsSalesQuotesAttachParams: t.Object({
    appId: t.Integer({ maximum: 9007199254740991 }),
    id: t.Integer({ maximum: 9007199254740991 }),
  }),
  appDocumentsSalesQuotesAttachQuery: t.Object({ file: t.Optional(t.File()) }),
  appDocumentsSalesQuotesDetachParams: t.Object({
    appId: t.Integer({ maximum: 9007199254740991 }),
    id: t.Integer({ maximum: 9007199254740991 }),
  }),
  appDocumentsSalesQuotesDetachQuery: t.Object({
    file_id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  appDocumentsSalesQuotesDownpaymentParams: t.Object({
    appId: t.Integer({ maximum: 9007199254740991 }),
    id: t.Integer({ maximum: 9007199254740991 }),
  }),
  appDocumentsSalesQuotesDownpaymentQuery: t.Object({
    percent: t.Integer({ maximum: 9007199254740991 }),
  }),
  appDocumentsSalesQuotesDuplicateParams: t.Object({
    appId: t.Integer({ maximum: 9007199254740991 }),
    id: t.Integer({ maximum: 9007199254740991 }),
  }),
  appDocumentsSalesQuotesFinalizeParams: t.Object({
    appId: t.Integer({ maximum: 9007199254740991 }),
    id: t.Integer({ maximum: 9007199254740991 }),
  }),
  appDocumentsSalesQuotesInvoiceParams: t.Object({
    appId: t.Integer({ maximum: 9007199254740991 }),
    id: t.Integer({ maximum: 9007199254740991 }),
  }),
  appDocumentsSalesQuotesPdfParams: t.Object({
    appId: t.Integer({ maximum: 9007199254740991 }),
    id: t.Integer({ maximum: 9007199254740991 }),
  }),
  appDocumentsSalesQuotesPdfQuery: t.Object({
    template: t.Optional(
      t.Union([t.UnionEnum(['delivery', 'command'], { default: undefined }), t.Null()]),
    ),
  }),
  appDocumentsSalesQuotesPreviewParams: t.Object({
    appId: t.Integer({ maximum: 9007199254740991 }),
    id: t.Integer({ maximum: 9007199254740991 }),
  }),
  appDocumentsSalesQuotesPreviewQuery: t.Object({
    template: t.Optional(
      t.Union([t.UnionEnum(['delivery', 'command'], { default: undefined }), t.Null()]),
    ),
  }),
  appDocumentsSalesQuotesSituationInvoiceParams: t.Object({
    appId: t.Integer({ maximum: 9007199254740991 }),
    id: t.Integer({ maximum: 9007199254740991 }),
  }),
  appDocumentsSalesQuotesSituationInvoiceQuery: t.Object({
    progress: t.Integer({ maximum: 9007199254740991 }),
  }),
  appDocumentsSalesQuotesTagParams: t.Object({
    appId: t.Integer({ maximum: 9007199254740991 }),
    id: t.Integer({ maximum: 9007199254740991 }),
  }),
  appDocumentsSalesQuotesTagQuery: t.Object({ tag: t.Optional(t.String()) }),
  appDocumentsSalesQuotesUntagParams: t.Object({
    appId: t.Integer({ maximum: 9007199254740991 }),
    id: t.Integer({ maximum: 9007199254740991 }),
  }),
  appDocumentsSalesQuotesUntagQuery: t.Object({ tag: t.Optional(t.String()) }),
  appDocumentsSalesQuotesUpdatestatusParams: t.Object({
    appId: t.Integer({ maximum: 9007199254740991 }),
    id: t.Integer({ maximum: 9007199254740991 }),
  }),
  appDocumentsSalesQuotesUpdatestatusQuery: t.Object({
    status: t.Optional(
      t.UnionEnum(['waiting', 'goodforagreement', 'refused', 'transformed', 'deleted'], {
        default: undefined,
      }),
    ),
  }),
  appDocumentsSalesQuotesYousignPreviewParams: t.Object({
    appId: t.Integer({ maximum: 9007199254740991 }),
    id: t.Integer({ maximum: 9007199254740991 }),
  }),
  appDocumentsSalesQuotesYousignPreviewQuery: t.Object({
    template: t.Optional(
      t.Union([t.UnionEnum(['delivery', 'command'], { default: undefined }), t.Null()]),
    ),
  }),
  appPaymentsReconciliationReconcileParams: t.Object({
    appId: t.Integer({ maximum: 9007199254740991 }),
  }),
  appPaymentsReconciliationReconcileQuery: t.Object({
    replace_all: t.Optional(t.Boolean({ default: false })),
    type: t.UnionEnum(['transaction', 'sales', 'purchase'], { default: undefined }),
    id: t.Integer({ maximum: 9007199254740991 }),
    movements: t.ObjectString(
      {
        amount: t.Optional(
          t.Integer({ maximum: 9007199254740991, description: 'Payment amount in cents' }),
        ),
        id: t.Optional(
          t.Integer({
            maximum: 9007199254740991,
            description:
              'Object id -- create object when null (usefull for cashdesk or waiting entries)',
          }),
        ),
        type: t.Optional(
          t.UnionEnum(
            ['account', 'purchase', 'sales', 'bank_entry', 'cashdesk_entry', 'waiting_entry'],
            { default: undefined },
          ),
        ),
      },
      {
        description:
          'List of objects to reconcile with the parent object. The parent object and the children must be different, a transaction cannot be reconciled with another transaction. In this type of case, for example where a transaction was immediately refunded without going through an invoice, the transactions must be categorized in the same account',
      },
    ),
    paid_at: t.Optional(t.Date()),
    rule: t.Optional(
      t.ObjectString({
        conditions: t.Optional(
          t.Array(t.Array(t.String(), { description: '[property, comparator, value]' }), {
            description: '[ [property, comparator, value], ... ]',
          }),
        ),
        on_event: t.Optional(
          t.String({
            example: 'transaction.created',
            description: 'Event like model.event, event in [saved, created, updated, deleted]',
          }),
        ),
        parameter: t.Optional(t.String({ example: 'account' })),
        value: t.Optional(t.String({ example: '64' })),
      }),
    ),
  }),
  appPaymentsReconciliationUnreconcileParams: t.Object({
    appId: t.Integer({ maximum: 9007199254740991 }),
  }),
  appPaymentsReconciliationUnreconcileQuery: t.Object({
    type: t.UnionEnum(['transaction', 'sales', 'purchase'], { default: undefined }),
    id: t.Integer({ maximum: 9007199254740991 }),
  }),
  appPaymentsReconciliationBatchParams: t.Object({
    appId: t.Integer({ maximum: 9007199254740991 }),
  }),
  appPaymentsReconciliationBatchQuery: t.Object({
    data: t.Array(
      t.Object({
        id: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'transaction id' })),
        movements: t.Optional(
          t.Array(
            t.Object({
              amount: t.Optional(
                t.Integer({ maximum: 9007199254740991, description: 'amount of the transaction' }),
              ),
              id: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'account id' })),
              type: t.Optional(t.Literal('account')),
            }),
          ),
        ),
        replace_all: t.Optional(t.Boolean()),
        type: t.Optional(t.Literal('transaction')),
      }),
    ),
  }),
  appDocumentsSalesRecurringinvoicesListParams: t.Object({
    appId: t.Integer({ maximum: 9007199254740991 }),
  }),
  appDocumentsSalesRecurringinvoicesListQuery: t.Object({
    offset: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991 })),
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 10000, default: 10 })),
    search: t.Optional(t.String()),
    filters: t.Optional(
      t.Array(
        t.Object({
          comparator: t.Optional(
            t.UnionEnum(['=', '<', '>', '<=', '>=', '!=', 'LIKE', 'IN', 'REGEX'], {
              default: undefined,
            }),
          ),
          name: t.Optional(t.String()),
          value: t.Optional(t.String()),
        }),
      ),
    ),
    order: t.Optional(
      t.Array(
        t.Object({
          direction: t.Optional(t.UnionEnum(['asc', 'desc'], { default: undefined })),
          name: t.Optional(t.String()),
        }),
      ),
    ),
  }),
  appDocumentsSalesRecurringinvoicesListResponse200: t.Array(RecurringInvoiceSchema),
  appDocumentsSalesRecurringinvoicesCreateParams: t.Object({
    appId: t.Integer({ maximum: 9007199254740991 }),
  }),
  appDocumentsSalesRecurringinvoicesCreateQuery: t.Object({
    contact_infos: t.Optional(
      t.Union([
        t.ObjectString({
          address: t.Optional(
            t.Union([
              t.String({
                description:
                  'Customer addresss (street number and address) obtained from customer object or set manually',
              }),
              t.Null(),
            ]),
          ),
          address2: t.Optional(
            t.Union([
              t.String({
                description:
                  'Customer address subline obtained from customer object or set manually',
              }),
              t.Null(),
            ]),
          ),
          details: t.Optional(t.Union([t.String(), t.Null()])),
          id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          location: t.Optional(
            t.Union([
              t.String({
                description:
                  'Customer address location (city, postal code and country) obtained from customer object or set manually',
              }),
              t.Null(),
            ]),
          ),
          name: t.Optional(
            t.Union([
              t.String({
                description: 'Customer name obtained from customer object or set manually',
              }),
              t.Null(),
            ]),
          ),
          type: t.Optional(t.UnionEnum(['organization', 'person'], { default: undefined })),
        }),
        t.Null(),
      ]),
    ),
    title: t.Optional(t.Union([t.String(), t.Null()])),
    content: t.Optional(t.Union([t.Array(SalesLineSchema), t.Null()])),
    columns: t.Optional(
      t.ObjectString({
        amount: t.Optional(t.String()),
        designation: t.Optional(t.String()),
        discount: t.Optional(t.String()),
        due: t.Optional(t.String()),
        info_total_quantity: t.Optional(t.String()),
        quantity: t.Optional(t.String()),
        quantity_name: t.Optional(t.String()),
        subtotal: t.Optional(t.String()),
        vat_percent: t.Optional(t.String()),
      }),
    ),
    currency: t.Optional(t.String()),
    legal_notice: t.Optional(t.Union([t.String(), t.Null()])),
    bank_details_id: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    vat_exemption: t.Optional(
      t.ObjectString({
        article: t.Optional(t.Union([t.String(), t.Null()])),
        exempted: t.Optional(t.Boolean()),
        reason: t.Optional(t.Union([t.String(), t.Null()])),
      }),
    ),
    tags: t.Optional(t.Union([t.Array(t.Unknown()), t.Null()])),
    metadata: t.Optional(t.Union([t.Array(t.Unknown()), t.Null()])),
    payment_period: t.Optional(t.Integer({ maximum: 9007199254740991, default: 30 })),
    next_invoice_at: t.Optional(t.Union([t.Date(), t.Null()])),
    end_at: t.Optional(t.Union([t.Date(), t.Null()])),
    frequency_count: t.Integer({ maximum: 9007199254740991 }),
    frequency_duration: t.UnionEnum(['day', 'week', 'month', 'trimester', 'semester', 'year'], {
      default: undefined,
    }),
    discount: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    discount_mode: t.Optional(t.Union([t.Literal('percent'), t.Null()])),
    discount_start_at: t.Optional(t.Union([t.Date(), t.Null()])),
    discount_end_at: t.Optional(t.Union([t.Date(), t.Null()])),
    details: t.Optional(t.Union([t.String(), t.Null()])),
    orders_plan: t.Optional(
      t.Union([
        t.Array(
          t.Object({
            end_at: t.Optional(t.Date()),
            model: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          }),
        ),
        t.Null(),
      ]),
    ),
  }),
  appDocumentsSalesRecurringinvoicesBatchParams: t.Object({
    appId: t.Integer({ maximum: 9007199254740991 }),
  }),
  appDocumentsSalesRecurringinvoicesBatchQuery: t.Object({
    data: t.Array(
      t.Intersect([
        SalesDocumentContractSchema,
        t.Object({
          content: t.Optional(t.Array(SalesLineSchema)),
          discount: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          discount_end_at: t.Optional(t.Union([t.Date(), t.Null()])),
          discount_mode: t.Optional(t.String()),
          discount_start_at: t.Optional(t.Union([t.Date(), t.Null()])),
          end_at: t.Optional(t.Union([t.Date(), t.Null()])),
          frequency_count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          frequency_duration: t.Optional(t.String()),
          id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          next_invoice_at: t.Optional(t.Union([t.Date(), t.Null()])),
          orders_plan: t.Optional(
            t.Array(
              t.Object({
                end_at: t.Optional(t.Union([t.Date(), t.Null()])),
                model: t.Optional(t.Integer({ maximum: 9007199254740991 })),
              }),
            ),
          ),
          saving_status: t.Optional(t.String()),
        }),
      ]),
    ),
  }),
  appDocumentsSalesRecurringinvoicesBatchDeleteParams: t.Object({
    appId: t.Integer({ maximum: 9007199254740991 }),
  }),
  appDocumentsSalesRecurringinvoicesBatchDeleteQuery: t.Object({
    ids: t.Array(t.Integer({ maximum: 9007199254740991 })),
  }),
  appDocumentsSalesRecurringinvoicesGetPeriodsParams: t.Object({
    appId: t.Integer({ maximum: 9007199254740991 }),
  }),
  appDocumentsSalesRecurringinvoicesGetPeriodsQuery: t.Object({
    date: t.Optional(t.Union([t.Date(), t.Null()])),
  }),
  appDocumentsSalesRecurringinvoicesGetPeriodsResponse200: t.Array(t.Unknown()),
  appDocumentsSalesRecurringinvoicesGetParams: t.Object({
    appId: t.Integer({ maximum: 9007199254740991 }),
    id: t.Integer({ format: 'RecurringInvoice', maximum: 9007199254740991 }),
  }),
  appDocumentsSalesRecurringinvoicesUpdateParams: t.Object({
    appId: t.Integer({ maximum: 9007199254740991 }),
    id: t.Integer({ maximum: 9007199254740991 }),
  }),
  appDocumentsSalesRecurringinvoicesUpdateQuery: t.Object({
    contact_infos: t.Optional(
      t.Union([
        t.ObjectString({
          address: t.Optional(
            t.Union([
              t.String({
                description:
                  'Customer addresss (street number and address) obtained from customer object or set manually',
              }),
              t.Null(),
            ]),
          ),
          address2: t.Optional(
            t.Union([
              t.String({
                description:
                  'Customer address subline obtained from customer object or set manually',
              }),
              t.Null(),
            ]),
          ),
          details: t.Optional(t.Union([t.String(), t.Null()])),
          id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          location: t.Optional(
            t.Union([
              t.String({
                description:
                  'Customer address location (city, postal code and country) obtained from customer object or set manually',
              }),
              t.Null(),
            ]),
          ),
          name: t.Optional(
            t.Union([
              t.String({
                description: 'Customer name obtained from customer object or set manually',
              }),
              t.Null(),
            ]),
          ),
          type: t.Optional(t.UnionEnum(['organization', 'person'], { default: undefined })),
        }),
        t.Null(),
      ]),
    ),
    title: t.Optional(t.Union([t.String(), t.Null()])),
    content: t.Optional(t.Union([t.Array(SalesLineSchema), t.Null()])),
    columns: t.Optional(
      t.ObjectString({
        amount: t.Optional(t.String()),
        designation: t.Optional(t.String()),
        discount: t.Optional(t.String()),
        due: t.Optional(t.String()),
        info_total_quantity: t.Optional(t.String()),
        quantity: t.Optional(t.String()),
        quantity_name: t.Optional(t.String()),
        subtotal: t.Optional(t.String()),
        vat_percent: t.Optional(t.String()),
      }),
    ),
    currency: t.Optional(t.String()),
    legal_notice: t.Optional(t.Union([t.String(), t.Null()])),
    bank_details_id: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    vat_exemption: t.Optional(
      t.ObjectString({
        article: t.Optional(t.Union([t.String(), t.Null()])),
        exempted: t.Optional(t.Boolean()),
        reason: t.Optional(t.Union([t.String(), t.Null()])),
      }),
    ),
    tags: t.Optional(t.Union([t.Array(t.Unknown()), t.Null()])),
    metadata: t.Optional(t.Union([t.Array(t.Unknown()), t.Null()])),
    payment_period: t.Optional(t.Integer({ maximum: 9007199254740991, default: 30 })),
    next_invoice_at: t.Optional(t.Union([t.Date(), t.Null()])),
    end_at: t.Optional(t.Union([t.Date(), t.Null()])),
    frequency_count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    frequency_duration: t.Optional(
      t.UnionEnum(['day', 'week', 'month', 'trimester', 'semester', 'year'], {
        default: undefined,
      }),
    ),
    discount: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    discount_mode: t.Optional(t.Union([t.Literal('percent'), t.Null()])),
    discount_start_at: t.Optional(t.Union([t.Date(), t.Null()])),
    discount_end_at: t.Optional(t.Union([t.Date(), t.Null()])),
    details: t.Optional(t.Union([t.String(), t.Null()])),
    orders_plan: t.Optional(
      t.Union([
        t.Array(
          t.Object({
            end_at: t.Optional(t.Date()),
            model: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          }),
        ),
        t.Null(),
      ]),
    ),
  }),
  appDocumentsSalesRecurringinvoicesDeleteParams: t.Object({
    appId: t.Integer({ maximum: 9007199254740991 }),
    id: t.Integer({ maximum: 9007199254740991 }),
  }),
  appDocumentsSalesRecurringinvoicesPlanParams: t.Object({
    appId: t.Integer({ maximum: 9007199254740991 }),
    id: t.Integer({ maximum: 9007199254740991 }),
  }),
  appDocumentsSalesRecurringinvoicesPlanQuery: t.Object({ until: t.Date() }),
  appDocumentsSalesRecurringinvoicesPlanResponse200: t.Array(InvoiceSchema),
  appContactsRelationshipsListParams: t.Object({ appId: t.Integer({ maximum: 9007199254740991 }) }),
  appContactsRelationshipsListQuery: t.Object({
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 10000, default: 10 })),
    search: t.Optional(t.String()),
    filters: t.Optional(
      t.Array(
        t.Object({
          comparator: t.Optional(
            t.UnionEnum(['=', '<', '>', '<=', '>=', '!=', 'LIKE', 'IN', 'REGEX'], {
              default: undefined,
            }),
          ),
          name: t.Optional(t.String()),
          value: t.Optional(t.String()),
        }),
      ),
    ),
    order: t.Optional(
      t.Array(
        t.Object({
          direction: t.Optional(t.UnionEnum(['asc', 'desc'], { default: undefined })),
          name: t.Optional(t.String()),
        }),
      ),
    ),
  }),
  appContactsRelationshipsListResponse200: t.Array(RelationshipSchema),
  appContactsRelationshipsGetParams: t.Object({
    appId: t.Integer({ maximum: 9007199254740991 }),
    id: t.Integer({ maximum: 9007199254740991 }),
  }),
  appContactsRelationshipsUpdateParams: t.Object({
    appId: t.Integer({ maximum: 9007199254740991 }),
    id: t.Integer({ maximum: 9007199254740991 }),
  }),
  appContactsRelationshipsUpdateQuery: t.Object({
    is_customer: t.Optional(t.Boolean()),
    is_supplier: t.Optional(t.Boolean()),
    is_prospect: t.Optional(t.Boolean()),
    importance_level: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    rating: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    balance_initial_amount: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    is_notifying: t.Optional(t.Boolean()),
    note: t.Optional(t.String()),
    reference: t.Optional(t.Union([t.String(), t.Null()])),
    tags: t.Optional(t.Union([t.String(), t.Null()])),
    discount: t.Optional(t.Union([t.String(), t.Null()])),
    details: t.Optional(t.Union([t.String(), t.Null()])),
    metadata: t.Optional(t.Union([t.Array(t.Unknown()), t.Null()])),
  }),
  appContactsRelationshipsAttachParams: t.Object({
    appId: t.Integer({ maximum: 9007199254740991 }),
    id: t.Integer({ maximum: 9007199254740991 }),
  }),
  appContactsRelationshipsAttachQuery: t.Object({ file: t.Optional(t.File()) }),
  appContactsRelationshipsDetachParams: t.Object({
    appId: t.Integer({ maximum: 9007199254740991 }),
    id: t.Integer({ maximum: 9007199254740991 }),
  }),
  appContactsRelationshipsDetachQuery: t.Object({
    file_id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  appResetParams: t.Object({ appId: t.Integer({ maximum: 9007199254740991 }) }),
  appRulesListParams: t.Object({ appId: t.Integer({ maximum: 9007199254740991 }) }),
  appRulesListQuery: t.Object({
    offset: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991 })),
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 10000, default: 10 })),
    search: t.Optional(t.String()),
    filters: t.Optional(
      t.Array(
        t.Object({
          comparator: t.Optional(
            t.UnionEnum(['=', '<', '>', '<=', '>=', '!=', 'LIKE', 'IN', 'REGEX'], {
              default: undefined,
            }),
          ),
          name: t.Optional(t.String()),
          value: t.Optional(t.String()),
        }),
      ),
    ),
    order: t.Optional(
      t.Array(
        t.Object({
          direction: t.Optional(t.UnionEnum(['asc', 'desc'], { default: undefined })),
          name: t.Optional(t.String()),
        }),
      ),
    ),
  }),
  appRulesListResponse200: t.Array(RuleSchema),
  appRulesCreateParams: t.Object({ appId: t.Integer({ maximum: 9007199254740991 }) }),
  appRulesCreateQuery: t.Object({
    conditions: t.Optional(
      t.Array(t.Array(t.String(), { description: '[property, comparator, value]' }), {
        description: '[ [property, comparator, value], ... ]',
      }),
    ),
    on_event: t.Optional(t.String({ example: 'transaction.created' })),
    parameter: t.Optional(t.String({ example: 'account' })),
    value: t.Optional(t.String({ example: '64' })),
    priority: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  appRulesExecuteOnParams: t.Object({ appId: t.Integer({ maximum: 9007199254740991 }) }),
  appRulesExecuteOnQuery: t.Object({ model: t.Optional(t.String({ example: 'transaction' })) }),
  appRulesGetParams: t.Object({
    appId: t.Integer({ maximum: 9007199254740991 }),
    id: t.Integer({ maximum: 9007199254740991 }),
  }),
  appRulesUpdateParams: t.Object({
    appId: t.Integer({ maximum: 9007199254740991 }),
    id: t.Integer({ maximum: 9007199254740991 }),
  }),
  appRulesUpdateQuery: t.Object({
    conditions: t.Optional(
      t.Array(t.Array(t.String(), { description: '[property, comparator, value]' }), {
        description: '[ [property, comparator, value], ... ]',
      }),
    ),
    on_event: t.Optional(t.String({ example: 'transaction.creating' })),
    parameter: t.Optional(t.String({ example: 'account' })),
    value: t.Optional(t.String({ example: '64' })),
    priority: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  appRulesDeleteParams: t.Object({
    appId: t.Integer({ maximum: 9007199254740991 }),
    id: t.Integer({ maximum: 9007199254740991 }),
  }),
  appDocumentsSalesModelsListParams: t.Object({ appId: t.Integer({ maximum: 9007199254740991 }) }),
  appDocumentsSalesModelsListQuery: t.Object({
    offset: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991 })),
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 10000, default: 10 })),
    search: t.Optional(t.String()),
    filters: t.Optional(
      t.Array(
        t.Object({
          comparator: t.Optional(
            t.UnionEnum(['=', '<', '>', '<=', '>=', '!=', 'LIKE', 'IN', 'REGEX'], {
              default: undefined,
            }),
          ),
          name: t.Optional(t.String()),
          value: t.Optional(t.String()),
        }),
      ),
    ),
    order: t.Optional(
      t.Array(
        t.Object({
          direction: t.Optional(t.UnionEnum(['asc', 'desc'], { default: undefined })),
          name: t.Optional(t.String()),
        }),
      ),
    ),
  }),
  appDocumentsSalesModelsListResponse200: t.Array(SalesDocumentModelSchema),
  appDocumentsSalesModelsCreateParams: t.Object({
    appId: t.Integer({ maximum: 9007199254740991 }),
  }),
  appDocumentsSalesModelsCreateQuery: t.Object({
    name: t.Optional(t.String()),
    title: t.Optional(t.String()),
    content: t.Optional(t.Array(SalesLineSchema)),
    columns: t.Optional(
      t.ObjectString({
        amount: t.Optional(t.String()),
        designation: t.Optional(t.String()),
        discount: t.Optional(t.String()),
        due: t.Optional(t.String()),
        info_total_quantity: t.Optional(t.String()),
        quantity: t.Optional(t.String()),
        quantity_name: t.Optional(t.String()),
        subtotal: t.Optional(t.String()),
        vat_percent: t.Optional(t.String()),
      }),
    ),
  }),
  appDocumentsSalesModelsGetParams: t.Object({
    appId: t.Integer({ maximum: 9007199254740991 }),
    id: t.Integer({ maximum: 9007199254740991 }),
  }),
  appDocumentsSalesModelsUpdateParams: t.Object({
    appId: t.Integer({ maximum: 9007199254740991 }),
    id: t.Integer({ maximum: 9007199254740991 }),
  }),
  appDocumentsSalesModelsUpdateQuery: t.Object({
    name: t.Optional(t.String()),
    title: t.Optional(t.String()),
    content: t.Optional(t.Array(SalesLineSchema)),
    columns: t.Optional(
      t.ObjectString({
        amount: t.Optional(t.String()),
        designation: t.Optional(t.String()),
        discount: t.Optional(t.String()),
        due: t.Optional(t.String()),
        info_total_quantity: t.Optional(t.String()),
        quantity: t.Optional(t.String()),
        quantity_name: t.Optional(t.String()),
        subtotal: t.Optional(t.String()),
        vat_percent: t.Optional(t.String()),
      }),
    ),
  }),
  appDocumentsSalesModelsDeleteParams: t.Object({
    appId: t.Integer({ maximum: 9007199254740991 }),
    id: t.Integer({ maximum: 9007199254740991 }),
  }),
  appPaymentsSepamandatesListParams: t.Object({ appId: t.Integer({ maximum: 9007199254740991 }) }),
  appPaymentsSepamandatesListQuery: t.Object({
    offset: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991 })),
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 10000, default: 10 })),
    search: t.Optional(t.String()),
    filters: t.Optional(
      t.Array(
        t.Object({
          comparator: t.Optional(
            t.UnionEnum(['=', '<', '>', '<=', '>=', '!=', 'LIKE', 'IN', 'REGEX'], {
              default: undefined,
            }),
          ),
          name: t.Optional(t.String()),
          value: t.Optional(t.String()),
        }),
      ),
    ),
    order: t.Optional(
      t.Array(
        t.Object({
          direction: t.Optional(t.UnionEnum(['asc', 'desc'], { default: undefined })),
          name: t.Optional(t.String()),
        }),
      ),
    ),
  }),
  appPaymentsSepamandatesListResponse200: t.Array(SEPAMandateSchema),
  appPaymentsSepamandatesCreateParams: t.Object({
    appId: t.Integer({ maximum: 9007199254740991 }),
  }),
  appPaymentsSepamandatesCreateQuery: t.Object({
    customer_organization_id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    customer_person_id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    old_mandate_id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    mandate_id: t.String(),
    signed_at: t.Date(),
    electronic_signature: t.Optional(t.String()),
    customer_name: t.Optional(t.String()),
    iban: t.String(),
    bic: t.String(),
    is_first: t.Optional(t.Boolean()),
  }),
  appPaymentsSepacredittransferPreviewParams: t.Object({
    appId: t.Integer({ maximum: 9007199254740991 }),
  }),
  appPaymentsSepacredittransferPreviewQuery: t.Object({
    ids: t.Array(t.Integer({ maximum: 9007199254740991 })),
  }),
  appPaymentsSepacredittransferPreviewResponse200: t.Object({}),
  appPaymentsSepacredittransferDownloadParams: t.Object({
    appId: t.Integer({ maximum: 9007199254740991 }),
  }),
  appPaymentsSepacredittransferDownloadQuery: t.Object({
    ids: t.Array(t.Integer({ maximum: 9007199254740991 })),
    amounts: t.Optional(t.Array(t.Integer({ maximum: 9007199254740991 }))),
    debtor_name: t.Optional(t.String()),
    debtor_iban: t.Optional(t.String()),
    debtor_bic: t.Optional(t.String()),
    btchBookg: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  appPaymentsSepadirectdebitPreviewParams: t.Object({
    appId: t.Integer({ maximum: 9007199254740991 }),
  }),
  appPaymentsSepadirectdebitPreviewQuery: t.Object({
    invoices_ids: t.Array(t.Integer({ maximum: 9007199254740991 })),
  }),
  appPaymentsSepadirectdebitPreviewResponse200: t.Object({}),
  appPaymentsSepadirectdebitDownloadParams: t.Object({
    appId: t.Integer({ maximum: 9007199254740991 }),
  }),
  appPaymentsSepadirectdebitDownloadQuery: t.Object({
    invoices_ids: t.Array(t.Integer({ maximum: 9007199254740991 })),
    amounts: t.Optional(t.Array(t.Integer({ maximum: 9007199254740991 }))),
    creditor_name: t.Optional(t.String()),
    creditor_iban: t.Optional(t.String()),
    creditor_bic: t.Optional(t.String()),
    creditor_ics: t.Optional(t.String()),
    date: t.Optional(t.Date()),
  }),
  appPaymentsSepamandatesGetParams: t.Object({
    appId: t.Integer({ maximum: 9007199254740991 }),
    id: t.Integer({ maximum: 9007199254740991 }),
  }),
  appPaymentsSepamandatesUpdateParams: t.Object({
    appId: t.Integer({ maximum: 9007199254740991 }),
    id: t.Integer({ maximum: 9007199254740991 }),
  }),
  appPaymentsSepamandatesUpdateQuery: t.Object({
    customer_organization_id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    customer_person_id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    old_mandate_id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    mandate_id: t.Optional(t.String()),
    signed_at: t.Optional(t.Date()),
    electronic_signature: t.Optional(t.String()),
    customer_name: t.Optional(t.String()),
    iban: t.Optional(t.String()),
    bic: t.Optional(t.String()),
    is_first: t.Optional(t.Boolean()),
  }),
  appPaymentsSepamandatesDeleteParams: t.Object({
    appId: t.Integer({ maximum: 9007199254740991 }),
    id: t.Integer({ maximum: 9007199254740991 }),
  }),
  appServicesStripeWebhookPingParams: t.Object({ appId: t.Integer({ maximum: 9007199254740991 }) }),
  appServicesStripeWebhookHandleParams: t.Object({
    appId: t.Integer({ maximum: 9007199254740991 }),
  }),
  appServicesYousignWebhookHandleParams: t.Object({
    appId: t.Integer({ maximum: 9007199254740991 }),
  }),
  appSettingsGetParams: t.Object({ appId: t.Integer({ maximum: 9007199254740991 }) }),
  appSettingsGetQuery: t.Object({ key: t.Optional(t.String()) }),
  appSettingsGetResponse200: t.Object({}),
  appSettingsUpdateParams: t.Object({ appId: t.Integer({ maximum: 9007199254740991 }) }),
  appSettingsUpdateQuery: t.Object({
    settings: t.Optional(
      t.Record(t.String(), t.String(), {
        example: {
          'accounting.export.journals.VE': 'VE',
          'accounting.template.color-primary': '#003B51',
        },
      }),
    ),
    key: t.Optional(t.String()),
    value: t.Optional(t.String()),
  }),
  appDocumentsSalesSignatureCreateParams: t.Object({
    appId: t.Integer({ maximum: 9007199254740991 }),
  }),
  appDocumentsSalesSignatureCreateQuery: t.Object({
    documentId: t.Integer({ maximum: 9007199254740991 }),
    email: t.String(),
    firstname: t.String(),
    lastname: t.String(),
    phone: t.String(),
  }),
  appStatisticsChartsGetParams: t.Object({
    appId: t.Integer({ maximum: 9007199254740991 }),
    type: t.String(),
  }),
  appStatisticsChartsGetQuery: t.Object({
    count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    period: t.Optional(
      t.UnionEnum(['hourly', 'daily', 'weekly', 'monthly', 'quarterly', 'yearly'], {
        default: undefined,
      }),
    ),
    start_at: t.Optional(t.Date()),
    object: t.Optional(
      t.UnionEnum(['invoice', 'quote', 'purchase', 'transaction', 'payment', 'relationship'], {
        default: undefined,
      }),
    ),
    object_property: t.Optional(t.String()),
    calcul: t.Optional(t.UnionEnum(['sum', 'avg', 'count'], { default: undefined })),
    methods: t.Optional(t.Array(t.Array(t.String(), { description: '[object_property, calcul]' }))),
    object_date_property: t.Optional(t.String()),
    group_by: t.Optional(t.Array(t.String())),
    group_by_object_name: t.Optional(t.String()),
    exclude_keys: t.Optional(t.Array(t.Integer({ maximum: 9007199254740991 }))),
    search: t.Optional(t.String()),
    filters: t.Optional(t.ObjectString({})),
    show_details: t.Optional(t.Boolean()),
  }),
  appStatisticsChartsGetResponse200: t.Array(t.Object({})),
  appStatisticsTimetablePurchasesParams: t.Object({
    appId: t.Integer({ maximum: 9007199254740991 }),
  }),
  appStatisticsTimetablePurchasesQuery: t.Object({
    detailed: t.Optional(t.Boolean({ default: false })),
    groups: t.Optional(
      t.Array(
        t.Array(t.Integer({ maximum: 9007199254740991 }), {
          description:
            'Interval like [x, y] where x, y are a number of days between today. Example, to have all invoices overdue by more than 30 days but less than 60 : [-60, -30]',
        }),
        {
          description: 'Array of intervals in days count',
          default: '[ [-730, -30], [-30, -1], [-1, 7], [7, 15], [15, 30], [30, 730] ]',
        },
      ),
    ),
  }),
  appStatisticsTimetablePurchasesResponse200: t.Array(
    t.Object({
      balance: t.Optional(t.Integer({ maximum: 9007199254740991 })),
      count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
      data: t.Optional(t.Array(PurchaseSchema)),
      interval: t.Optional(t.Array(t.Date())),
    }),
  ),
  appStatisticsTimetableSalesParams: t.Object({ appId: t.Integer({ maximum: 9007199254740991 }) }),
  appStatisticsTimetableSalesQuery: t.Object({
    detailed: t.Optional(t.Boolean({ default: false })),
    groups: t.Optional(
      t.Array(
        t.Array(t.Integer({ maximum: 9007199254740991 }), {
          description:
            'Interval like [x, y] where x, y are a number of days between today. Example, to have all invoices overdue by more than 30 days but less than 60 : [-60, -30]',
        }),
        {
          description: 'Array of intervals in days count',
          default: '[ [-730, -30], [-30, -1], [-1, 7], [7, 15], [15, 30], [30, 730] ]',
        },
      ),
    ),
  }),
  appStatisticsTimetableSalesResponse200: t.Array(
    t.Object({
      balance: t.Optional(t.Integer({ maximum: 9007199254740991 })),
      count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
      data: t.Optional(t.Array(InvoiceSchema)),
      interval: t.Optional(t.Array(t.Date())),
    }),
  ),
  appStatisticsVatGetParams: t.Object({ appId: t.Integer({ maximum: 9007199254740991 }) }),
  appStatisticsVatGetQuery: t.Object({
    detailed: t.Optional(t.Boolean({ default: false })),
    start_at: t.Optional(t.Date({ default: 'now' })),
    period: t.Optional(
      t.UnionEnum(['monthly', 'quarterly', 'half-yearly', 'yearly'], { default: undefined }),
    ),
    end_at: t.Optional(t.Date()),
  }),
  appStatisticsVatGetResponse200: t.Object({}),
  appSubscriptionAnchordateParams: t.Object({ appId: t.Integer({ maximum: 9007199254740991 }) }),
  appSubscriptionCheckoutAddSourceParams: t.Object({
    appId: t.Integer({ maximum: 9007199254740991 }),
  }),
  appSubscriptionCouponParams: t.Object({ appId: t.Integer({ maximum: 9007199254740991 }) }),
  appSubscriptionCouponQuery: t.Object({ code: t.String() }),
  appSubscriptionExtendTrialParams: t.Object({ appId: t.Integer({ maximum: 9007199254740991 }) }),
  appSubscriptionExtraEnableParams: t.Object({
    appId: t.Integer({ maximum: 9007199254740991 }),
    stripe_plan: t.String(),
  }),
  appSubscriptionPayAllParams: t.Object({ appId: t.Integer({ maximum: 9007199254740991 }) }),
  appSubscriptionGetParams: t.Object({ appId: t.Integer({ maximum: 9007199254740991 }) }),
  appSubscriptionGetResponse200: t.Object({
    extras: t.Optional(t.Array(t.String())),
    plans: t.Optional(t.Array(t.String())),
  }),
  appSubscriptionEndParams: t.Object({ appId: t.Integer({ maximum: 9007199254740991 }) }),
  appSubscriptionListParams: t.Object({ appId: t.Integer({ maximum: 9007199254740991 }) }),
  appSubscriptionListResponse200: t.Object({
    extras: t.Optional(t.Array(t.String())),
    plans: t.Optional(t.Array(t.String())),
  }),
  appSubscriptionUpcomingParams: t.Object({
    appId: t.Integer({ maximum: 9007199254740991 }),
    stripe_plan: t.String(),
  }),
  appSubscriptionUpcomingQuery: t.Object({
    stripe_coupon: t.Optional(t.Union([t.String(), t.Null()])),
  }),
  appSubscriptionPayParams: t.Object({
    appId: t.Integer({ maximum: 9007199254740991 }),
    stripe_plan: t.String(),
  }),
  appSubscriptionPayQuery: t.Object({
    stripe_source: t.Optional(t.Union([t.String(), t.Null()])),
    stripe_coupon: t.Optional(t.Union([t.String(), t.Null()])),
  }),
  appSubscriptionCheckoutParams: t.Object({
    appId: t.Integer({ maximum: 9007199254740991 }),
    stripe_plan: t.String(),
  }),
  appSubscriptionCheckoutQuery: t.Object({
    stripe_coupon: t.Optional(t.Union([t.String(), t.Null()])),
  }),
  appSubscriptionAddSourceParams: t.Object({ appId: t.Integer({ maximum: 9007199254740991 }) }),
  appSubscriptionAddSourceQuery: t.Object({ stripe_source: t.String() }),
  appSubscriptionRemoveSourceParams: t.Object({ appId: t.Integer({ maximum: 9007199254740991 }) }),
  appSubscriptionRemoveSourceQuery: t.Object({ stripe_source: t.String() }),
  appSubscriptionSetDefaultParams: t.Object({ appId: t.Integer({ maximum: 9007199254740991 }) }),
  appSubscriptionSetDefaultQuery: t.Object({ stripe_source: t.String() }),
  appStatisticsTagsGetParams: t.Object({ appId: t.Integer({ maximum: 9007199254740991 }) }),
  appStatisticsTagsGetQuery: t.Object({
    object: t.Optional(
      t.UnionEnum(['invoice', 'quote', 'purchase', 'product'], { default: undefined }),
    ),
  }),
  appStatisticsTagsGetResponse200: t.Array(t.Object({})),
  appSettingsTemplatesListParams: t.Object({ appId: t.Integer({ maximum: 9007199254740991 }) }),
  appSettingsTemplatesCreateParams: t.Object({ appId: t.Integer({ maximum: 9007199254740991 }) }),
  appSettingsTemplatesBatchParams: t.Object({ appId: t.Integer({ maximum: 9007199254740991 }) }),
  appSettingsTemplatesBatchQuery: t.Object({ data: t.Array(t.Unknown()) }),
  appSettingsTemplatesDefaultTemplateParams: t.Object({
    appId: t.Integer({ maximum: 9007199254740991 }),
  }),
  appSettingsTemplatesGetParams: t.Object({
    appId: t.Integer({ maximum: 9007199254740991 }),
    id: t.String(),
  }),
  appSettingsTemplatesUpdateParams: t.Object({
    appId: t.Integer({ maximum: 9007199254740991 }),
    id: t.String(),
  }),
  appCashflowTransactionsListParams: t.Object({ appId: t.Integer({ maximum: 9007199254740991 }) }),
  appCashflowTransactionsListQuery: t.Object({
    offset: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991 })),
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 10000, default: 10 })),
    search: t.Optional(t.String()),
    filters: t.Optional(
      t.Array(
        t.Object({
          comparator: t.Optional(
            t.UnionEnum(['=', '<', '>', '<=', '>=', '!=', 'LIKE', 'IN', 'REGEX'], {
              default: undefined,
            }),
          ),
          name: t.Optional(t.String()),
          value: t.Optional(t.String()),
        }),
      ),
    ),
    order: t.Optional(
      t.Array(
        t.Object({
          direction: t.Optional(t.UnionEnum(['asc', 'desc'], { default: undefined })),
          name: t.Optional(t.String()),
        }),
      ),
    ),
  }),
  appCashflowTransactionsListResponse200: t.Array(TransactionSchema),
  appCashflowTransactionsCreateParams: t.Object({
    appId: t.Integer({ maximum: 9007199254740991 }),
  }),
  appCashflowTransactionsCreateQuery: t.Object({
    contact_organization_id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    contact_person_id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    account_id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    cashflow_source_id: t.Integer({ maximum: 9007199254740991 }),
    contact_name: t.Optional(t.String()),
    amount: t.Integer({ maximum: 9007199254740991 }),
    method: t.Optional(
      t.UnionEnum(['check', 'transfer', 'cash', 'creditcard', 'automatic_debit', 'creditnote'], {
        default: undefined,
      }),
    ),
    received_at: t.Date(),
    label: t.Optional(t.String()),
    details: t.Optional(t.String()),
  }),
  appCashflowTransactionsBatchParams: t.Object({ appId: t.Integer({ maximum: 9007199254740991 }) }),
  appCashflowTransactionsBatchQuery: t.Object({ data: t.Array(TransactionSchema) }),
  appCashflowTransactionsGetParams: t.Object({
    appId: t.Integer({ maximum: 9007199254740991 }),
    id: t.Integer({ maximum: 9007199254740991 }),
  }),
  appCashflowTransactionsUpdateParams: t.Object({
    appId: t.Integer({ maximum: 9007199254740991 }),
    id: t.Integer({ maximum: 9007199254740991 }),
  }),
  appCashflowTransactionsUpdateQuery: t.Object({
    contact_organization_id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    contact_person_id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    account_id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    cashflow_source_id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    contact_name: t.Optional(t.String()),
    amount: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    method: t.Optional(
      t.UnionEnum(['check', 'transfer', 'cash', 'creditcard', 'automatic_debit', 'creditnote'], {
        default: undefined,
      }),
    ),
    received_at: t.Optional(t.Date()),
    label: t.Optional(t.String()),
    details: t.Optional(t.String()),
  }),
  appCashflowTransactionsDeleteParams: t.Object({
    appId: t.Integer({ maximum: 9007199254740991 }),
    id: t.Integer({ maximum: 9007199254740991 }),
  }),
  appCashflowTransactionsAttachParams: t.Object({
    appId: t.Integer({ maximum: 9007199254740991 }),
    id: t.Integer({ maximum: 9007199254740991 }),
  }),
  appCashflowTransactionsAttachQuery: t.Object({ file: t.Optional(t.File()) }),
  appCashflowTransactionsDetachParams: t.Object({
    appId: t.Integer({ maximum: 9007199254740991 }),
    id: t.Integer({ maximum: 9007199254740991 }),
  }),
  appCashflowTransactionsDetachQuery: t.Object({
    file_id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  appPaymentsUrssaftiersAuthParams: t.Object({ appId: t.Integer({ maximum: 9007199254740991 }) }),
  appPaymentsUrssaftiersAuthQuery: t.Object({ client_id: t.String(), client_secret: t.String() }),
  appPaymentsUrssaftiersGetStatusParams: t.Object({
    appId: t.Integer({ maximum: 9007199254740991 }),
  }),
  appPaymentsUrssaftiersGetStatusQuery: t.Object({
    invoices_ids: t.Array(t.Integer({ maximum: 9007199254740991 })),
  }),
  appPaymentsUrssaftiersGetStatusResponse200: t.Object({}),
  appPaymentsUrssaftiersSendPaymentsParams: t.Object({
    appId: t.Integer({ maximum: 9007199254740991 }),
  }),
  appPaymentsUrssaftiersPreviewParams: t.Object({
    appId: t.Integer({ maximum: 9007199254740991 }),
  }),
  appPaymentsUrssaftiersPreviewQuery: t.Object({
    type: t.UnionEnum(['invoice', 'quote', 'contact'], { default: undefined }),
    ids: t.Array(t.Integer({ maximum: 9007199254740991 })),
  }),
  appPaymentsUrssaftiersPreviewResponse200: t.Object({}),
  appPaymentsUrssaftiersRegisterCustomerParams: t.Object({
    appId: t.Integer({ maximum: 9007199254740991 }),
  }),
} as const

export type AppsModel = { [k in keyof typeof AppsModel]: UnwrapSchema<(typeof AppsModel)[k]> }
