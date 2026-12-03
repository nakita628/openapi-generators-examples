import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  AddonCreateSchema,
  AddonOrderBySchema,
  AddonReplaceUpdateSchema,
  AddonStatusSchema,
  AppReplaceUpdateSchema,
  AppTypeSchema,
  BillingProfileCreateSchema,
  BillingProfileCustomerOverrideCreateSchema,
  BillingProfileCustomerOverrideExpandSchema,
  BillingProfileCustomerOverrideOrderBySchema,
  BillingProfileExpandSchema,
  BillingProfileOrderBySchema,
  BillingProfileReplaceUpdateWithWorkflowSchema,
  CreateStripeCheckoutSessionRequestSchema,
  CreateStripeCustomerPortalSessionParamsSchema,
  CurrencyCodeSchema,
  CustomInvoicingDraftSynchronizedRequestSchema,
  CustomInvoicingFinalizedRequestSchema,
  CustomInvoicingUpdatePaymentStatusRequestSchema,
  CustomerAppDataCreateOrUpdateItemSchema,
  CustomerCreateSchema,
  CustomerExpandSchema,
  CustomerOrderBySchema,
  CustomerReplaceUpdateSchema,
  CustomerSubscriptionOrderBySchema,
  EntitlementCreateInputsSchema,
  EntitlementGrantCreateInputSchema,
  EntitlementGrantCreateInputV2Schema,
  EntitlementOrderBySchema,
  EntitlementTypeSchema,
  EntitlementV2CreateInputsSchema,
  FeatureCreateInputsSchema,
  FeatureOrderBySchema,
  GrantOrderBySchema,
  IngestEventsBodySchema,
  InvoiceExpandSchema,
  InvoiceOrderBySchema,
  InvoicePendingLineCreateInputSchema,
  InvoicePendingLinesActionInputSchema,
  InvoiceReplaceUpdateSchema,
  InvoiceSimulationInputSchema,
  InvoiceStatusSchema,
  MarketplaceInstallRequestPayloadSchema,
  MeterCreateSchema,
  MeterOrderBySchema,
  MeterQueryRequestSchema,
  MeterUpdateSchema,
  NotificationChannelCreateRequestSchema,
  NotificationChannelOrderBySchema,
  NotificationEventOrderBySchema,
  NotificationEventResendRequestSchema,
  NotificationRuleCreateRequestSchema,
  NotificationRuleOrderBySchema,
  OAuth2AuthorizationCodeGrantErrorTypeSchema,
  PlanAddonCreateSchema,
  PlanAddonOrderBySchema,
  PlanAddonReplaceUpdateSchema,
  PlanCreateSchema,
  PlanOrderBySchema,
  PlanReplaceUpdateSchema,
  PlanStatusSchema,
  PortalTokenSchema,
  ResetEntitlementUsageInputSchema,
  SortOrderSchema,
  StripeAPIKeyInputSchema,
  StripeCustomerAppDataBaseSchema,
  StripeWebhookEventSchema,
  SubjectUpsertSchema,
  SubscriptionAddonCreateSchema,
  SubscriptionAddonUpdateSchema,
  SubscriptionChangeSchema,
  SubscriptionCreateSchema,
  SubscriptionEditSchema,
  SubscriptionStatusSchema,
  SubscriptionTimingSchema,
  ULIDOrExternalKeySchema,
  VoidInvoiceActionInputSchema,
  WindowSizeSchema,
} from '../components'

export const apiHandler = new Hono()
  .get(
    '/api/v1/addons',
    sValidator(
      'query',
      z.object({
        includeDeleted: z.stringbool().default(false).exactOptional(),
        id: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z
                .string()
                .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
                .meta({
                  description: 'ULID (Universally Unique Lexicographically Sortable Identifier).',
                  examples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
                }),
            ),
          )
          .exactOptional(),
        key: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z
                .string()
                .regex(/^[a-z0-9]+(?:_[a-z0-9]+)*$/)
                .min(1)
                .max(64)
                .meta({
                  description: 'A key is a unique string that is used to identify a resource.',
                }),
            ),
          )
          .exactOptional(),
        keyVersion: z
          .record(
            z.string(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int(),
                ),
              ),
            ),
          )
          .exactOptional(),
        status: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(AddonStatusSchema),
          )
          .exactOptional(),
        currency: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(CurrencyCodeSchema),
          )
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(1000),
          )
          .default(100)
          .exactOptional(),
        order: SortOrderSchema.default('ASC').exactOptional(),
        orderBy: AddonOrderBySchema.exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/v1/addons', sValidator('json', AddonCreateSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v1/addons/:addonId',
    sValidator(
      'param',
      z.object({
        addonId: z
          .string()
          .regex(/^[a-z0-9]+(?:_[a-z0-9]+)*$|^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
          .min(1)
          .max(64),
      }),
    ),
    sValidator('query', z.object({ includeLatest: z.stringbool().default(false).exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/addons/:addonId',
    sValidator(
      'param',
      z.object({
        addonId: z
          .string()
          .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
          .meta({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
      }),
    ),
    sValidator('json', AddonReplaceUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/addons/:addonId',
    sValidator(
      'param',
      z.object({
        addonId: z
          .string()
          .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
          .meta({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/addons/:addonId/archive',
    sValidator(
      'param',
      z.object({
        addonId: z
          .string()
          .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
          .meta({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/addons/:addonId/publish',
    sValidator(
      'param',
      z.object({
        addonId: z
          .string()
          .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
          .meta({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/apps',
    sValidator(
      'query',
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(1000),
          )
          .default(100)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/apps/custom-invoicing/:invoiceId/draft/synchronized',
    sValidator(
      'param',
      z.object({
        invoiceId: z
          .string()
          .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
          .meta({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
      }),
    ),
    sValidator('json', CustomInvoicingDraftSynchronizedRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/apps/custom-invoicing/:invoiceId/issuing/synchronized',
    sValidator(
      'param',
      z.object({
        invoiceId: z
          .string()
          .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
          .meta({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
      }),
    ),
    sValidator('json', CustomInvoicingFinalizedRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/apps/custom-invoicing/:invoiceId/payment/status',
    sValidator(
      'param',
      z.object({
        invoiceId: z
          .string()
          .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
          .meta({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
      }),
    ),
    sValidator('json', CustomInvoicingUpdatePaymentStatusRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/apps/:id',
    sValidator(
      'param',
      z.object({
        id: z
          .string()
          .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
          .meta({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/apps/:id',
    sValidator(
      'param',
      z.object({
        id: z
          .string()
          .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
          .meta({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
      }),
    ),
    sValidator('json', AppReplaceUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/apps/:id',
    sValidator(
      'param',
      z.object({
        id: z
          .string()
          .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
          .meta({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/apps/:id/stripe/api-key',
    sValidator(
      'param',
      z.object({
        id: z
          .string()
          .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
          .meta({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
      }),
    ),
    sValidator('json', StripeAPIKeyInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/apps/:id/stripe/webhook',
    sValidator(
      'param',
      z.object({
        id: z
          .string()
          .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
          .meta({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
      }),
    ),
    sValidator('json', StripeWebhookEventSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/billing/customers',
    sValidator(
      'query',
      z.object({
        billingProfile: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z
                .string()
                .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
                .meta({
                  description: 'ULID (Universally Unique Lexicographically Sortable Identifier).',
                  examples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
                }),
            ),
          )
          .exactOptional(),
        customersWithoutPinnedProfile: z.stringbool().exactOptional(),
        includeAllCustomers: z.stringbool().default(true).exactOptional(),
        customerId: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z
                .string()
                .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
                .meta({
                  description: 'ULID (Universally Unique Lexicographically Sortable Identifier).',
                  examples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
                }),
            ),
          )
          .exactOptional(),
        customerName: z.string().exactOptional(),
        customerKey: z.string().exactOptional(),
        customerPrimaryEmail: z.string().exactOptional(),
        expand: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(BillingProfileCustomerOverrideExpandSchema),
          )
          .exactOptional(),
        order: SortOrderSchema.default('ASC').exactOptional(),
        orderBy: BillingProfileCustomerOverrideOrderBySchema.exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(1000),
          )
          .default(100)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/billing/customers/:customerId',
    sValidator(
      'param',
      z.object({
        customerId: z
          .string()
          .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
          .meta({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        expand: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(BillingProfileCustomerOverrideExpandSchema),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/billing/customers/:customerId',
    sValidator(
      'param',
      z.object({
        customerId: z
          .string()
          .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
          .meta({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
      }),
    ),
    sValidator('json', BillingProfileCustomerOverrideCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/billing/customers/:customerId',
    sValidator(
      'param',
      z.object({
        customerId: z
          .string()
          .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
          .meta({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/billing/customers/:customerId/invoices/pending-lines',
    sValidator(
      'param',
      z.object({
        customerId: z
          .string()
          .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
          .meta({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
      }),
    ),
    sValidator('json', InvoicePendingLineCreateInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/billing/customers/:customerId/invoices/simulate',
    sValidator(
      'param',
      z.object({
        customerId: z
          .string()
          .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
          .meta({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
      }),
    ),
    sValidator('json', InvoiceSimulationInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/billing/invoices',
    sValidator(
      'query',
      z.object({
        statuses: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(InvoiceStatusSchema),
          )
          .exactOptional(),
        extendedStatuses: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        issuedAfter: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2023-01-01T01:01:01.001Z'] })
          .exactOptional(),
        issuedBefore: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2023-01-01T01:01:01.001Z'] })
          .exactOptional(),
        periodStartAfter: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2023-01-01T01:01:01.001Z'] })
          .exactOptional(),
        periodStartBefore: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2023-01-01T01:01:01.001Z'] })
          .exactOptional(),
        createdAfter: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2023-01-01T01:01:01.001Z'] })
          .exactOptional(),
        createdBefore: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2023-01-01T01:01:01.001Z'] })
          .exactOptional(),
        expand: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(InvoiceExpandSchema),
          )
          .exactOptional(),
        customers: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z
                .string()
                .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
                .meta({
                  description: 'ULID (Universally Unique Lexicographically Sortable Identifier).',
                  examples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
                }),
            ),
          )
          .exactOptional(),
        includeDeleted: z.stringbool().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(1000),
          )
          .default(100)
          .exactOptional(),
        order: SortOrderSchema.default('ASC').exactOptional(),
        orderBy: InvoiceOrderBySchema.exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/billing/invoices/invoice',
    sValidator('json', InvoicePendingLinesActionInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/billing/invoices/:invoiceId',
    sValidator(
      'param',
      z.object({
        invoiceId: z
          .string()
          .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
          .meta({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        expand: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(InvoiceExpandSchema),
          )
          .default(['lines'])
          .exactOptional(),
        includeDeletedLines: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/billing/invoices/:invoiceId',
    sValidator(
      'param',
      z.object({
        invoiceId: z
          .string()
          .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
          .meta({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
      }),
    ),
    sValidator('json', InvoiceReplaceUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/billing/invoices/:invoiceId',
    sValidator(
      'param',
      z.object({
        invoiceId: z
          .string()
          .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
          .meta({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/billing/invoices/:invoiceId/advance',
    sValidator(
      'param',
      z.object({
        invoiceId: z
          .string()
          .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
          .meta({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/billing/invoices/:invoiceId/approve',
    sValidator(
      'param',
      z.object({
        invoiceId: z
          .string()
          .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
          .meta({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/billing/invoices/:invoiceId/retry',
    sValidator(
      'param',
      z.object({
        invoiceId: z
          .string()
          .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
          .meta({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/billing/invoices/:invoiceId/snapshot-quantities',
    sValidator(
      'param',
      z.object({
        invoiceId: z
          .string()
          .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
          .meta({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/billing/invoices/:invoiceId/taxes/recalculate',
    sValidator(
      'param',
      z.object({
        invoiceId: z
          .string()
          .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
          .meta({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/billing/invoices/:invoiceId/void',
    sValidator(
      'param',
      z.object({
        invoiceId: z
          .string()
          .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
          .meta({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
      }),
    ),
    sValidator('json', VoidInvoiceActionInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/billing/profiles',
    sValidator(
      'query',
      z.object({
        includeArchived: z.stringbool().default(false).exactOptional(),
        expand: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(BillingProfileExpandSchema),
          )
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(1000),
          )
          .default(100)
          .exactOptional(),
        order: SortOrderSchema.default('ASC').exactOptional(),
        orderBy: BillingProfileOrderBySchema.exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/v1/billing/profiles', sValidator('json', BillingProfileCreateSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v1/billing/profiles/:id',
    sValidator(
      'param',
      z.object({
        id: z
          .string()
          .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
          .meta({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        expand: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(BillingProfileExpandSchema),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/billing/profiles/:id',
    sValidator(
      'param',
      z.object({
        id: z
          .string()
          .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
          .meta({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
      }),
    ),
    sValidator('json', BillingProfileReplaceUpdateWithWorkflowSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/billing/profiles/:id',
    sValidator(
      'param',
      z.object({
        id: z
          .string()
          .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
          .meta({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/customers',
    sValidator(
      'query',
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(1000),
          )
          .default(100)
          .exactOptional(),
        order: SortOrderSchema.default('ASC').exactOptional(),
        orderBy: CustomerOrderBySchema.exactOptional(),
        includeDeleted: z.stringbool().default(false).exactOptional(),
        key: z.string().exactOptional(),
        name: z.string().exactOptional(),
        primaryEmail: z.string().exactOptional(),
        subject: z.string().exactOptional(),
        planKey: z.string().exactOptional(),
        expand: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(CustomerExpandSchema),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/v1/customers', sValidator('json', CustomerCreateSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v1/customers/:customerIdOrKey',
    sValidator('param', z.object({ customerIdOrKey: ULIDOrExternalKeySchema })),
    sValidator(
      'query',
      z.object({
        expand: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(CustomerExpandSchema),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/customers/:customerIdOrKey',
    sValidator('param', z.object({ customerIdOrKey: ULIDOrExternalKeySchema })),
    sValidator('json', CustomerReplaceUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/customers/:customerIdOrKey',
    sValidator('param', z.object({ customerIdOrKey: ULIDOrExternalKeySchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/customers/:customerIdOrKey/access',
    sValidator('param', z.object({ customerIdOrKey: ULIDOrExternalKeySchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/customers/:customerIdOrKey/apps',
    sValidator('param', z.object({ customerIdOrKey: ULIDOrExternalKeySchema })),
    sValidator(
      'query',
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(1000),
          )
          .default(100)
          .exactOptional(),
        type: AppTypeSchema.exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/customers/:customerIdOrKey/apps',
    sValidator('param', z.object({ customerIdOrKey: ULIDOrExternalKeySchema })),
    sValidator('json', z.array(CustomerAppDataCreateOrUpdateItemSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/customers/:customerIdOrKey/apps/:appId',
    sValidator(
      'param',
      z.object({
        customerIdOrKey: ULIDOrExternalKeySchema,
        appId: z
          .string()
          .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
          .meta({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/customers/:customerIdOrKey/entitlements/:featureKey/value',
    sValidator(
      'param',
      z.object({
        customerIdOrKey: ULIDOrExternalKeySchema,
        featureKey: z
          .string()
          .regex(/^[a-z0-9]+(?:_[a-z0-9]+)*$/)
          .min(1)
          .max(64),
      }),
    ),
    sValidator(
      'query',
      z.object({
        time: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2023-01-01T01:01:01.001Z'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/customers/:customerIdOrKey/stripe',
    sValidator('param', z.object({ customerIdOrKey: ULIDOrExternalKeySchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/customers/:customerIdOrKey/stripe',
    sValidator('param', z.object({ customerIdOrKey: ULIDOrExternalKeySchema })),
    sValidator('json', StripeCustomerAppDataBaseSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/customers/:customerIdOrKey/stripe/portal',
    sValidator('param', z.object({ customerIdOrKey: ULIDOrExternalKeySchema })),
    sValidator('json', CreateStripeCustomerPortalSessionParamsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/customers/:customerIdOrKey/subscriptions',
    sValidator('param', z.object({ customerIdOrKey: ULIDOrExternalKeySchema })),
    sValidator(
      'query',
      z.object({
        status: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(SubscriptionStatusSchema),
          )
          .exactOptional(),
        order: SortOrderSchema.default('ASC').exactOptional(),
        orderBy: CustomerSubscriptionOrderBySchema.exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(1000),
          )
          .default(100)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v1/debug/metrics', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v1/entitlements',
    sValidator(
      'query',
      z.object({
        feature: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        subject: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        entitlementType: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(EntitlementTypeSchema),
          )
          .exactOptional(),
        excludeInactive: z.stringbool().default(false).exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(1000),
          )
          .default(100)
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(1000),
          )
          .default(100)
          .exactOptional(),
        order: SortOrderSchema.default('ASC').exactOptional(),
        orderBy: EntitlementOrderBySchema.exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/entitlements/:entitlementId',
    sValidator(
      'param',
      z.object({
        entitlementId: z
          .string()
          .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
          .meta({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/events',
    sValidator(
      'query',
      z.object({
        clientId: z.string().min(1).max(36).exactOptional(),
        ingestedAtFrom: z.iso.datetime({ offset: true }).exactOptional(),
        ingestedAtTo: z.iso.datetime({ offset: true }).exactOptional(),
        id: z.string().exactOptional(),
        subject: z.string().exactOptional(),
        customerId: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z
                .string()
                .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
                .meta({
                  description: 'ULID (Universally Unique Lexicographically Sortable Identifier).',
                  examples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
                }),
            ),
          )
          .exactOptional(),
        from: z.iso.datetime({ offset: true }).exactOptional(),
        to: z.iso.datetime({ offset: true }).exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(100)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/v1/events', sValidator('json', IngestEventsBodySchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v1/features',
    sValidator(
      'query',
      z.object({
        meterSlug: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        includeArchived: z.stringbool().default(false).exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(1000),
          )
          .default(100)
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(1000),
          )
          .default(100)
          .exactOptional(),
        order: SortOrderSchema.default('ASC').exactOptional(),
        orderBy: FeatureOrderBySchema.exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/v1/features', sValidator('json', FeatureCreateInputsSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v1/features/:featureId',
    sValidator('param', z.object({ featureId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/features/:featureId',
    sValidator('param', z.object({ featureId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/grants',
    sValidator(
      'query',
      z.object({
        feature: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        subject: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        includeDeleted: z.stringbool().default(false).exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(1000),
          )
          .default(100)
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(1000),
          )
          .default(100)
          .exactOptional(),
        order: SortOrderSchema.default('ASC').exactOptional(),
        orderBy: GrantOrderBySchema.exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/grants/:grantId',
    sValidator('param', z.object({ grantId: z.string() })),
    sValidator(
      'query',
      z.object({
        at: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2023-01-01T01:01:01.001Z'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v1/info/currencies', (c) => { throw new Error('Not implemented') })
  .get('/api/v1/info/progress/:id', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v1/marketplace/listings',
    sValidator(
      'query',
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(1000),
          )
          .default(100)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/marketplace/listings/:type',
    sValidator('param', z.object({ type: AppTypeSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/marketplace/listings/:type/install',
    sValidator('param', z.object({ type: AppTypeSchema })),
    sValidator('json', MarketplaceInstallRequestPayloadSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/marketplace/listings/:type/install/apikey',
    sValidator('param', z.object({ type: AppTypeSchema })),
    sValidator(
      'json',
      z.object({
        name: z
          .string()
          .meta({
            description:
              "Name of the application to install.\n\nIf name is not provided defaults to the marketplace listing's name.",
          })
          .exactOptional(),
        createBillingProfile: z
          .boolean()
          .default(true)
          .meta({
            description:
              'If true, a billing profile will be created for the app.\nThe Stripe app will be also set as the default billing profile if the current default is a Sandbox app.\nCustom Invoicing apps use the Auto Collection preset with an OpenMeter supplier\nin the US (postal code 94114), without replacing the default profile.',
          })
          .exactOptional(),
        apiKey: z
          .string()
          .meta({ description: 'The API key for the provider.\nFor example, the Stripe API key.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/marketplace/listings/:type/install/oauth2',
    sValidator('param', z.object({ type: AppTypeSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/marketplace/listings/:type/install/oauth2/authorize',
    sValidator('param', z.object({ type: AppTypeSchema })),
    sValidator(
      'query',
      z.object({
        state: z.string().exactOptional(),
        code: z.string().exactOptional(),
        error: OAuth2AuthorizationCodeGrantErrorTypeSchema.exactOptional(),
        error_description: z.string().exactOptional(),
        error_uri: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/meters',
    sValidator(
      'query',
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(1000),
          )
          .default(100)
          .exactOptional(),
        order: SortOrderSchema.default('ASC').exactOptional(),
        orderBy: MeterOrderBySchema.exactOptional(),
        includeDeleted: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/v1/meters', sValidator('json', MeterCreateSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v1/meters/:meterIdOrSlug',
    sValidator(
      'param',
      z.object({
        meterIdOrSlug: z
          .string()
          .regex(/^[a-z0-9]+(?:_[a-z0-9]+)*$|^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
          .min(1)
          .max(64),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/meters/:meterIdOrSlug',
    sValidator(
      'param',
      z.object({
        meterIdOrSlug: z
          .string()
          .regex(/^[a-z0-9]+(?:_[a-z0-9]+)*$|^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
          .min(1)
          .max(64),
      }),
    ),
    sValidator('json', MeterUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/meters/:meterIdOrSlug',
    sValidator(
      'param',
      z.object({
        meterIdOrSlug: z
          .string()
          .regex(/^[a-z0-9]+(?:_[a-z0-9]+)*$|^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
          .min(1)
          .max(64),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/meters/:meterIdOrSlug/group-by/:groupByKey/values',
    sValidator(
      'param',
      z.object({
        meterIdOrSlug: z
          .string()
          .regex(/^[a-z0-9]+(?:_[a-z0-9]+)*$|^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
          .min(1)
          .max(64),
        groupByKey: z.string(),
      }),
    ),
    sValidator(
      'query',
      z.object({
        from: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2023-01-01T01:01:01.001Z'] })
          .exactOptional(),
        to: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2023-01-01T01:01:01.001Z'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/meters/:meterIdOrSlug/query',
    sValidator(
      'param',
      z.object({
        meterIdOrSlug: z
          .string()
          .regex(/^[a-z0-9]+(?:_[a-z0-9]+)*$|^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
          .min(1)
          .max(64),
      }),
    ),
    sValidator(
      'query',
      z.object({
        clientId: z.string().min(1).max(36).exactOptional(),
        from: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2023-01-01T01:01:01.001Z'] })
          .exactOptional(),
        to: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2023-01-01T01:01:01.001Z'] })
          .exactOptional(),
        windowSize: WindowSizeSchema.exactOptional(),
        windowTimeZone: z.string().default('UTC').exactOptional(),
        subject: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        filterCustomerId: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()).max(100),
          )
          .exactOptional(),
        filterGroupBy: z.record(z.string(), z.string()).exactOptional(),
        groupBy: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/meters/:meterIdOrSlug/query',
    sValidator(
      'param',
      z.object({
        meterIdOrSlug: z
          .string()
          .regex(/^[a-z0-9]+(?:_[a-z0-9]+)*$|^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
          .min(1)
          .max(64),
      }),
    ),
    sValidator('json', MeterQueryRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/meters/:meterIdOrSlug/subjects',
    sValidator(
      'param',
      z.object({
        meterIdOrSlug: z
          .string()
          .regex(/^[a-z0-9]+(?:_[a-z0-9]+)*$|^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
          .min(1)
          .max(64),
      }),
    ),
    sValidator(
      'query',
      z.object({
        from: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2023-01-01T01:01:01.001Z'] })
          .exactOptional(),
        to: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2023-01-01T01:01:01.001Z'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/notification/channels',
    sValidator(
      'query',
      z.object({
        includeDeleted: z.stringbool().default(false).exactOptional(),
        includeDisabled: z.stringbool().default(false).exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(1000),
          )
          .default(100)
          .exactOptional(),
        order: SortOrderSchema.default('ASC').exactOptional(),
        orderBy: NotificationChannelOrderBySchema.exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/notification/channels',
    sValidator('json', NotificationChannelCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/notification/channels/:channelId',
    sValidator(
      'param',
      z.object({
        channelId: z
          .string()
          .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
          .meta({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/notification/channels/:channelId',
    sValidator(
      'param',
      z.object({
        channelId: z
          .string()
          .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
          .meta({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
      }),
    ),
    sValidator('json', NotificationChannelCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/notification/channels/:channelId',
    sValidator(
      'param',
      z.object({
        channelId: z
          .string()
          .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
          .meta({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/notification/events',
    sValidator(
      'query',
      z.object({
        from: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2023-01-01T01:01:01.001Z'] })
          .exactOptional(),
        to: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2023-01-01T01:01:01.001Z'] })
          .exactOptional(),
        feature: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        subject: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        rule: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z
                .string()
                .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
                .meta({
                  description: 'ULID (Universally Unique Lexicographically Sortable Identifier).',
                  examples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
                }),
            ),
          )
          .exactOptional(),
        channel: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z
                .string()
                .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
                .meta({
                  description: 'ULID (Universally Unique Lexicographically Sortable Identifier).',
                  examples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
                }),
            ),
          )
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(1000),
          )
          .default(100)
          .exactOptional(),
        order: SortOrderSchema.default('ASC').exactOptional(),
        orderBy: NotificationEventOrderBySchema.exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/notification/events/:eventId',
    sValidator('param', z.object({ eventId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/notification/events/:eventId/resend',
    sValidator(
      'param',
      z.object({
        eventId: z
          .string()
          .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
          .meta({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
      }),
    ),
    sValidator('json', NotificationEventResendRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/notification/rules',
    sValidator(
      'query',
      z.object({
        includeDeleted: z.stringbool().default(false).exactOptional(),
        includeDisabled: z.stringbool().default(false).exactOptional(),
        feature: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z
                .string()
                .regex(/^[a-z0-9]+(?:_[a-z0-9]+)*$|^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
                .min(1)
                .max(64)
                .meta({
                  description:
                    'ULID (Universally Unique Lexicographically Sortable Identifier).\nA key is a unique string that is used to identify a resource.\n\nTODO: this is a temporary solution to support both ULID and Key in the same spec for codegen.',
                }),
            ),
          )
          .exactOptional(),
        channel: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(1000),
          )
          .default(100)
          .exactOptional(),
        order: SortOrderSchema.default('ASC').exactOptional(),
        orderBy: NotificationRuleOrderBySchema.exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/notification/rules',
    sValidator('json', NotificationRuleCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/notification/rules/:ruleId',
    sValidator(
      'param',
      z.object({
        ruleId: z
          .string()
          .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
          .meta({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/notification/rules/:ruleId',
    sValidator(
      'param',
      z.object({
        ruleId: z
          .string()
          .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
          .meta({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
      }),
    ),
    sValidator('json', NotificationRuleCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/notification/rules/:ruleId',
    sValidator(
      'param',
      z.object({
        ruleId: z
          .string()
          .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
          .meta({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/notification/rules/:ruleId/test',
    sValidator(
      'param',
      z.object({
        ruleId: z
          .string()
          .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
          .meta({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/plans',
    sValidator(
      'query',
      z.object({
        includeDeleted: z.stringbool().default(false).exactOptional(),
        id: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z
                .string()
                .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
                .meta({
                  description: 'ULID (Universally Unique Lexicographically Sortable Identifier).',
                  examples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
                }),
            ),
          )
          .exactOptional(),
        key: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z
                .string()
                .regex(/^[a-z0-9]+(?:_[a-z0-9]+)*$/)
                .min(1)
                .max(64)
                .meta({
                  description: 'A key is a unique string that is used to identify a resource.',
                }),
            ),
          )
          .exactOptional(),
        keyVersion: z
          .record(
            z.string(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int(),
                ),
              ),
            ),
          )
          .exactOptional(),
        status: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(PlanStatusSchema),
          )
          .exactOptional(),
        currency: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(CurrencyCodeSchema),
          )
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(1000),
          )
          .default(100)
          .exactOptional(),
        order: SortOrderSchema.default('ASC').exactOptional(),
        orderBy: PlanOrderBySchema.exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/v1/plans', sValidator('json', PlanCreateSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/api/v1/plans/:planIdOrKey/next',
    sValidator(
      'param',
      z.object({
        planIdOrKey: z
          .string()
          .regex(/^[a-z0-9]+(?:_[a-z0-9]+)*$|^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
          .min(1)
          .max(64),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/plans/:planId',
    sValidator(
      'param',
      z.object({
        planId: z
          .string()
          .regex(/^[a-z0-9]+(?:_[a-z0-9]+)*$|^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
          .min(1)
          .max(64),
      }),
    ),
    sValidator('query', z.object({ includeLatest: z.stringbool().default(false).exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/plans/:planId',
    sValidator(
      'param',
      z.object({
        planId: z
          .string()
          .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
          .meta({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
      }),
    ),
    sValidator('json', PlanReplaceUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/plans/:planId',
    sValidator(
      'param',
      z.object({
        planId: z
          .string()
          .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
          .meta({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/plans/:planId/addons',
    sValidator(
      'param',
      z.object({
        planId: z
          .string()
          .regex(/^[a-z0-9]+(?:_[a-z0-9]+)*$|^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
          .min(1)
          .max(64),
      }),
    ),
    sValidator(
      'query',
      z.object({
        includeDeleted: z.stringbool().default(false).exactOptional(),
        id: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z
                .string()
                .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
                .meta({
                  description: 'ULID (Universally Unique Lexicographically Sortable Identifier).',
                  examples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
                }),
            ),
          )
          .exactOptional(),
        key: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z
                .string()
                .regex(/^[a-z0-9]+(?:_[a-z0-9]+)*$/)
                .min(1)
                .max(64)
                .meta({
                  description: 'A key is a unique string that is used to identify a resource.',
                }),
            ),
          )
          .exactOptional(),
        keyVersion: z
          .record(
            z.string(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int(),
                ),
              ),
            ),
          )
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(1000),
          )
          .default(100)
          .exactOptional(),
        order: SortOrderSchema.default('ASC').exactOptional(),
        orderBy: PlanAddonOrderBySchema.exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/plans/:planId/addons',
    sValidator(
      'param',
      z.object({
        planId: z
          .string()
          .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
          .meta({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
      }),
    ),
    sValidator('json', PlanAddonCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/plans/:planId/addons/:planAddonId',
    sValidator(
      'param',
      z.object({
        planId: z
          .string()
          .regex(/^[a-z0-9]+(?:_[a-z0-9]+)*$|^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
          .min(1)
          .max(64),
        planAddonId: z
          .string()
          .regex(/^[a-z0-9]+(?:_[a-z0-9]+)*$|^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
          .min(1)
          .max(64),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/plans/:planId/addons/:planAddonId',
    sValidator(
      'param',
      z.object({
        planId: z
          .string()
          .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
          .meta({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
        planAddonId: z
          .string()
          .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
          .meta({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
      }),
    ),
    sValidator('json', PlanAddonReplaceUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/plans/:planId/addons/:planAddonId',
    sValidator(
      'param',
      z.object({
        planId: z
          .string()
          .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
          .meta({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
        planAddonId: z
          .string()
          .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
          .meta({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/plans/:planId/archive',
    sValidator(
      'param',
      z.object({
        planId: z
          .string()
          .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
          .meta({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/plans/:planId/publish',
    sValidator(
      'param',
      z.object({
        planId: z
          .string()
          .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
          .meta({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/portal/meters/:meterSlug/query',
    sValidator(
      'param',
      z.object({
        meterSlug: z
          .string()
          .regex(/^[a-z0-9]+(?:_[a-z0-9]+)*$/)
          .min(1)
          .max(64),
      }),
    ),
    sValidator(
      'query',
      z.object({
        clientId: z.string().min(1).max(36).exactOptional(),
        from: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2023-01-01T01:01:01.001Z'] })
          .exactOptional(),
        to: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2023-01-01T01:01:01.001Z'] })
          .exactOptional(),
        windowSize: WindowSizeSchema.exactOptional(),
        windowTimeZone: z.string().default('UTC').exactOptional(),
        filterCustomerId: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()).max(100),
          )
          .exactOptional(),
        filterGroupBy: z.record(z.string(), z.string()).exactOptional(),
        groupBy: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/portal/tokens',
    sValidator(
      'query',
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(25)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/v1/portal/tokens', sValidator('json', PortalTokenSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/api/v1/portal/tokens/invalidate',
    sValidator(
      'json',
      z.object({
        id: z.string().meta({ description: 'Invalidate a portal token by ID.' }).exactOptional(),
        subject: z
          .string()
          .meta({ description: 'Invalidate all portal tokens for a subject.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/stripe/checkout/sessions',
    sValidator('json', CreateStripeCheckoutSessionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v1/subjects', (c) => { throw new Error('Not implemented') })
  .post('/api/v1/subjects', sValidator('json', z.array(SubjectUpsertSchema)), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v1/subjects/:subjectIdOrKey',
    sValidator('param', z.object({ subjectIdOrKey: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/subjects/:subjectIdOrKey',
    sValidator('param', z.object({ subjectIdOrKey: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/subjects/:subjectIdOrKey/entitlements',
    sValidator('param', z.object({ subjectIdOrKey: z.string() })),
    sValidator(
      'query',
      z.object({ includeDeleted: z.stringbool().default(false).exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/subjects/:subjectIdOrKey/entitlements',
    sValidator('param', z.object({ subjectIdOrKey: z.string() })),
    sValidator('json', EntitlementCreateInputsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/subjects/:subjectIdOrKey/entitlements/:entitlementIdOrFeatureKey/grants',
    sValidator(
      'param',
      z.object({ subjectIdOrKey: z.string(), entitlementIdOrFeatureKey: z.string() }),
    ),
    sValidator(
      'query',
      z.object({
        includeDeleted: z.stringbool().default(false).exactOptional(),
        orderBy: GrantOrderBySchema.default('updatedAt').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/subjects/:subjectIdOrKey/entitlements/:entitlementIdOrFeatureKey/grants',
    sValidator(
      'param',
      z.object({ subjectIdOrKey: z.string(), entitlementIdOrFeatureKey: z.string() }),
    ),
    sValidator('json', EntitlementGrantCreateInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/subjects/:subjectIdOrKey/entitlements/:entitlementIdOrFeatureKey/override',
    sValidator(
      'param',
      z.object({ subjectIdOrKey: z.string(), entitlementIdOrFeatureKey: z.string() }),
    ),
    sValidator('json', EntitlementCreateInputsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/subjects/:subjectIdOrKey/entitlements/:entitlementIdOrFeatureKey/value',
    sValidator(
      'param',
      z.object({ subjectIdOrKey: z.string(), entitlementIdOrFeatureKey: z.string() }),
    ),
    sValidator(
      'query',
      z.object({
        time: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2023-01-01T01:01:01.001Z'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/subjects/:subjectIdOrKey/entitlements/:entitlementId',
    sValidator('param', z.object({ subjectIdOrKey: z.string(), entitlementId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/subjects/:subjectIdOrKey/entitlements/:entitlementId',
    sValidator('param', z.object({ subjectIdOrKey: z.string(), entitlementId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/subjects/:subjectIdOrKey/entitlements/:entitlementId/history',
    sValidator('param', z.object({ subjectIdOrKey: z.string(), entitlementId: z.string() })),
    sValidator(
      'query',
      z.object({
        from: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2023-01-01T01:01:01.001Z'] })
          .exactOptional(),
        to: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2023-01-01T01:01:01.001Z'] })
          .exactOptional(),
        windowSize: WindowSizeSchema,
        windowTimeZone: z.string().default('UTC').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/subjects/:subjectIdOrKey/entitlements/:entitlementId/reset',
    sValidator('param', z.object({ subjectIdOrKey: z.string(), entitlementId: z.string() })),
    sValidator('json', ResetEntitlementUsageInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/v1/subscriptions', sValidator('json', SubscriptionCreateSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v1/subscriptions/:subscriptionId',
    sValidator(
      'param',
      z.object({
        subscriptionId: z
          .string()
          .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
          .meta({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        at: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2023-01-01T01:01:01.001Z'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/subscriptions/:subscriptionId',
    sValidator(
      'param',
      z.object({
        subscriptionId: z
          .string()
          .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
          .meta({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v1/subscriptions/:subscriptionId',
    sValidator(
      'param',
      z.object({
        subscriptionId: z
          .string()
          .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
          .meta({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
      }),
    ),
    sValidator('json', SubscriptionEditSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/subscriptions/:subscriptionId/addons',
    sValidator(
      'param',
      z.object({
        subscriptionId: z
          .string()
          .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
          .meta({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/addons',
    sValidator(
      'param',
      z.object({
        subscriptionId: z
          .string()
          .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
          .meta({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
      }),
    ),
    sValidator('json', SubscriptionAddonCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/subscriptions/:subscriptionId/addons/:subscriptionAddonId',
    sValidator(
      'param',
      z.object({
        subscriptionId: z
          .string()
          .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
          .meta({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
        subscriptionAddonId: z
          .string()
          .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
          .meta({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v1/subscriptions/:subscriptionId/addons/:subscriptionAddonId',
    sValidator(
      'param',
      z.object({
        subscriptionId: z
          .string()
          .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
          .meta({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
        subscriptionAddonId: z
          .string()
          .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
          .meta({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
      }),
    ),
    sValidator('json', SubscriptionAddonUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/cancel',
    sValidator(
      'param',
      z.object({
        subscriptionId: z
          .string()
          .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
          .meta({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
      }),
    ),
    sValidator(
      'json',
      z.object({
        timing: SubscriptionTimingSchema.meta({
          description: 'If not provided the subscription is canceled immediately.',
        }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/change',
    sValidator(
      'param',
      z.object({
        subscriptionId: z
          .string()
          .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
          .meta({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
      }),
    ),
    sValidator('json', SubscriptionChangeSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/migrate',
    sValidator(
      'param',
      z.object({
        subscriptionId: z
          .string()
          .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
          .meta({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
      }),
    ),
    sValidator(
      'json',
      z.object({
        timing: SubscriptionTimingSchema.default('immediate')
          .meta({
            description:
              'When the migration takes effect: immediately, at the next billing cycle, or at an explicit billing-aligned timestamp.\nIn-place migrations may be scheduled into a later phase when the current and target phase timelines match.\nThe target plan reference is saved immediately; changed items take effect at the requested time.\nPast or unsupported times return an error.',
          })
          .exactOptional(),
        targetVersion: z
          .int()
          .min(1)
          .meta({
            description:
              'A strictly later version of the current plan to migrate to.\nIf not provided, the subscription will migrate to the latest version of the current plan.',
          })
          .exactOptional(),
        startingPhase: z
          .string()
          .min(1)
          .meta({
            description:
              'Explicitly replace the subscription, starting in this target plan phase.\nProviding this field always selects replacement, even if the phase matches the current one.\nReplacement may produce billing adjustments and does not transfer addons.\nOmit it to migrate in place; incompatible phase timelines then return an error.',
          })
          .exactOptional(),
        billingAnchor: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              "The anchor used with the plan's billing cadence to calculate billing periods.\nIf startingPhase is omitted and this anchor is omitted or equal to the existing one, migration preserves the current subscription.\nProviding a different anchor ends the current subscription and creates a replacement.\nThe supplied anchor is preserved; it may be before or after the replacement's start time.",
            examples: ['2023-01-01T01:01:01.001Z'],
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/restore',
    sValidator(
      'param',
      z.object({
        subscriptionId: z
          .string()
          .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
          .meta({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/unschedule-cancelation',
    sValidator(
      'param',
      z.object({
        subscriptionId: z
          .string()
          .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
          .meta({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/customers/:customerIdOrKey/entitlements',
    sValidator('param', z.object({ customerIdOrKey: ULIDOrExternalKeySchema })),
    sValidator(
      'query',
      z.object({
        includeDeleted: z.stringbool().default(false).exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(1000),
          )
          .default(100)
          .exactOptional(),
        order: SortOrderSchema.default('ASC').exactOptional(),
        orderBy: EntitlementOrderBySchema.exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/customers/:customerIdOrKey/entitlements',
    sValidator('param', z.object({ customerIdOrKey: ULIDOrExternalKeySchema })),
    sValidator('json', EntitlementV2CreateInputsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/customers/:customerIdOrKey/entitlements/:entitlementIdOrFeatureKey',
    sValidator(
      'param',
      z.object({
        customerIdOrKey: ULIDOrExternalKeySchema,
        entitlementIdOrFeatureKey: z
          .string()
          .regex(/^[a-z0-9]+(?:_[a-z0-9]+)*$|^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
          .min(1)
          .max(64),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/customers/:customerIdOrKey/entitlements/:entitlementIdOrFeatureKey',
    sValidator(
      'param',
      z.object({
        customerIdOrKey: ULIDOrExternalKeySchema,
        entitlementIdOrFeatureKey: z
          .string()
          .regex(/^[a-z0-9]+(?:_[a-z0-9]+)*$|^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
          .min(1)
          .max(64),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/customers/:customerIdOrKey/entitlements/:entitlementIdOrFeatureKey/grants',
    sValidator(
      'param',
      z.object({
        customerIdOrKey: ULIDOrExternalKeySchema,
        entitlementIdOrFeatureKey: z
          .string()
          .regex(/^[a-z0-9]+(?:_[a-z0-9]+)*$|^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
          .min(1)
          .max(64),
      }),
    ),
    sValidator(
      'query',
      z.object({
        includeDeleted: z.stringbool().default(false).exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(1000),
          )
          .default(100)
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(1000),
          )
          .default(100)
          .exactOptional(),
        order: SortOrderSchema.default('ASC').exactOptional(),
        orderBy: GrantOrderBySchema.exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/customers/:customerIdOrKey/entitlements/:entitlementIdOrFeatureKey/grants',
    sValidator(
      'param',
      z.object({
        customerIdOrKey: ULIDOrExternalKeySchema,
        entitlementIdOrFeatureKey: z
          .string()
          .regex(/^[a-z0-9]+(?:_[a-z0-9]+)*$|^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
          .min(1)
          .max(64),
      }),
    ),
    sValidator('json', EntitlementGrantCreateInputV2Schema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/customers/:customerIdOrKey/entitlements/:entitlementIdOrFeatureKey/history',
    sValidator(
      'param',
      z.object({
        customerIdOrKey: ULIDOrExternalKeySchema,
        entitlementIdOrFeatureKey: z
          .string()
          .regex(/^[a-z0-9]+(?:_[a-z0-9]+)*$|^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
          .min(1)
          .max(64),
      }),
    ),
    sValidator(
      'query',
      z.object({
        from: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2023-01-01T01:01:01.001Z'] })
          .exactOptional(),
        to: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2023-01-01T01:01:01.001Z'] })
          .exactOptional(),
        windowSize: WindowSizeSchema,
        windowTimeZone: z.string().default('UTC').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/customers/:customerIdOrKey/entitlements/:entitlementIdOrFeatureKey/override',
    sValidator(
      'param',
      z.object({
        customerIdOrKey: ULIDOrExternalKeySchema,
        entitlementIdOrFeatureKey: ULIDOrExternalKeySchema,
      }),
    ),
    sValidator('json', EntitlementV2CreateInputsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/customers/:customerIdOrKey/entitlements/:entitlementIdOrFeatureKey/reset',
    sValidator(
      'param',
      z.object({
        customerIdOrKey: ULIDOrExternalKeySchema,
        entitlementIdOrFeatureKey: z
          .string()
          .regex(/^[a-z0-9]+(?:_[a-z0-9]+)*$|^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
          .min(1)
          .max(64),
      }),
    ),
    sValidator('json', ResetEntitlementUsageInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/customers/:customerIdOrKey/entitlements/:entitlementIdOrFeatureKey/value',
    sValidator(
      'param',
      z.object({
        customerIdOrKey: ULIDOrExternalKeySchema,
        entitlementIdOrFeatureKey: z
          .string()
          .regex(/^[a-z0-9]+(?:_[a-z0-9]+)*$|^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
          .min(1)
          .max(64),
      }),
    ),
    sValidator(
      'query',
      z.object({
        time: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2023-01-01T01:01:01.001Z'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/entitlements',
    sValidator(
      'query',
      z.object({
        feature: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        customerKeys: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        customerIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        entitlementType: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(EntitlementTypeSchema),
          )
          .exactOptional(),
        excludeInactive: z.stringbool().default(false).exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(1000),
          )
          .default(100)
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(1000),
          )
          .default(100)
          .exactOptional(),
        order: SortOrderSchema.default('ASC').exactOptional(),
        orderBy: EntitlementOrderBySchema.exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/entitlements/:entitlementId',
    sValidator(
      'param',
      z.object({
        entitlementId: z
          .string()
          .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
          .meta({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/events',
    sValidator(
      'query',
      z.object({
        cursor: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(100)
          .exactOptional(),
        clientId: z.string().min(1).max(36).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/grants',
    sValidator(
      'query',
      z.object({
        feature: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        customer: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(ULIDOrExternalKeySchema),
          )
          .exactOptional(),
        includeDeleted: z.stringbool().default(false).exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(1000),
          )
          .default(100)
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(1000),
          )
          .default(100)
          .exactOptional(),
        order: SortOrderSchema.default('ASC').exactOptional(),
        orderBy: GrantOrderBySchema.exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
