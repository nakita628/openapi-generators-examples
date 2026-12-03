import { t, type UnwrapSchema } from 'elysia'
import {
  CurrencySchema,
  CustomerAppDataSchema,
  CustomerAppDataCreateOrUpdateItemSchema,
  EntitlementSchema,
  EntitlementGrantSchema,
  FilterIDExactSchema,
  FilterStringSchema,
  FilterTimeSchema,
  GrantPaginatedResponseSchema,
  IngestedEventSchema,
  InvoiceSchema,
  MeterSchema,
  PortalTokenSchema,
  SubjectSchema,
  SubjectUpsertSchema,
  SubscriptionAddonSchema,
  SubscriptionTimingSchema,
} from '../../components/schemas'

export const ApiModel = {
  listAddonsQuery: t.Object({
    includeDeleted: t.Optional(t.Boolean({ default: false })),
    id: t.Optional(
      t.Array(
        t.String({
          pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
          example: '01G65Z755AFWAKHE12NY0CQ9FH',
          description: 'ULID (Universally Unique Lexicographically Sortable Identifier).',
        }),
      ),
    ),
    key: t.Optional(
      t.Array(
        t.String({
          pattern: '^[a-z0-9]+(?:_[a-z0-9]+)*$',
          minLength: 1,
          maxLength: 64,
          description: 'A key is a unique string that is used to identify a resource.',
        }),
      ),
    ),
    keyVersion: t.Optional(t.Record(t.String(), t.Array(t.Integer({ maximum: 9007199254740991 })))),
    status: t.Optional(
      t.Array(
        t.UnionEnum(['draft', 'active', 'archived'], {
          description:
            'The status of the add-on defined by the effectiveFrom and effectiveTo properties.',
          default: undefined,
        }),
      ),
    ),
    currency: t.Optional(
      t.Array(
        t.String({
          pattern: '^[A-Z]{3}$',
          minLength: 3,
          maxLength: 3,
          example: 'USD',
          description:
            'Three-letter [ISO4217](https://www.iso.org/iso-4217-currency-codes.html) currency code.\nCustom three-letter currency codes are also supported for convenience.',
        }),
      ),
    ),
    page: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991, default: 1 })),
    pageSize: t.Optional(t.Integer({ minimum: 1, maximum: 1000, default: 100 })),
    order: t.Optional(
      t.UnionEnum(['ASC', 'DESC'], { description: 'The order direction.', default: undefined }),
    ),
    orderBy: t.Optional(
      t.UnionEnum(['id', 'key', 'version', 'created_at', 'updated_at'], {
        description: 'Order by options for add-ons.',
        default: undefined,
      }),
    ),
  }),
  getAddonParams: t.Object({
    addonId: t.String({
      pattern: '^[a-z0-9]+(?:_[a-z0-9]+)*$|^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
      minLength: 1,
      maxLength: 64,
    }),
  }),
  getAddonQuery: t.Object({ includeLatest: t.Optional(t.Boolean({ default: false })) }),
  updateAddonParams: t.Object({
    addonId: t.String({
      pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
      example: '01G65Z755AFWAKHE12NY0CQ9FH',
    }),
  }),
  deleteAddonParams: t.Object({
    addonId: t.String({
      pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
      example: '01G65Z755AFWAKHE12NY0CQ9FH',
    }),
  }),
  archiveAddonParams: t.Object({
    addonId: t.String({
      pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
      example: '01G65Z755AFWAKHE12NY0CQ9FH',
    }),
  }),
  publishAddonParams: t.Object({
    addonId: t.String({
      pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
      example: '01G65Z755AFWAKHE12NY0CQ9FH',
    }),
  }),
  listAppsQuery: t.Object({
    page: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991, default: 1 })),
    pageSize: t.Optional(t.Integer({ minimum: 1, maximum: 1000, default: 100 })),
  }),
  appCustomInvoicingDraftSynchronizedParams: t.Object({
    invoiceId: t.String({
      pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
      example: '01G65Z755AFWAKHE12NY0CQ9FH',
    }),
  }),
  appCustomInvoicingIssuingSynchronizedParams: t.Object({
    invoiceId: t.String({
      pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
      example: '01G65Z755AFWAKHE12NY0CQ9FH',
    }),
  }),
  appCustomInvoicingUpdatePaymentStatusParams: t.Object({
    invoiceId: t.String({
      pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
      example: '01G65Z755AFWAKHE12NY0CQ9FH',
    }),
  }),
  getAppParams: t.Object({
    id: t.String({
      pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
      example: '01G65Z755AFWAKHE12NY0CQ9FH',
    }),
  }),
  updateAppParams: t.Object({
    id: t.String({
      pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
      example: '01G65Z755AFWAKHE12NY0CQ9FH',
    }),
  }),
  uninstallAppParams: t.Object({
    id: t.String({
      pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
      example: '01G65Z755AFWAKHE12NY0CQ9FH',
    }),
  }),
  updateStripeAPIKeyParams: t.Object({
    id: t.String({
      pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
      example: '01G65Z755AFWAKHE12NY0CQ9FH',
    }),
  }),
  appStripeWebhookParams: t.Object({
    id: t.String({
      pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
      example: '01G65Z755AFWAKHE12NY0CQ9FH',
    }),
  }),
  listBillingProfileCustomerOverridesQuery: t.Object({
    billingProfile: t.Optional(
      t.Array(
        t.String({
          pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
          example: '01G65Z755AFWAKHE12NY0CQ9FH',
          description: 'ULID (Universally Unique Lexicographically Sortable Identifier).',
        }),
      ),
    ),
    customersWithoutPinnedProfile: t.Optional(t.Boolean()),
    includeAllCustomers: t.Optional(t.Boolean({ default: true })),
    customerId: t.Optional(
      t.Array(
        t.String({
          pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
          example: '01G65Z755AFWAKHE12NY0CQ9FH',
          description: 'ULID (Universally Unique Lexicographically Sortable Identifier).',
        }),
      ),
    ),
    customerName: t.Optional(t.String()),
    customerKey: t.Optional(t.String()),
    customerPrimaryEmail: t.Optional(t.String()),
    expand: t.Optional(
      t.Array(
        t.UnionEnum(['apps', 'customer'], {
          description: 'CustomerOverrideExpand specifies the parts of the profile to expand.',
          default: undefined,
        }),
      ),
    ),
    order: t.Optional(
      t.UnionEnum(['ASC', 'DESC'], { description: 'The order direction.', default: undefined }),
    ),
    orderBy: t.Optional(
      t.UnionEnum(
        ['customerId', 'customerName', 'customerKey', 'customerPrimaryEmail', 'customerCreatedAt'],
        { description: 'Order by options for customers.', default: undefined },
      ),
    ),
    page: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991, default: 1 })),
    pageSize: t.Optional(t.Integer({ minimum: 1, maximum: 1000, default: 100 })),
  }),
  getBillingProfileCustomerOverrideParams: t.Object({
    customerId: t.String({
      pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
      example: '01G65Z755AFWAKHE12NY0CQ9FH',
    }),
  }),
  getBillingProfileCustomerOverrideQuery: t.Object({
    expand: t.Optional(
      t.Array(
        t.UnionEnum(['apps', 'customer'], {
          description: 'CustomerOverrideExpand specifies the parts of the profile to expand.',
          default: undefined,
        }),
      ),
    ),
  }),
  upsertBillingProfileCustomerOverrideParams: t.Object({
    customerId: t.String({
      pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
      example: '01G65Z755AFWAKHE12NY0CQ9FH',
    }),
  }),
  deleteBillingProfileCustomerOverrideParams: t.Object({
    customerId: t.String({
      pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
      example: '01G65Z755AFWAKHE12NY0CQ9FH',
    }),
  }),
  createPendingInvoiceLineParams: t.Object({
    customerId: t.String({
      pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
      example: '01G65Z755AFWAKHE12NY0CQ9FH',
    }),
  }),
  simulateInvoiceParams: t.Object({
    customerId: t.String({
      pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
      example: '01G65Z755AFWAKHE12NY0CQ9FH',
    }),
  }),
  listInvoicesQuery: t.Object({
    statuses: t.Optional(
      t.Array(
        t.UnionEnum(
          [
            'gathering',
            'draft',
            'issuing',
            'issued',
            'payment_processing',
            'overdue',
            'paid',
            'uncollectible',
            'voided',
          ],
          { description: 'InvoiceStatus describes the status of an invoice.', default: undefined },
        ),
      ),
    ),
    extendedStatuses: t.Optional(t.Array(t.String())),
    issuedAfter: t.Optional(t.Date({ example: '2023-01-01T01:01:01.001Z' })),
    issuedBefore: t.Optional(t.Date({ example: '2023-01-01T01:01:01.001Z' })),
    periodStartAfter: t.Optional(t.Date({ example: '2023-01-01T01:01:01.001Z' })),
    periodStartBefore: t.Optional(t.Date({ example: '2023-01-01T01:01:01.001Z' })),
    createdAfter: t.Optional(t.Date({ example: '2023-01-01T01:01:01.001Z' })),
    createdBefore: t.Optional(t.Date({ example: '2023-01-01T01:01:01.001Z' })),
    expand: t.Optional(
      t.Array(
        t.UnionEnum(['lines', 'preceding', 'workflow.apps'], {
          description:
            'InvoiceExpand specifies the parts of the invoice to expand in the list output.',
          default: undefined,
        }),
      ),
    ),
    customers: t.Optional(
      t.Array(
        t.String({
          pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
          example: '01G65Z755AFWAKHE12NY0CQ9FH',
          description: 'ULID (Universally Unique Lexicographically Sortable Identifier).',
        }),
      ),
    ),
    includeDeleted: t.Optional(t.Boolean()),
    page: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991, default: 1 })),
    pageSize: t.Optional(t.Integer({ minimum: 1, maximum: 1000, default: 100 })),
    order: t.Optional(
      t.UnionEnum(['ASC', 'DESC'], { description: 'The order direction.', default: undefined }),
    ),
    orderBy: t.Optional(
      t.UnionEnum(
        ['customer.name', 'issuedAt', 'status', 'createdAt', 'updatedAt', 'periodStart'],
        {
          description: 'InvoiceOrderBy specifies the ordering options for invoice listing.',
          default: undefined,
        },
      ),
    ),
  }),
  invoicePendingLinesActionResponse201: t.Array(InvoiceSchema),
  getInvoiceParams: t.Object({
    invoiceId: t.String({
      pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
      example: '01G65Z755AFWAKHE12NY0CQ9FH',
    }),
  }),
  getInvoiceQuery: t.Object({
    expand: t.Optional(
      t.Array(
        t.UnionEnum(['lines', 'preceding', 'workflow.apps'], {
          description:
            'InvoiceExpand specifies the parts of the invoice to expand in the list output.',
          default: undefined,
        }),
        { default: ['lines'] },
      ),
    ),
    includeDeletedLines: t.Optional(t.Boolean({ default: false })),
  }),
  updateInvoiceParams: t.Object({
    invoiceId: t.String({
      pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
      example: '01G65Z755AFWAKHE12NY0CQ9FH',
    }),
  }),
  deleteInvoiceParams: t.Object({
    invoiceId: t.String({
      pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
      example: '01G65Z755AFWAKHE12NY0CQ9FH',
    }),
  }),
  advanceInvoiceActionParams: t.Object({
    invoiceId: t.String({
      pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
      example: '01G65Z755AFWAKHE12NY0CQ9FH',
    }),
  }),
  approveInvoiceActionParams: t.Object({
    invoiceId: t.String({
      pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
      example: '01G65Z755AFWAKHE12NY0CQ9FH',
    }),
  }),
  retryInvoiceActionParams: t.Object({
    invoiceId: t.String({
      pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
      example: '01G65Z755AFWAKHE12NY0CQ9FH',
    }),
  }),
  snapshotQuantitiesInvoiceActionParams: t.Object({
    invoiceId: t.String({
      pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
      example: '01G65Z755AFWAKHE12NY0CQ9FH',
    }),
  }),
  recalculateInvoiceTaxActionParams: t.Object({
    invoiceId: t.String({
      pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
      example: '01G65Z755AFWAKHE12NY0CQ9FH',
    }),
  }),
  voidInvoiceActionParams: t.Object({
    invoiceId: t.String({
      pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
      example: '01G65Z755AFWAKHE12NY0CQ9FH',
    }),
  }),
  listBillingProfilesQuery: t.Object({
    includeArchived: t.Optional(t.Boolean({ default: false })),
    expand: t.Optional(
      t.Array(
        t.Literal('apps', {
          description: 'BillingProfileExpand details what profile fields to expand',
        }),
      ),
    ),
    page: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991, default: 1 })),
    pageSize: t.Optional(t.Integer({ minimum: 1, maximum: 1000, default: 100 })),
    order: t.Optional(
      t.UnionEnum(['ASC', 'DESC'], { description: 'The order direction.', default: undefined }),
    ),
    orderBy: t.Optional(
      t.UnionEnum(['createdAt', 'updatedAt', 'default', 'name'], {
        description: 'BillingProfileOrderBy specifies the ordering options for profiles',
        default: undefined,
      }),
    ),
  }),
  getBillingProfileParams: t.Object({
    id: t.String({
      pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
      example: '01G65Z755AFWAKHE12NY0CQ9FH',
    }),
  }),
  getBillingProfileQuery: t.Object({
    expand: t.Optional(
      t.Array(
        t.Literal('apps', {
          description: 'BillingProfileExpand details what profile fields to expand',
        }),
      ),
    ),
  }),
  updateBillingProfileParams: t.Object({
    id: t.String({
      pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
      example: '01G65Z755AFWAKHE12NY0CQ9FH',
    }),
  }),
  deleteBillingProfileParams: t.Object({
    id: t.String({
      pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
      example: '01G65Z755AFWAKHE12NY0CQ9FH',
    }),
  }),
  listCustomersQuery: t.Object({
    page: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991, default: 1 })),
    pageSize: t.Optional(t.Integer({ minimum: 1, maximum: 1000, default: 100 })),
    order: t.Optional(
      t.UnionEnum(['ASC', 'DESC'], { description: 'The order direction.', default: undefined }),
    ),
    orderBy: t.Optional(
      t.UnionEnum(['id', 'name', 'createdAt'], {
        description: 'Order by options for customers.',
        default: undefined,
      }),
    ),
    includeDeleted: t.Optional(t.Boolean({ default: false })),
    key: t.Optional(t.String()),
    name: t.Optional(t.String()),
    primaryEmail: t.Optional(t.String()),
    subject: t.Optional(t.String()),
    planKey: t.Optional(t.String()),
    expand: t.Optional(
      t.Array(
        t.Literal('subscriptions', {
          description:
            'CustomerExpand specifies the parts of the customer to expand in the list output.',
        }),
      ),
    ),
  }),
  getCustomerParams: t.Object({
    customerIdOrKey: t.Union(
      [
        t.String({
          pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
          example: '01G65Z755AFWAKHE12NY0CQ9FH',
          description: 'ULID (Universally Unique Lexicographically Sortable Identifier).',
        }),
        t.String({
          minLength: 1,
          maxLength: 256,
          description: 'ExternalKey is a looser version of key.',
        }),
      ],
      {
        description:
          'ULID (Universally Unique Lexicographically Sortable Identifier) or external unique key.',
      },
    ),
  }),
  getCustomerQuery: t.Object({
    expand: t.Optional(
      t.Array(
        t.Literal('subscriptions', {
          description:
            'CustomerExpand specifies the parts of the customer to expand in the list output.',
        }),
      ),
    ),
  }),
  updateCustomerParams: t.Object({
    customerIdOrKey: t.Union(
      [
        t.String({
          pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
          example: '01G65Z755AFWAKHE12NY0CQ9FH',
          description: 'ULID (Universally Unique Lexicographically Sortable Identifier).',
        }),
        t.String({
          minLength: 1,
          maxLength: 256,
          description: 'ExternalKey is a looser version of key.',
        }),
      ],
      {
        description:
          'ULID (Universally Unique Lexicographically Sortable Identifier) or external unique key.',
      },
    ),
  }),
  deleteCustomerParams: t.Object({
    customerIdOrKey: t.Union(
      [
        t.String({
          pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
          example: '01G65Z755AFWAKHE12NY0CQ9FH',
          description: 'ULID (Universally Unique Lexicographically Sortable Identifier).',
        }),
        t.String({
          minLength: 1,
          maxLength: 256,
          description: 'ExternalKey is a looser version of key.',
        }),
      ],
      {
        description:
          'ULID (Universally Unique Lexicographically Sortable Identifier) or external unique key.',
      },
    ),
  }),
  getCustomerAccessParams: t.Object({
    customerIdOrKey: t.Union(
      [
        t.String({
          pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
          example: '01G65Z755AFWAKHE12NY0CQ9FH',
          description: 'ULID (Universally Unique Lexicographically Sortable Identifier).',
        }),
        t.String({
          minLength: 1,
          maxLength: 256,
          description: 'ExternalKey is a looser version of key.',
        }),
      ],
      {
        description:
          'ULID (Universally Unique Lexicographically Sortable Identifier) or external unique key.',
      },
    ),
  }),
  listCustomerAppDataParams: t.Object({
    customerIdOrKey: t.Union(
      [
        t.String({
          pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
          example: '01G65Z755AFWAKHE12NY0CQ9FH',
          description: 'ULID (Universally Unique Lexicographically Sortable Identifier).',
        }),
        t.String({
          minLength: 1,
          maxLength: 256,
          description: 'ExternalKey is a looser version of key.',
        }),
      ],
      {
        description:
          'ULID (Universally Unique Lexicographically Sortable Identifier) or external unique key.',
      },
    ),
  }),
  listCustomerAppDataQuery: t.Object({
    page: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991, default: 1 })),
    pageSize: t.Optional(t.Integer({ minimum: 1, maximum: 1000, default: 100 })),
    type: t.Optional(
      t.UnionEnum(['stripe', 'sandbox', 'custom_invoicing'], {
        description: 'Type of the app.',
        default: undefined,
      }),
    ),
  }),
  upsertCustomerAppDataParams: t.Object({
    customerIdOrKey: t.Union(
      [
        t.String({
          pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
          example: '01G65Z755AFWAKHE12NY0CQ9FH',
          description: 'ULID (Universally Unique Lexicographically Sortable Identifier).',
        }),
        t.String({
          minLength: 1,
          maxLength: 256,
          description: 'ExternalKey is a looser version of key.',
        }),
      ],
      {
        description:
          'ULID (Universally Unique Lexicographically Sortable Identifier) or external unique key.',
      },
    ),
  }),
  upsertCustomerAppDataBody: t.Array(CustomerAppDataCreateOrUpdateItemSchema),
  upsertCustomerAppDataResponse200: t.Array(CustomerAppDataSchema),
  deleteCustomerAppDataParams: t.Object({
    customerIdOrKey: t.Union(
      [
        t.String({
          pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
          example: '01G65Z755AFWAKHE12NY0CQ9FH',
          description: 'ULID (Universally Unique Lexicographically Sortable Identifier).',
        }),
        t.String({
          minLength: 1,
          maxLength: 256,
          description: 'ExternalKey is a looser version of key.',
        }),
      ],
      {
        description:
          'ULID (Universally Unique Lexicographically Sortable Identifier) or external unique key.',
      },
    ),
    appId: t.String({
      pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
      example: '01G65Z755AFWAKHE12NY0CQ9FH',
    }),
  }),
  getCustomerEntitlementValueParams: t.Object({
    customerIdOrKey: t.Union(
      [
        t.String({
          pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
          example: '01G65Z755AFWAKHE12NY0CQ9FH',
          description: 'ULID (Universally Unique Lexicographically Sortable Identifier).',
        }),
        t.String({
          minLength: 1,
          maxLength: 256,
          description: 'ExternalKey is a looser version of key.',
        }),
      ],
      {
        description:
          'ULID (Universally Unique Lexicographically Sortable Identifier) or external unique key.',
      },
    ),
    featureKey: t.String({ pattern: '^[a-z0-9]+(?:_[a-z0-9]+)*$', minLength: 1, maxLength: 64 }),
  }),
  getCustomerEntitlementValueQuery: t.Object({
    time: t.Optional(t.Date({ example: '2023-01-01T01:01:01.001Z' })),
  }),
  getCustomerStripeAppDataParams: t.Object({
    customerIdOrKey: t.Union(
      [
        t.String({
          pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
          example: '01G65Z755AFWAKHE12NY0CQ9FH',
          description: 'ULID (Universally Unique Lexicographically Sortable Identifier).',
        }),
        t.String({
          minLength: 1,
          maxLength: 256,
          description: 'ExternalKey is a looser version of key.',
        }),
      ],
      {
        description:
          'ULID (Universally Unique Lexicographically Sortable Identifier) or external unique key.',
      },
    ),
  }),
  upsertCustomerStripeAppDataParams: t.Object({
    customerIdOrKey: t.Union(
      [
        t.String({
          pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
          example: '01G65Z755AFWAKHE12NY0CQ9FH',
          description: 'ULID (Universally Unique Lexicographically Sortable Identifier).',
        }),
        t.String({
          minLength: 1,
          maxLength: 256,
          description: 'ExternalKey is a looser version of key.',
        }),
      ],
      {
        description:
          'ULID (Universally Unique Lexicographically Sortable Identifier) or external unique key.',
      },
    ),
  }),
  createCustomerStripePortalSessionParams: t.Object({
    customerIdOrKey: t.Union(
      [
        t.String({
          pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
          example: '01G65Z755AFWAKHE12NY0CQ9FH',
          description: 'ULID (Universally Unique Lexicographically Sortable Identifier).',
        }),
        t.String({
          minLength: 1,
          maxLength: 256,
          description: 'ExternalKey is a looser version of key.',
        }),
      ],
      {
        description:
          'ULID (Universally Unique Lexicographically Sortable Identifier) or external unique key.',
      },
    ),
  }),
  listCustomerSubscriptionsParams: t.Object({
    customerIdOrKey: t.Union(
      [
        t.String({
          pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
          example: '01G65Z755AFWAKHE12NY0CQ9FH',
          description: 'ULID (Universally Unique Lexicographically Sortable Identifier).',
        }),
        t.String({
          minLength: 1,
          maxLength: 256,
          description: 'ExternalKey is a looser version of key.',
        }),
      ],
      {
        description:
          'ULID (Universally Unique Lexicographically Sortable Identifier) or external unique key.',
      },
    ),
  }),
  listCustomerSubscriptionsQuery: t.Object({
    status: t.Optional(
      t.Array(
        t.UnionEnum(['active', 'inactive', 'canceled', 'scheduled'], {
          description: 'Subscription status.',
          default: undefined,
        }),
      ),
    ),
    order: t.Optional(
      t.UnionEnum(['ASC', 'DESC'], { description: 'The order direction.', default: undefined }),
    ),
    orderBy: t.Optional(
      t.UnionEnum(['activeFrom', 'activeTo'], {
        description: 'Order by options for customer subscriptions.',
        default: undefined,
      }),
    ),
    page: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991, default: 1 })),
    pageSize: t.Optional(t.Integer({ minimum: 1, maximum: 1000, default: 100 })),
  }),
  listEntitlementsQuery: t.Object({
    feature: t.Optional(t.Array(t.String())),
    subject: t.Optional(t.Array(t.String())),
    entitlementType: t.Optional(
      t.Array(
        t.UnionEnum(['metered', 'boolean', 'static'], {
          description: 'Type of the entitlement.',
          deprecated: true,
          default: undefined,
        }),
      ),
    ),
    excludeInactive: t.Optional(t.Boolean({ default: false })),
    page: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991, default: 1 })),
    pageSize: t.Optional(t.Integer({ minimum: 1, maximum: 1000, default: 100 })),
    offset: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 0 })),
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 1000, default: 100 })),
    order: t.Optional(
      t.UnionEnum(['ASC', 'DESC'], { description: 'The order direction.', default: undefined }),
    ),
    orderBy: t.Optional(
      t.UnionEnum(['createdAt', 'updatedAt'], {
        description: 'Order by options for entitlements.',
        default: undefined,
      }),
    ),
  }),
  getEntitlementByIdParams: t.Object({
    entitlementId: t.String({
      pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
      example: '01G65Z755AFWAKHE12NY0CQ9FH',
    }),
  }),
  listEventsQuery: t.Object({
    clientId: t.Optional(t.String({ minLength: 1, maxLength: 36 })),
    ingestedAtFrom: t.Optional(t.Date()),
    ingestedAtTo: t.Optional(t.Date()),
    id: t.Optional(t.String()),
    subject: t.Optional(t.String()),
    customerId: t.Optional(
      t.Array(
        t.String({
          pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
          example: '01G65Z755AFWAKHE12NY0CQ9FH',
          description: 'ULID (Universally Unique Lexicographically Sortable Identifier).',
        }),
      ),
    ),
    from: t.Optional(t.Date()),
    to: t.Optional(t.Date()),
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 100, default: 100 })),
  }),
  listEventsResponse200: t.Array(IngestedEventSchema),
  listFeaturesQuery: t.Object({
    meterSlug: t.Optional(t.Array(t.String())),
    includeArchived: t.Optional(t.Boolean({ default: false })),
    page: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991, default: 1 })),
    pageSize: t.Optional(t.Integer({ minimum: 1, maximum: 1000, default: 100 })),
    offset: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 0 })),
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 1000, default: 100 })),
    order: t.Optional(
      t.UnionEnum(['ASC', 'DESC'], { description: 'The order direction.', default: undefined }),
    ),
    orderBy: t.Optional(
      t.UnionEnum(['id', 'key', 'name', 'createdAt', 'updatedAt'], {
        description: 'Order by options for features.',
        default: undefined,
      }),
    ),
  }),
  getFeatureParams: t.Object({ featureId: t.String() }),
  deleteFeatureParams: t.Object({ featureId: t.String() }),
  listGrantsQuery: t.Object({
    feature: t.Optional(t.Array(t.String())),
    subject: t.Optional(t.Array(t.String())),
    includeDeleted: t.Optional(t.Boolean({ default: false })),
    page: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991, default: 1 })),
    pageSize: t.Optional(t.Integer({ minimum: 1, maximum: 1000, default: 100 })),
    offset: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 0 })),
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 1000, default: 100 })),
    order: t.Optional(
      t.UnionEnum(['ASC', 'DESC'], { description: 'The order direction.', default: undefined }),
    ),
    orderBy: t.Optional(
      t.UnionEnum(['id', 'createdAt', 'updatedAt'], {
        description: 'Order by options for grants.',
        default: undefined,
      }),
    ),
  }),
  listGrantsResponse200: t.Union([t.Array(EntitlementGrantSchema), GrantPaginatedResponseSchema]),
  voidGrantParams: t.Object({ grantId: t.String() }),
  voidGrantQuery: t.Object({ at: t.Optional(t.Date({ example: '2023-01-01T01:01:01.001Z' })) }),
  listCurrenciesResponse200: t.Array(CurrencySchema),
  getProgressParams: t.Object({ id: t.String() }),
  listMarketplaceListingsQuery: t.Object({
    page: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991, default: 1 })),
    pageSize: t.Optional(t.Integer({ minimum: 1, maximum: 1000, default: 100 })),
  }),
  getMarketplaceListingParams: t.Object({
    type: t.UnionEnum(['stripe', 'sandbox', 'custom_invoicing'], {
      description: 'Type of the app.',
      default: undefined,
    }),
  }),
  marketplaceAppInstallParams: t.Object({
    type: t.UnionEnum(['stripe', 'sandbox', 'custom_invoicing'], {
      description: 'Type of the app.',
      default: undefined,
    }),
  }),
  marketplaceAppAPIKeyInstallParams: t.Object({
    type: t.UnionEnum(['stripe', 'sandbox', 'custom_invoicing'], {
      description: 'Type of the app.',
      default: undefined,
    }),
  }),
  marketplaceAppAPIKeyInstallBody: t.Object({
    name: t.Optional(
      t.String({
        description:
          "Name of the application to install.\n\nIf name is not provided defaults to the marketplace listing's name.",
      }),
    ),
    createBillingProfile: t.Optional(
      t.Boolean({
        description:
          'If true, a billing profile will be created for the app.\nThe Stripe app will be also set as the default billing profile if the current default is a Sandbox app.\nCustom Invoicing apps use the Auto Collection preset with an OpenMeter supplier\nin the US (postal code 94114), without replacing the default profile.',
        default: true,
      }),
    ),
    apiKey: t.String({
      description: 'The API key for the provider.\nFor example, the Stripe API key.',
    }),
  }),
  marketplaceOAuth2InstallGetURLParams: t.Object({
    type: t.UnionEnum(['stripe', 'sandbox', 'custom_invoicing'], {
      description: 'Type of the app.',
      default: undefined,
    }),
  }),
  marketplaceOAuth2InstallAuthorizeParams: t.Object({
    type: t.UnionEnum(['stripe', 'sandbox', 'custom_invoicing'], {
      description: 'Type of the app.',
      default: undefined,
    }),
  }),
  marketplaceOAuth2InstallAuthorizeQuery: t.Object({
    state: t.Optional(t.String()),
    code: t.Optional(t.String()),
    error: t.Optional(
      t.UnionEnum(
        [
          'invalid_request',
          'unauthorized_client',
          'access_denied',
          'unsupported_response_type',
          'invalid_scope',
          'server_error',
          'temporarily_unavailable',
        ],
        { description: 'OAuth2 authorization code grant error types.', default: undefined },
      ),
    ),
    error_description: t.Optional(t.String()),
    error_uri: t.Optional(t.String()),
  }),
  listMetersQuery: t.Object({
    page: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991, default: 1 })),
    pageSize: t.Optional(t.Integer({ minimum: 1, maximum: 1000, default: 100 })),
    order: t.Optional(
      t.UnionEnum(['ASC', 'DESC'], { description: 'The order direction.', default: undefined }),
    ),
    orderBy: t.Optional(
      t.UnionEnum(['key', 'name', 'aggregation', 'createdAt', 'updatedAt'], {
        description: 'Order by options for meters.',
        default: undefined,
      }),
    ),
    includeDeleted: t.Optional(t.Boolean({ default: false })),
  }),
  listMetersResponse200: t.Array(MeterSchema),
  getMeterParams: t.Object({
    meterIdOrSlug: t.String({
      pattern: '^[a-z0-9]+(?:_[a-z0-9]+)*$|^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
      minLength: 1,
      maxLength: 64,
    }),
  }),
  updateMeterParams: t.Object({
    meterIdOrSlug: t.String({
      pattern: '^[a-z0-9]+(?:_[a-z0-9]+)*$|^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
      minLength: 1,
      maxLength: 64,
    }),
  }),
  deleteMeterParams: t.Object({
    meterIdOrSlug: t.String({
      pattern: '^[a-z0-9]+(?:_[a-z0-9]+)*$|^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
      minLength: 1,
      maxLength: 64,
    }),
  }),
  listMeterGroupByValuesParams: t.Object({
    meterIdOrSlug: t.String({
      pattern: '^[a-z0-9]+(?:_[a-z0-9]+)*$|^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
      minLength: 1,
      maxLength: 64,
    }),
    groupByKey: t.String(),
  }),
  listMeterGroupByValuesQuery: t.Object({
    from: t.Optional(t.Date({ example: '2023-01-01T01:01:01.001Z' })),
    to: t.Optional(t.Date({ example: '2023-01-01T01:01:01.001Z' })),
  }),
  listMeterGroupByValuesResponse200: t.Array(t.String()),
  queryMeterParams: t.Object({
    meterIdOrSlug: t.String({
      pattern: '^[a-z0-9]+(?:_[a-z0-9]+)*$|^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
      minLength: 1,
      maxLength: 64,
    }),
  }),
  queryMeterQuery: t.Object({
    clientId: t.Optional(t.String({ minLength: 1, maxLength: 36 })),
    from: t.Optional(t.Date({ example: '2023-01-01T01:01:01.001Z' })),
    to: t.Optional(t.Date({ example: '2023-01-01T01:01:01.001Z' })),
    windowSize: t.Optional(
      t.UnionEnum(['MINUTE', 'HOUR', 'DAY', 'MONTH'], {
        description: 'Aggregation window size.',
        default: undefined,
      }),
    ),
    windowTimeZone: t.Optional(t.String({ default: 'UTC' })),
    subject: t.Optional(t.Array(t.String())),
    filterCustomerId: t.Optional(t.Array(t.String(), { maxItems: 100 })),
    filterGroupBy: t.Optional(t.Record(t.String(), t.String())),
    advancedMeterGroupByFilters: t.Optional(
      t.Record(t.String(), FilterStringSchema, { title: 'Advanced meter group by filters' }),
    ),
    groupBy: t.Optional(t.Array(t.String())),
  }),
  queryMeterPostParams: t.Object({
    meterIdOrSlug: t.String({
      pattern: '^[a-z0-9]+(?:_[a-z0-9]+)*$|^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
      minLength: 1,
      maxLength: 64,
    }),
  }),
  listMeterSubjectsParams: t.Object({
    meterIdOrSlug: t.String({
      pattern: '^[a-z0-9]+(?:_[a-z0-9]+)*$|^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
      minLength: 1,
      maxLength: 64,
    }),
  }),
  listMeterSubjectsQuery: t.Object({
    from: t.Optional(t.Date({ example: '2023-01-01T01:01:01.001Z' })),
    to: t.Optional(t.Date({ example: '2023-01-01T01:01:01.001Z' })),
  }),
  listMeterSubjectsResponse200: t.Array(t.String()),
  listNotificationChannelsQuery: t.Object({
    includeDeleted: t.Optional(t.Boolean({ default: false })),
    includeDisabled: t.Optional(t.Boolean({ default: false })),
    page: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991, default: 1 })),
    pageSize: t.Optional(t.Integer({ minimum: 1, maximum: 1000, default: 100 })),
    order: t.Optional(
      t.UnionEnum(['ASC', 'DESC'], { description: 'The order direction.', default: undefined }),
    ),
    orderBy: t.Optional(
      t.UnionEnum(['id', 'type', 'createdAt', 'updatedAt'], {
        description: 'Order by options for notification channels.',
        default: undefined,
      }),
    ),
  }),
  getNotificationChannelParams: t.Object({
    channelId: t.String({
      pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
      example: '01G65Z755AFWAKHE12NY0CQ9FH',
    }),
  }),
  updateNotificationChannelParams: t.Object({
    channelId: t.String({
      pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
      example: '01G65Z755AFWAKHE12NY0CQ9FH',
    }),
  }),
  deleteNotificationChannelParams: t.Object({
    channelId: t.String({
      pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
      example: '01G65Z755AFWAKHE12NY0CQ9FH',
    }),
  }),
  listNotificationEventsQuery: t.Object({
    from: t.Optional(t.Date({ example: '2023-01-01T01:01:01.001Z' })),
    to: t.Optional(t.Date({ example: '2023-01-01T01:01:01.001Z' })),
    feature: t.Optional(t.Array(t.String())),
    subject: t.Optional(t.Array(t.String())),
    rule: t.Optional(
      t.Array(
        t.String({
          pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
          example: '01G65Z755AFWAKHE12NY0CQ9FH',
          description: 'ULID (Universally Unique Lexicographically Sortable Identifier).',
        }),
      ),
    ),
    channel: t.Optional(
      t.Array(
        t.String({
          pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
          example: '01G65Z755AFWAKHE12NY0CQ9FH',
          description: 'ULID (Universally Unique Lexicographically Sortable Identifier).',
        }),
      ),
    ),
    page: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991, default: 1 })),
    pageSize: t.Optional(t.Integer({ minimum: 1, maximum: 1000, default: 100 })),
    order: t.Optional(
      t.UnionEnum(['ASC', 'DESC'], { description: 'The order direction.', default: undefined }),
    ),
    orderBy: t.Optional(
      t.UnionEnum(['id', 'createdAt'], {
        description: 'Order by options for notification channels.',
        default: undefined,
      }),
    ),
  }),
  getNotificationEventParams: t.Object({ eventId: t.String() }),
  resendNotificationEventParams: t.Object({
    eventId: t.String({
      pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
      example: '01G65Z755AFWAKHE12NY0CQ9FH',
    }),
  }),
  listNotificationRulesQuery: t.Object({
    includeDeleted: t.Optional(t.Boolean({ default: false })),
    includeDisabled: t.Optional(t.Boolean({ default: false })),
    feature: t.Optional(
      t.Array(
        t.String({
          pattern: '^[a-z0-9]+(?:_[a-z0-9]+)*$|^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
          minLength: 1,
          maxLength: 64,
          description:
            'ULID (Universally Unique Lexicographically Sortable Identifier).\nA key is a unique string that is used to identify a resource.\n\nTODO: this is a temporary solution to support both ULID and Key in the same spec for codegen.',
        }),
      ),
    ),
    channel: t.Optional(t.Array(t.String())),
    page: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991, default: 1 })),
    pageSize: t.Optional(t.Integer({ minimum: 1, maximum: 1000, default: 100 })),
    order: t.Optional(
      t.UnionEnum(['ASC', 'DESC'], { description: 'The order direction.', default: undefined }),
    ),
    orderBy: t.Optional(
      t.UnionEnum(['id', 'type', 'createdAt', 'updatedAt'], {
        description: 'Order by options for notification channels.',
        default: undefined,
      }),
    ),
  }),
  getNotificationRuleParams: t.Object({
    ruleId: t.String({
      pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
      example: '01G65Z755AFWAKHE12NY0CQ9FH',
    }),
  }),
  updateNotificationRuleParams: t.Object({
    ruleId: t.String({
      pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
      example: '01G65Z755AFWAKHE12NY0CQ9FH',
    }),
  }),
  deleteNotificationRuleParams: t.Object({
    ruleId: t.String({
      pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
      example: '01G65Z755AFWAKHE12NY0CQ9FH',
    }),
  }),
  testNotificationRuleParams: t.Object({
    ruleId: t.String({
      pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
      example: '01G65Z755AFWAKHE12NY0CQ9FH',
    }),
  }),
  listPlansQuery: t.Object({
    includeDeleted: t.Optional(t.Boolean({ default: false })),
    id: t.Optional(
      t.Array(
        t.String({
          pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
          example: '01G65Z755AFWAKHE12NY0CQ9FH',
          description: 'ULID (Universally Unique Lexicographically Sortable Identifier).',
        }),
      ),
    ),
    key: t.Optional(
      t.Array(
        t.String({
          pattern: '^[a-z0-9]+(?:_[a-z0-9]+)*$',
          minLength: 1,
          maxLength: 64,
          description: 'A key is a unique string that is used to identify a resource.',
        }),
      ),
    ),
    keyVersion: t.Optional(t.Record(t.String(), t.Array(t.Integer({ maximum: 9007199254740991 })))),
    status: t.Optional(
      t.Array(
        t.UnionEnum(['draft', 'active', 'archived', 'scheduled'], {
          description: 'The status of a plan.',
          default: undefined,
        }),
      ),
    ),
    currency: t.Optional(
      t.Array(
        t.String({
          pattern: '^[A-Z]{3}$',
          minLength: 3,
          maxLength: 3,
          example: 'USD',
          description:
            'Three-letter [ISO4217](https://www.iso.org/iso-4217-currency-codes.html) currency code.\nCustom three-letter currency codes are also supported for convenience.',
        }),
      ),
    ),
    page: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991, default: 1 })),
    pageSize: t.Optional(t.Integer({ minimum: 1, maximum: 1000, default: 100 })),
    order: t.Optional(
      t.UnionEnum(['ASC', 'DESC'], { description: 'The order direction.', default: undefined }),
    ),
    orderBy: t.Optional(
      t.UnionEnum(['id', 'key', 'version', 'created_at', 'updated_at'], {
        description: 'Order by options for plans.',
        default: undefined,
      }),
    ),
  }),
  nextPlanParams: t.Object({
    planIdOrKey: t.String({
      pattern: '^[a-z0-9]+(?:_[a-z0-9]+)*$|^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
      minLength: 1,
      maxLength: 64,
    }),
  }),
  getPlanParams: t.Object({
    planIdOrKey: t.String({
      pattern: '^[a-z0-9]+(?:_[a-z0-9]+)*$|^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
      minLength: 1,
      maxLength: 64,
    }),
  }),
  getPlanQuery: t.Object({ includeLatest: t.Optional(t.Boolean({ default: false })) }),
  updatePlanParams: t.Object({
    planIdOrKey: t.String({
      pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
      example: '01G65Z755AFWAKHE12NY0CQ9FH',
    }),
  }),
  deletePlanParams: t.Object({
    planIdOrKey: t.String({
      pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
      example: '01G65Z755AFWAKHE12NY0CQ9FH',
    }),
  }),
  listPlanAddonsParams: t.Object({
    planIdOrKey: t.String({
      pattern: '^[a-z0-9]+(?:_[a-z0-9]+)*$|^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
      minLength: 1,
      maxLength: 64,
    }),
  }),
  listPlanAddonsQuery: t.Object({
    includeDeleted: t.Optional(t.Boolean({ default: false })),
    id: t.Optional(
      t.Array(
        t.String({
          pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
          example: '01G65Z755AFWAKHE12NY0CQ9FH',
          description: 'ULID (Universally Unique Lexicographically Sortable Identifier).',
        }),
      ),
    ),
    key: t.Optional(
      t.Array(
        t.String({
          pattern: '^[a-z0-9]+(?:_[a-z0-9]+)*$',
          minLength: 1,
          maxLength: 64,
          description: 'A key is a unique string that is used to identify a resource.',
        }),
      ),
    ),
    keyVersion: t.Optional(t.Record(t.String(), t.Array(t.Integer({ maximum: 9007199254740991 })))),
    page: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991, default: 1 })),
    pageSize: t.Optional(t.Integer({ minimum: 1, maximum: 1000, default: 100 })),
    order: t.Optional(
      t.UnionEnum(['ASC', 'DESC'], { description: 'The order direction.', default: undefined }),
    ),
    orderBy: t.Optional(
      t.UnionEnum(['id', 'key', 'version', 'created_at', 'updated_at'], {
        description: 'Order by options for plan add-on assignments.',
        default: undefined,
      }),
    ),
  }),
  createPlanAddonParams: t.Object({
    planIdOrKey: t.String({
      pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
      example: '01G65Z755AFWAKHE12NY0CQ9FH',
    }),
  }),
  getPlanAddonParams: t.Object({
    planIdOrKey: t.String({
      pattern: '^[a-z0-9]+(?:_[a-z0-9]+)*$|^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
      minLength: 1,
      maxLength: 64,
    }),
    planAddonId: t.String({
      pattern: '^[a-z0-9]+(?:_[a-z0-9]+)*$|^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
      minLength: 1,
      maxLength: 64,
    }),
  }),
  updatePlanAddonParams: t.Object({
    planIdOrKey: t.String({
      pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
      example: '01G65Z755AFWAKHE12NY0CQ9FH',
    }),
    planAddonId: t.String({
      pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
      example: '01G65Z755AFWAKHE12NY0CQ9FH',
    }),
  }),
  deletePlanAddonParams: t.Object({
    planIdOrKey: t.String({
      pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
      example: '01G65Z755AFWAKHE12NY0CQ9FH',
    }),
    planAddonId: t.String({
      pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
      example: '01G65Z755AFWAKHE12NY0CQ9FH',
    }),
  }),
  archivePlanParams: t.Object({
    planIdOrKey: t.String({
      pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
      example: '01G65Z755AFWAKHE12NY0CQ9FH',
    }),
  }),
  publishPlanParams: t.Object({
    planIdOrKey: t.String({
      pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
      example: '01G65Z755AFWAKHE12NY0CQ9FH',
    }),
  }),
  queryPortalMeterParams: t.Object({
    meterSlug: t.String({ pattern: '^[a-z0-9]+(?:_[a-z0-9]+)*$', minLength: 1, maxLength: 64 }),
  }),
  queryPortalMeterQuery: t.Object({
    clientId: t.Optional(t.String({ minLength: 1, maxLength: 36 })),
    from: t.Optional(t.Date({ example: '2023-01-01T01:01:01.001Z' })),
    to: t.Optional(t.Date({ example: '2023-01-01T01:01:01.001Z' })),
    windowSize: t.Optional(
      t.UnionEnum(['MINUTE', 'HOUR', 'DAY', 'MONTH'], {
        description: 'Aggregation window size.',
        default: undefined,
      }),
    ),
    windowTimeZone: t.Optional(t.String({ default: 'UTC' })),
    filterCustomerId: t.Optional(t.Array(t.String(), { maxItems: 100 })),
    filterGroupBy: t.Optional(t.Record(t.String(), t.String())),
    advancedMeterGroupByFilters: t.Optional(
      t.Record(t.String(), FilterStringSchema, { title: 'Advanced meter group by filters' }),
    ),
    groupBy: t.Optional(t.Array(t.String())),
  }),
  listPortalTokensQuery: t.Object({
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 100, default: 25 })),
  }),
  listPortalTokensResponse200: t.Array(PortalTokenSchema),
  invalidatePortalTokensBody: t.Object({
    id: t.Optional(t.String({ description: 'Invalidate a portal token by ID.' })),
    subject: t.Optional(t.String({ description: 'Invalidate all portal tokens for a subject.' })),
  }),
  listSubjectsResponse200: t.Array(SubjectSchema),
  upsertSubjectBody: t.Array(SubjectUpsertSchema),
  upsertSubjectResponse200: t.Array(SubjectSchema),
  getSubjectParams: t.Object({ subjectIdOrKey: t.String() }),
  deleteSubjectParams: t.Object({ subjectIdOrKey: t.String() }),
  listSubjectEntitlementsParams: t.Object({ subjectIdOrKey: t.String() }),
  listSubjectEntitlementsQuery: t.Object({
    includeDeleted: t.Optional(t.Boolean({ default: false })),
  }),
  listSubjectEntitlementsResponse200: t.Array(EntitlementSchema),
  createEntitlementParams: t.Object({ subjectIdOrKey: t.String() }),
  listEntitlementGrantsParams: t.Object({
    subjectIdOrKey: t.String(),
    entitlementIdOrFeatureKey: t.String(),
  }),
  listEntitlementGrantsQuery: t.Object({
    includeDeleted: t.Optional(t.Boolean({ default: false })),
    orderBy: t.Optional(
      t.UnionEnum(['id', 'createdAt', 'updatedAt'], {
        description: 'Order by options for grants.',
        default: undefined,
      }),
    ),
  }),
  listEntitlementGrantsResponse200: t.Array(EntitlementGrantSchema),
  createGrantParams: t.Object({
    subjectIdOrKey: t.String(),
    entitlementIdOrFeatureKey: t.String(),
  }),
  overrideEntitlementParams: t.Object({
    subjectIdOrKey: t.String(),
    entitlementIdOrFeatureKey: t.String(),
  }),
  getEntitlementValueParams: t.Object({
    subjectIdOrKey: t.String(),
    entitlementIdOrFeatureKey: t.String(),
  }),
  getEntitlementValueQuery: t.Object({
    time: t.Optional(t.Date({ example: '2023-01-01T01:01:01.001Z' })),
  }),
  getEntitlementParams: t.Object({
    subjectIdOrKey: t.String(),
    entitlementIdOrFeatureKey: t.String(),
  }),
  deleteEntitlementParams: t.Object({
    subjectIdOrKey: t.String(),
    entitlementIdOrFeatureKey: t.String(),
  }),
  getEntitlementHistoryParams: t.Object({
    subjectIdOrKey: t.String(),
    entitlementIdOrFeatureKey: t.String(),
  }),
  getEntitlementHistoryQuery: t.Object({
    from: t.Optional(t.Date({ example: '2023-01-01T01:01:01.001Z' })),
    to: t.Optional(t.Date({ example: '2023-01-01T01:01:01.001Z' })),
    windowSize: t.UnionEnum(['MINUTE', 'HOUR', 'DAY', 'MONTH'], {
      description: 'Aggregation window size.',
      default: undefined,
    }),
    windowTimeZone: t.Optional(t.String({ default: 'UTC' })),
  }),
  resetEntitlementUsageParams: t.Object({
    subjectIdOrKey: t.String(),
    entitlementIdOrFeatureKey: t.String(),
  }),
  getSubscriptionParams: t.Object({
    subscriptionId: t.String({
      pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
      example: '01G65Z755AFWAKHE12NY0CQ9FH',
    }),
  }),
  getSubscriptionQuery: t.Object({
    at: t.Optional(t.Date({ example: '2023-01-01T01:01:01.001Z' })),
  }),
  deleteSubscriptionParams: t.Object({
    subscriptionId: t.String({
      pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
      example: '01G65Z755AFWAKHE12NY0CQ9FH',
    }),
  }),
  editSubscriptionParams: t.Object({
    subscriptionId: t.String({
      pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
      example: '01G65Z755AFWAKHE12NY0CQ9FH',
    }),
  }),
  listSubscriptionAddonsParams: t.Object({
    subscriptionId: t.String({
      pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
      example: '01G65Z755AFWAKHE12NY0CQ9FH',
    }),
  }),
  listSubscriptionAddonsResponse200: t.Array(SubscriptionAddonSchema),
  createSubscriptionAddonParams: t.Object({
    subscriptionId: t.String({
      pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
      example: '01G65Z755AFWAKHE12NY0CQ9FH',
    }),
  }),
  getSubscriptionAddonParams: t.Object({
    subscriptionId: t.String({
      pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
      example: '01G65Z755AFWAKHE12NY0CQ9FH',
    }),
    subscriptionAddonId: t.String({
      pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
      example: '01G65Z755AFWAKHE12NY0CQ9FH',
    }),
  }),
  updateSubscriptionAddonParams: t.Object({
    subscriptionId: t.String({
      pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
      example: '01G65Z755AFWAKHE12NY0CQ9FH',
    }),
    subscriptionAddonId: t.String({
      pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
      example: '01G65Z755AFWAKHE12NY0CQ9FH',
    }),
  }),
  cancelSubscriptionParams: t.Object({
    subscriptionId: t.String({
      pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
      example: '01G65Z755AFWAKHE12NY0CQ9FH',
    }),
  }),
  cancelSubscriptionBody: t.Object({ timing: t.Optional(SubscriptionTimingSchema) }),
  changeSubscriptionParams: t.Object({
    subscriptionId: t.String({
      pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
      example: '01G65Z755AFWAKHE12NY0CQ9FH',
    }),
  }),
  migrateSubscriptionParams: t.Object({
    subscriptionId: t.String({
      pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
      example: '01G65Z755AFWAKHE12NY0CQ9FH',
    }),
  }),
  migrateSubscriptionBody: t.Object({
    timing: t.Optional(SubscriptionTimingSchema),
    targetVersion: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 9007199254740991,
        description:
          'A strictly later version of the current plan to migrate to.\nIf not provided, the subscription will migrate to the latest version of the current plan.',
      }),
    ),
    startingPhase: t.Optional(
      t.String({
        minLength: 1,
        description:
          'Explicitly replace the subscription, starting in this target plan phase.\nProviding this field always selects replacement, even if the phase matches the current one.\nReplacement may produce billing adjustments and does not transfer addons.\nOmit it to migrate in place; incompatible phase timelines then return an error.',
      }),
    ),
    billingAnchor: t.Optional(
      t.Date({
        example: '2023-01-01T01:01:01.001Z',
        description:
          "The anchor used with the plan's billing cadence to calculate billing periods.\nIf startingPhase is omitted and this anchor is omitted or equal to the existing one, migration preserves the current subscription.\nProviding a different anchor ends the current subscription and creates a replacement.\nThe supplied anchor is preserved; it may be before or after the replacement's start time.",
      }),
    ),
  }),
  restoreSubscriptionParams: t.Object({
    subscriptionId: t.String({
      pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
      example: '01G65Z755AFWAKHE12NY0CQ9FH',
    }),
  }),
  unscheduleCancelationParams: t.Object({
    subscriptionId: t.String({
      pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
      example: '01G65Z755AFWAKHE12NY0CQ9FH',
    }),
  }),
  listCustomerEntitlementsV2Params: t.Object({
    customerIdOrKey: t.Union(
      [
        t.String({
          pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
          example: '01G65Z755AFWAKHE12NY0CQ9FH',
          description: 'ULID (Universally Unique Lexicographically Sortable Identifier).',
        }),
        t.String({
          minLength: 1,
          maxLength: 256,
          description: 'ExternalKey is a looser version of key.',
        }),
      ],
      {
        description:
          'ULID (Universally Unique Lexicographically Sortable Identifier) or external unique key.',
      },
    ),
  }),
  listCustomerEntitlementsV2Query: t.Object({
    includeDeleted: t.Optional(t.Boolean({ default: false })),
    page: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991, default: 1 })),
    pageSize: t.Optional(t.Integer({ minimum: 1, maximum: 1000, default: 100 })),
    order: t.Optional(
      t.UnionEnum(['ASC', 'DESC'], { description: 'The order direction.', default: undefined }),
    ),
    orderBy: t.Optional(
      t.UnionEnum(['createdAt', 'updatedAt'], {
        description: 'Order by options for entitlements.',
        default: undefined,
      }),
    ),
  }),
  createCustomerEntitlementV2Params: t.Object({
    customerIdOrKey: t.Union(
      [
        t.String({
          pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
          example: '01G65Z755AFWAKHE12NY0CQ9FH',
          description: 'ULID (Universally Unique Lexicographically Sortable Identifier).',
        }),
        t.String({
          minLength: 1,
          maxLength: 256,
          description: 'ExternalKey is a looser version of key.',
        }),
      ],
      {
        description:
          'ULID (Universally Unique Lexicographically Sortable Identifier) or external unique key.',
      },
    ),
  }),
  getCustomerEntitlementV2Params: t.Object({
    customerIdOrKey: t.Union(
      [
        t.String({
          pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
          example: '01G65Z755AFWAKHE12NY0CQ9FH',
          description: 'ULID (Universally Unique Lexicographically Sortable Identifier).',
        }),
        t.String({
          minLength: 1,
          maxLength: 256,
          description: 'ExternalKey is a looser version of key.',
        }),
      ],
      {
        description:
          'ULID (Universally Unique Lexicographically Sortable Identifier) or external unique key.',
      },
    ),
    entitlementIdOrFeatureKey: t.String({
      pattern: '^[a-z0-9]+(?:_[a-z0-9]+)*$|^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
      minLength: 1,
      maxLength: 64,
    }),
  }),
  deleteCustomerEntitlementV2Params: t.Object({
    customerIdOrKey: t.Union(
      [
        t.String({
          pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
          example: '01G65Z755AFWAKHE12NY0CQ9FH',
          description: 'ULID (Universally Unique Lexicographically Sortable Identifier).',
        }),
        t.String({
          minLength: 1,
          maxLength: 256,
          description: 'ExternalKey is a looser version of key.',
        }),
      ],
      {
        description:
          'ULID (Universally Unique Lexicographically Sortable Identifier) or external unique key.',
      },
    ),
    entitlementIdOrFeatureKey: t.String({
      pattern: '^[a-z0-9]+(?:_[a-z0-9]+)*$|^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
      minLength: 1,
      maxLength: 64,
    }),
  }),
  listCustomerEntitlementGrantsV2Params: t.Object({
    customerIdOrKey: t.Union(
      [
        t.String({
          pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
          example: '01G65Z755AFWAKHE12NY0CQ9FH',
          description: 'ULID (Universally Unique Lexicographically Sortable Identifier).',
        }),
        t.String({
          minLength: 1,
          maxLength: 256,
          description: 'ExternalKey is a looser version of key.',
        }),
      ],
      {
        description:
          'ULID (Universally Unique Lexicographically Sortable Identifier) or external unique key.',
      },
    ),
    entitlementIdOrFeatureKey: t.String({
      pattern: '^[a-z0-9]+(?:_[a-z0-9]+)*$|^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
      minLength: 1,
      maxLength: 64,
    }),
  }),
  listCustomerEntitlementGrantsV2Query: t.Object({
    includeDeleted: t.Optional(t.Boolean({ default: false })),
    page: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991, default: 1 })),
    pageSize: t.Optional(t.Integer({ minimum: 1, maximum: 1000, default: 100 })),
    offset: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 0 })),
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 1000, default: 100 })),
    order: t.Optional(
      t.UnionEnum(['ASC', 'DESC'], { description: 'The order direction.', default: undefined }),
    ),
    orderBy: t.Optional(
      t.UnionEnum(['id', 'createdAt', 'updatedAt'], {
        description: 'Order by options for grants.',
        default: undefined,
      }),
    ),
  }),
  createCustomerEntitlementGrantV2Params: t.Object({
    customerIdOrKey: t.Union(
      [
        t.String({
          pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
          example: '01G65Z755AFWAKHE12NY0CQ9FH',
          description: 'ULID (Universally Unique Lexicographically Sortable Identifier).',
        }),
        t.String({
          minLength: 1,
          maxLength: 256,
          description: 'ExternalKey is a looser version of key.',
        }),
      ],
      {
        description:
          'ULID (Universally Unique Lexicographically Sortable Identifier) or external unique key.',
      },
    ),
    entitlementIdOrFeatureKey: t.String({
      pattern: '^[a-z0-9]+(?:_[a-z0-9]+)*$|^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
      minLength: 1,
      maxLength: 64,
    }),
  }),
  getCustomerEntitlementHistoryV2Params: t.Object({
    customerIdOrKey: t.Union(
      [
        t.String({
          pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
          example: '01G65Z755AFWAKHE12NY0CQ9FH',
          description: 'ULID (Universally Unique Lexicographically Sortable Identifier).',
        }),
        t.String({
          minLength: 1,
          maxLength: 256,
          description: 'ExternalKey is a looser version of key.',
        }),
      ],
      {
        description:
          'ULID (Universally Unique Lexicographically Sortable Identifier) or external unique key.',
      },
    ),
    entitlementIdOrFeatureKey: t.String({
      pattern: '^[a-z0-9]+(?:_[a-z0-9]+)*$|^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
      minLength: 1,
      maxLength: 64,
    }),
  }),
  getCustomerEntitlementHistoryV2Query: t.Object({
    from: t.Optional(t.Date({ example: '2023-01-01T01:01:01.001Z' })),
    to: t.Optional(t.Date({ example: '2023-01-01T01:01:01.001Z' })),
    windowSize: t.UnionEnum(['MINUTE', 'HOUR', 'DAY', 'MONTH'], {
      description: 'Aggregation window size.',
      default: undefined,
    }),
    windowTimeZone: t.Optional(t.String({ default: 'UTC' })),
  }),
  overrideCustomerEntitlementV2Params: t.Object({
    customerIdOrKey: t.Union(
      [
        t.String({
          pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
          example: '01G65Z755AFWAKHE12NY0CQ9FH',
          description: 'ULID (Universally Unique Lexicographically Sortable Identifier).',
        }),
        t.String({
          minLength: 1,
          maxLength: 256,
          description: 'ExternalKey is a looser version of key.',
        }),
      ],
      {
        description:
          'ULID (Universally Unique Lexicographically Sortable Identifier) or external unique key.',
      },
    ),
    entitlementIdOrFeatureKey: t.Union(
      [
        t.String({
          pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
          example: '01G65Z755AFWAKHE12NY0CQ9FH',
          description: 'ULID (Universally Unique Lexicographically Sortable Identifier).',
        }),
        t.String({
          minLength: 1,
          maxLength: 256,
          description: 'ExternalKey is a looser version of key.',
        }),
      ],
      {
        description:
          'ULID (Universally Unique Lexicographically Sortable Identifier) or external unique key.',
      },
    ),
  }),
  resetCustomerEntitlementUsageV2Params: t.Object({
    customerIdOrKey: t.Union(
      [
        t.String({
          pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
          example: '01G65Z755AFWAKHE12NY0CQ9FH',
          description: 'ULID (Universally Unique Lexicographically Sortable Identifier).',
        }),
        t.String({
          minLength: 1,
          maxLength: 256,
          description: 'ExternalKey is a looser version of key.',
        }),
      ],
      {
        description:
          'ULID (Universally Unique Lexicographically Sortable Identifier) or external unique key.',
      },
    ),
    entitlementIdOrFeatureKey: t.String({
      pattern: '^[a-z0-9]+(?:_[a-z0-9]+)*$|^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
      minLength: 1,
      maxLength: 64,
    }),
  }),
  getCustomerEntitlementValueV2Params: t.Object({
    customerIdOrKey: t.Union(
      [
        t.String({
          pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
          example: '01G65Z755AFWAKHE12NY0CQ9FH',
          description: 'ULID (Universally Unique Lexicographically Sortable Identifier).',
        }),
        t.String({
          minLength: 1,
          maxLength: 256,
          description: 'ExternalKey is a looser version of key.',
        }),
      ],
      {
        description:
          'ULID (Universally Unique Lexicographically Sortable Identifier) or external unique key.',
      },
    ),
    entitlementIdOrFeatureKey: t.String({
      pattern: '^[a-z0-9]+(?:_[a-z0-9]+)*$|^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
      minLength: 1,
      maxLength: 64,
    }),
  }),
  getCustomerEntitlementValueV2Query: t.Object({
    time: t.Optional(t.Date({ example: '2023-01-01T01:01:01.001Z' })),
  }),
  listEntitlementsV2Query: t.Object({
    feature: t.Optional(t.Array(t.String())),
    customerKeys: t.Optional(t.Array(t.String())),
    customerIds: t.Optional(t.Array(t.String())),
    entitlementType: t.Optional(
      t.Array(
        t.UnionEnum(['metered', 'boolean', 'static'], {
          description: 'Type of the entitlement.',
          deprecated: true,
          default: undefined,
        }),
      ),
    ),
    excludeInactive: t.Optional(t.Boolean({ default: false })),
    page: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991, default: 1 })),
    pageSize: t.Optional(t.Integer({ minimum: 1, maximum: 1000, default: 100 })),
    offset: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 0 })),
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 1000, default: 100 })),
    order: t.Optional(
      t.UnionEnum(['ASC', 'DESC'], { description: 'The order direction.', default: undefined }),
    ),
    orderBy: t.Optional(
      t.UnionEnum(['createdAt', 'updatedAt'], {
        description: 'Order by options for entitlements.',
        default: undefined,
      }),
    ),
  }),
  getEntitlementByIdV2Params: t.Object({
    entitlementId: t.String({
      pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
      example: '01G65Z755AFWAKHE12NY0CQ9FH',
    }),
  }),
  listEventsV2Query: t.Object({
    cursor: t.Optional(t.String()),
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 100, default: 100 })),
    clientId: t.Optional(t.String({ minLength: 1, maxLength: 36 })),
    filter: t.Optional(
      t.ObjectString({
        id: t.Optional(FilterStringSchema),
        source: t.Optional(FilterStringSchema),
        subject: t.Optional(FilterStringSchema),
        customerId: t.Optional(FilterIDExactSchema),
        type: t.Optional(FilterStringSchema),
        time: t.Optional(FilterTimeSchema),
        ingestedAt: t.Optional(FilterTimeSchema),
      }),
    ),
  }),
  listGrantsV2Query: t.Object({
    feature: t.Optional(t.Array(t.String())),
    customer: t.Optional(
      t.Array(
        t.Union(
          [
            t.String({
              pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
              example: '01G65Z755AFWAKHE12NY0CQ9FH',
              description: 'ULID (Universally Unique Lexicographically Sortable Identifier).',
            }),
            t.String({
              minLength: 1,
              maxLength: 256,
              description: 'ExternalKey is a looser version of key.',
            }),
          ],
          {
            description:
              'ULID (Universally Unique Lexicographically Sortable Identifier) or external unique key.',
          },
        ),
      ),
    ),
    includeDeleted: t.Optional(t.Boolean({ default: false })),
    page: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991, default: 1 })),
    pageSize: t.Optional(t.Integer({ minimum: 1, maximum: 1000, default: 100 })),
    offset: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 0 })),
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 1000, default: 100 })),
    order: t.Optional(
      t.UnionEnum(['ASC', 'DESC'], { description: 'The order direction.', default: undefined }),
    ),
    orderBy: t.Optional(
      t.UnionEnum(['id', 'createdAt', 'updatedAt'], {
        description: 'Order by options for grants.',
        default: undefined,
      }),
    ),
  }),
} as const

export type ApiModel = { [k in keyof typeof ApiModel]: UnwrapSchema<(typeof ApiModel)[k]> }
