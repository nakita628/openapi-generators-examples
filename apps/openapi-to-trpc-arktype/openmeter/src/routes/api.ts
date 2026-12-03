import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AddonCreateSchema,
  AddonInstanceTypeSchema,
  AddonOrderBySchema,
  AddonPaginatedResponseSchema,
  AddonSchema,
  AddonStatusSchema,
  AddressSchema,
  AlignmentSchema,
  AnnotationsSchema,
  AppPaginatedResponseSchema,
  AppReplaceUpdateSchema,
  AppSchema,
  AppTypeSchema,
  BillingPartyReplaceUpdateSchema,
  BillingPartySchema,
  BillingProfileCreateSchema,
  BillingProfileCustomerOverrideExpandSchema,
  BillingProfileCustomerOverrideOrderBySchema,
  BillingProfileCustomerOverrideWithDetailsPaginatedResponseSchema,
  BillingProfileCustomerOverrideWithDetailsSchema,
  BillingProfileExpandSchema,
  BillingProfileOrderBySchema,
  BillingProfilePaginatedResponseSchema,
  BillingProfileSchema,
  BillingSettlementModeSchema,
  BillingWorkflowSchema,
  ClientAppStartResponseSchema,
  CreateStripeCheckoutSessionRequestSchema,
  CreateStripeCheckoutSessionResultSchema,
  CurrencyCodeSchema,
  CurrencySchema,
  CustomInvoicingFinalizedInvoicingRequestSchema,
  CustomInvoicingFinalizedPaymentRequestSchema,
  CustomInvoicingPaymentTriggerSchema,
  CustomInvoicingSyncResultSchema,
  CustomerAccessSchema,
  CustomerAppDataCreateOrUpdateItemSchema,
  CustomerAppDataPaginatedResponseSchema,
  CustomerAppDataSchema,
  CustomerCreateSchema,
  CustomerExpandSchema,
  CustomerOrderBySchema,
  CustomerPaginatedResponseSchema,
  CustomerSchema,
  CustomerSubscriptionOrderBySchema,
  CustomerUsageAttributionSchema,
  EntitlementCreateInputsSchema,
  EntitlementGrantSchema,
  EntitlementGrantV2Schema,
  EntitlementOrderBySchema,
  EntitlementSchema,
  EntitlementTypeSchema,
  EntitlementV2CreateInputsSchema,
  EntitlementV2PaginatedResponseSchema,
  EntitlementV2Schema,
  EntitlementValueSchema,
  EntitlementValueV2Schema,
  EventSchema,
  ExpirationPeriodSchema,
  FeatureCreateInputsSchema,
  FeatureOrderBySchema,
  FeatureSchema,
  FilterStringSchema,
  GrantOrderBySchema,
  GrantPaginatedResponseSchema,
  GrantV2PaginatedResponseSchema,
  IngestedEventCursorPaginatedResponseSchema,
  IngestedEventSchema,
  InvoiceExpandSchema,
  InvoiceLineReplaceUpdateSchema,
  InvoiceNumberSchema,
  InvoiceOrderBySchema,
  InvoicePaginatedResponseSchema,
  InvoicePendingLineCreateResponseSchema,
  InvoicePendingLineCreateSchema,
  InvoicePendingLinesActionInputSchema,
  InvoiceSchema,
  InvoiceSimulationLineSchema,
  InvoiceStatusSchema,
  InvoiceWorkflowReplaceUpdateSchema,
  ListEntitlementsResultSchema,
  ListFeaturesResultSchema,
  MarketplaceInstallResponseSchema,
  MarketplaceListingPaginatedResponseSchema,
  MarketplaceListingSchema,
  MetadataSchema,
  MeterCreateSchema,
  MeterOrderBySchema,
  MeterQueryResultSchema,
  MeterSchema,
  NotificationChannelCreateRequestSchema,
  NotificationChannelOrderBySchema,
  NotificationChannelPaginatedResponseSchema,
  NotificationChannelSchema,
  NotificationEventOrderBySchema,
  NotificationEventPaginatedResponseSchema,
  NotificationEventSchema,
  NotificationRuleCreateRequestSchema,
  NotificationRuleOrderBySchema,
  NotificationRulePaginatedResponseSchema,
  NotificationRuleSchema,
  OAuth2AuthorizationCodeGrantErrorTypeSchema,
  PlanAddonOrderBySchema,
  PlanAddonPaginatedResponseSchema,
  PlanAddonSchema,
  PlanCreateSchema,
  PlanOrderBySchema,
  PlanPaginatedResponseSchema,
  PlanPhaseSchema,
  PlanSchema,
  PlanStatusSchema,
  PortalTokenSchema,
  ProRatingConfigSchema,
  ProgressSchema,
  RateCardSchema,
  RecurringPeriodCreateInputSchema,
  SortOrderSchema,
  StripeCustomerAppDataSchema,
  StripeCustomerPortalSessionSchema,
  StripeWebhookResponseSchema,
  SubjectSchema,
  SubjectUpsertSchema,
  SubscriptionAddonSchema,
  SubscriptionChangeResponseBodySchema,
  SubscriptionChangeSchema,
  SubscriptionCreateSchema,
  SubscriptionEditOperationSchema,
  SubscriptionExpandedSchema,
  SubscriptionPaginatedResponseSchema,
  SubscriptionSchema,
  SubscriptionStatusSchema,
  SubscriptionTimingSchema,
  ULIDOrExternalKeySchema,
  VoidInvoiceActionCreateSchema,
  VoidInvoiceActionLineOverrideSchema,
  WindowSizeSchema,
  WindowedBalanceHistorySchema,
} from '../components'

const t = initTRPC.create()

export const apiRouter = t.router({
  getApiV1Addons: t.procedure
    .input(
      type({
        'includeDeleted?': 'boolean',
        'id?': type(
          type('string')
            .and(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
            .describe('ULID (Universally Unique Lexicographically Sortable Identifier).'),
        ).array(),
        'key?': type(
          type('string')
            .and(/^[a-z0-9]+(?:_[a-z0-9]+)*$/)
            .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
            .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
            .describe('A key is a unique string that is used to identify a resource.'),
        ).array(),
        'keyVersion?': type({ '[string]': 'number.integer[]' }),
        'status?': type(AddonStatusSchema).array(),
        'currency?': type(CurrencyCodeSchema).array(),
        'page?': 'number.integer >= 1',
        'pageSize?': 'number.integer >= 1 & number.integer <= 1000',
        'order?': SortOrderSchema,
        'orderBy?': AddonOrderBySchema,
      }),
    )
    .output(AddonPaginatedResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Addons: t.procedure
    .input(AddonCreateSchema)
    .output(AddonSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AddonsAddonId: t.procedure
    .input(
      type({
        addonId: type('string')
          .and(/^[a-z0-9]+(?:_[a-z0-9]+)*$|^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
        'includeLatest?': 'boolean',
      }),
    )
    .output(AddonSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1AddonsAddonId: t.procedure
    .input(
      type({
        addonId: type('string').and(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe('Human-readable name for the resource. Between 1 and 256 characters.'),
        'description?': type('string')
          .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
          .describe('Optional description of the resource. Maximum 1024 characters.'),
        'metadata?': type(MetadataSchema)
          .or('null')
          .describe('Additional metadata for the resource.'),
        instanceType: AddonInstanceTypeSchema.describe(
          'The instanceType of the add-ons. Can be "single" or "multiple".',
        ),
        rateCards: type(RateCardSchema).array().describe('The rate cards of the add-on.'),
      }),
    )
    .output(AddonSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1AddonsAddonId: t.procedure
    .input(type({ addonId: type('string').and(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1AddonsAddonIdArchive: t.procedure
    .input(type({ addonId: type('string').and(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/) }))
    .output(AddonSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1AddonsAddonIdPublish: t.procedure
    .input(type({ addonId: type('string').and(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/) }))
    .output(AddonSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Apps: t.procedure
    .input(
      type({
        'page?': 'number.integer >= 1',
        'pageSize?': 'number.integer >= 1 & number.integer <= 1000',
      }),
    )
    .output(AppPaginatedResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1AppsCustomInvoicingInvoiceIdDraftSynchronized: t.procedure
    .input(
      type({
        invoiceId: type('string').and(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
        'invoicing?': CustomInvoicingSyncResultSchema.describe(
          'The result of the synchronization.',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1AppsCustomInvoicingInvoiceIdIssuingSynchronized: t.procedure
    .input(
      type({
        invoiceId: type('string').and(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
        'invoicing?': CustomInvoicingFinalizedInvoicingRequestSchema.describe(
          'The result of the synchronization.',
        ),
        'payment?': CustomInvoicingFinalizedPaymentRequestSchema.describe(
          'The result of the payment synchronization.',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1AppsCustomInvoicingInvoiceIdPaymentStatus: t.procedure
    .input(
      type({
        invoiceId: type('string').and(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
        trigger: CustomInvoicingPaymentTriggerSchema.describe(
          'The trigger to be executed on the invoice.',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AppsId: t.procedure
    .input(type({ id: type('string').and(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/) }))
    .output(AppSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1AppsId: t.procedure
    .input(
      type({
        id: type('string').and(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
        body: AppReplaceUpdateSchema,
      }),
    )
    .output(AppSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1AppsId: t.procedure
    .input(type({ id: type('string').and(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1AppsIdStripeApiKey: t.procedure
    .input(
      type({
        id: type('string').and(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
        secretAPIKey: 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1AppsIdStripeWebhook: t.procedure
    .input(
      type({
        id: type('string').and(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
        type: type('string').describe('The event type.'),
        livemode: type('boolean').describe('Live mode.'),
        created: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
          'The event created timestamp.',
        ),
        data: type({ object: 'unknown' }).describe('The event data.'),
      }),
    )
    .output(StripeWebhookResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1BillingCustomers: t.procedure
    .input(
      type({
        'billingProfile?': type(
          type('string')
            .and(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
            .describe('ULID (Universally Unique Lexicographically Sortable Identifier).'),
        ).array(),
        'customersWithoutPinnedProfile?': 'boolean',
        'includeAllCustomers?': 'boolean',
        'customerId?': type(
          type('string')
            .and(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
            .describe('ULID (Universally Unique Lexicographically Sortable Identifier).'),
        ).array(),
        'customerName?': 'string',
        'customerKey?': 'string',
        'customerPrimaryEmail?': 'string',
        'expand?': type(BillingProfileCustomerOverrideExpandSchema).array(),
        'order?': SortOrderSchema,
        'orderBy?': BillingProfileCustomerOverrideOrderBySchema,
        'page?': 'number.integer >= 1',
        'pageSize?': 'number.integer >= 1 & number.integer <= 1000',
      }),
    )
    .output(BillingProfileCustomerOverrideWithDetailsPaginatedResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1BillingCustomersCustomerId: t.procedure
    .input(
      type({
        customerId: type('string').and(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
        'expand?': type(BillingProfileCustomerOverrideExpandSchema).array(),
      }),
    )
    .output(BillingProfileCustomerOverrideWithDetailsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1BillingCustomersCustomerId: t.procedure
    .input(
      type({
        customerId: type('string').and(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
        'billingProfileId?': type('string')
          .and(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
          .describe(
            'The billing profile this override is associated with.\n\nIf not provided, the default billing profile is chosen if available.',
          ),
      }),
    )
    .output(BillingProfileCustomerOverrideWithDetailsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1BillingCustomersCustomerId: t.procedure
    .input(type({ customerId: type('string').and(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1BillingCustomersCustomerIdInvoicesPendingLines: t.procedure
    .input(
      type({
        customerId: type('string').and(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
        currency: CurrencyCodeSchema.describe('The currency of the lines to be created.'),
        lines: type(type(InvoicePendingLineCreateSchema).array())
          .and(type('unknown[] >= 1'))
          .describe('The lines to be created.'),
      }),
    )
    .output(InvoicePendingLineCreateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1BillingCustomersCustomerIdInvoicesSimulate: t.procedure
    .input(
      type({
        customerId: type('string').and(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
        'number?': InvoiceNumberSchema.describe('The number of the invoice.'),
        currency: CurrencyCodeSchema.describe(
          'Currency for all invoice line items.\n\nMulti currency invoices are not supported yet.',
        ),
        lines: type(InvoiceSimulationLineSchema)
          .array()
          .describe('Lines to be included in the generated invoice.'),
      }),
    )
    .output(InvoiceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1BillingInvoices: t.procedure
    .input(
      type({
        'statuses?': type(InvoiceStatusSchema).array(),
        'extendedStatuses?': 'string[]',
        'issuedAfter?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'issuedBefore?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'periodStartAfter?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'periodStartBefore?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'createdAfter?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'createdBefore?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'expand?': type(InvoiceExpandSchema).array(),
        'customers?': type(
          type('string')
            .and(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
            .describe('ULID (Universally Unique Lexicographically Sortable Identifier).'),
        ).array(),
        'includeDeleted?': 'boolean',
        'page?': 'number.integer >= 1',
        'pageSize?': 'number.integer >= 1 & number.integer <= 1000',
        'order?': SortOrderSchema,
        'orderBy?': InvoiceOrderBySchema,
      }),
    )
    .output(InvoicePaginatedResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1BillingInvoicesInvoice: t.procedure
    .input(InvoicePendingLinesActionInputSchema)
    .output(type(InvoiceSchema).array())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1BillingInvoicesInvoiceId: t.procedure
    .input(
      type({
        invoiceId: type('string').and(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
        'expand?': type(InvoiceExpandSchema).array(),
        'includeDeletedLines?': 'boolean',
      }),
    )
    .output(InvoiceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1BillingInvoicesInvoiceId: t.procedure
    .input(
      type({
        invoiceId: type('string').and(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
        'description?': type('string')
          .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
          .describe('Optional description of the resource. Maximum 1024 characters.'),
        'metadata?': type(MetadataSchema)
          .or('null')
          .describe('Additional metadata for the resource.'),
        supplier: BillingPartyReplaceUpdateSchema.describe(
          'The supplier of the lines included in the invoice.',
        ),
        customer: BillingPartyReplaceUpdateSchema.describe('The customer the invoice is sent to.'),
        lines: type(InvoiceLineReplaceUpdateSchema)
          .array()
          .describe('The lines included in the invoice.'),
        workflow: InvoiceWorkflowReplaceUpdateSchema.describe(
          'The workflow settings for the invoice.',
        ),
      }),
    )
    .output(InvoiceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1BillingInvoicesInvoiceId: t.procedure
    .input(type({ invoiceId: type('string').and(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1BillingInvoicesInvoiceIdAdvance: t.procedure
    .input(type({ invoiceId: type('string').and(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/) }))
    .output(InvoiceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1BillingInvoicesInvoiceIdApprove: t.procedure
    .input(type({ invoiceId: type('string').and(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/) }))
    .output(InvoiceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1BillingInvoicesInvoiceIdRetry: t.procedure
    .input(type({ invoiceId: type('string').and(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/) }))
    .output(InvoiceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1BillingInvoicesInvoiceIdSnapshotQuantities: t.procedure
    .input(type({ invoiceId: type('string').and(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/) }))
    .output(InvoiceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1BillingInvoicesInvoiceIdTaxesRecalculate: t.procedure
    .input(type({ invoiceId: type('string').and(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/) }))
    .output(InvoiceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1BillingInvoicesInvoiceIdVoid: t.procedure
    .input(
      type({
        invoiceId: type('string').and(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
        action: VoidInvoiceActionCreateSchema.describe(
          'The action to take on the voided line items.',
        ),
        reason: type('string').describe('The reason for voiding the invoice.'),
        'overrides?': type(type(VoidInvoiceActionLineOverrideSchema).array())
          .or('null')
          .describe(
            'Per line item overrides for the action.\n\nIf not specified, the `action` will be applied to all line items.',
          ),
      }),
    )
    .output(InvoiceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1BillingProfiles: t.procedure
    .input(
      type({
        'includeArchived?': 'boolean',
        'expand?': type(BillingProfileExpandSchema).array(),
        'page?': 'number.integer >= 1',
        'pageSize?': 'number.integer >= 1 & number.integer <= 1000',
        'order?': SortOrderSchema,
        'orderBy?': BillingProfileOrderBySchema,
      }),
    )
    .output(BillingProfilePaginatedResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1BillingProfiles: t.procedure
    .input(BillingProfileCreateSchema)
    .output(BillingProfileSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1BillingProfilesId: t.procedure
    .input(
      type({
        id: type('string').and(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
        'expand?': type(BillingProfileExpandSchema).array(),
      }),
    )
    .output(BillingProfileSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1BillingProfilesId: t.procedure
    .input(
      type({
        id: type('string').and(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe('Human-readable name for the resource. Between 1 and 256 characters.'),
        'description?': type('string')
          .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
          .describe('Optional description of the resource. Maximum 1024 characters.'),
        'metadata?': type(MetadataSchema)
          .or('null')
          .describe('Additional metadata for the resource.'),
        supplier: BillingPartySchema.describe(
          'The name and contact information for the supplier this billing profile represents',
        ),
        default: type('boolean').describe('Is this the default profile?'),
        workflow: BillingWorkflowSchema.describe('The billing workflow settings for this profile.'),
      }),
    )
    .output(BillingProfileSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1BillingProfilesId: t.procedure
    .input(type({ id: type('string').and(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Customers: t.procedure
    .input(
      type({
        'page?': 'number.integer >= 1',
        'pageSize?': 'number.integer >= 1 & number.integer <= 1000',
        'order?': SortOrderSchema,
        'orderBy?': CustomerOrderBySchema,
        'includeDeleted?': 'boolean',
        'key?': 'string',
        'name?': 'string',
        'primaryEmail?': 'string',
        'subject?': 'string',
        'planKey?': 'string',
        'expand?': type(CustomerExpandSchema).array(),
      }),
    )
    .output(CustomerPaginatedResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Customers: t.procedure
    .input(CustomerCreateSchema)
    .output(CustomerSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1CustomersCustomerIdOrKey: t.procedure
    .input(
      type({
        customerIdOrKey: ULIDOrExternalKeySchema,
        'expand?': type(CustomerExpandSchema).array(),
      }),
    )
    .output(CustomerSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1CustomersCustomerIdOrKey: t.procedure
    .input(
      type({
        customerIdOrKey: ULIDOrExternalKeySchema,
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe('Human-readable name for the resource. Between 1 and 256 characters.'),
        'description?': type('string')
          .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
          .describe('Optional description of the resource. Maximum 1024 characters.'),
        'metadata?': type(MetadataSchema)
          .or('null')
          .describe('Additional metadata for the resource.'),
        'key?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe(
            'An optional unique key of the customer.\nEither key or usageAttribution.subjectKeys must be provided.\nUseful to reference the customer in external systems.\nFor example, your database ID.',
          ),
        'usageAttribution?': CustomerUsageAttributionSchema.describe(
          'Mapping to attribute metered usage to the customer\nEither key or usageAttribution.subjectKeys must be provided.',
        ),
        'primaryEmail?': type('string').describe('The primary email address of the customer.'),
        'currency?': CurrencyCodeSchema.describe(
          'Currency of the customer.\nUsed for billing, tax and invoicing.',
        ),
        'billingAddress?': AddressSchema.describe(
          'The billing address of the customer.\nUsed for tax and invoicing.',
        ),
      }),
    )
    .output(CustomerSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1CustomersCustomerIdOrKey: t.procedure
    .input(type({ customerIdOrKey: ULIDOrExternalKeySchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1CustomersCustomerIdOrKeyAccess: t.procedure
    .input(type({ customerIdOrKey: ULIDOrExternalKeySchema }))
    .output(CustomerAccessSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1CustomersCustomerIdOrKeyApps: t.procedure
    .input(
      type({
        customerIdOrKey: ULIDOrExternalKeySchema,
        'page?': 'number.integer >= 1',
        'pageSize?': 'number.integer >= 1 & number.integer <= 1000',
        'type?': AppTypeSchema,
      }),
    )
    .output(CustomerAppDataPaginatedResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1CustomersCustomerIdOrKeyApps: t.procedure
    .input(
      type({
        customerIdOrKey: ULIDOrExternalKeySchema,
        body: type(CustomerAppDataCreateOrUpdateItemSchema).array(),
      }),
    )
    .output(type(CustomerAppDataSchema).array())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1CustomersCustomerIdOrKeyAppsAppId: t.procedure
    .input(
      type({
        customerIdOrKey: ULIDOrExternalKeySchema,
        appId: type('string').and(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1CustomersCustomerIdOrKeyEntitlementsFeatureKeyValue: t.procedure
    .input(
      type({
        customerIdOrKey: ULIDOrExternalKeySchema,
        featureKey: type('string')
          .and(/^[a-z0-9]+(?:_[a-z0-9]+)*$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
        'time?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      }),
    )
    .output(EntitlementValueSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1CustomersCustomerIdOrKeyStripe: t.procedure
    .input(type({ customerIdOrKey: ULIDOrExternalKeySchema }))
    .output(StripeCustomerAppDataSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1CustomersCustomerIdOrKeyStripe: t.procedure
    .input(
      type({
        customerIdOrKey: ULIDOrExternalKeySchema,
        stripeCustomerId: type('string').describe('The Stripe customer ID.'),
        'stripeDefaultPaymentMethodId?': type('string').describe(
          'The Stripe default payment method ID.',
        ),
      }),
    )
    .output(StripeCustomerAppDataSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1CustomersCustomerIdOrKeyStripePortal: t.procedure
    .input(
      type({
        customerIdOrKey: ULIDOrExternalKeySchema,
        'configurationId?': type('string').describe(
          'The ID of an existing configuration to use for this session,\ndescribing its functionality and features.\nIf not specified, the session uses the default configuration.\n\nSee https://docs.stripe.com/api/customer_portal/sessions/create#create_portal_session-configuration',
        ),
        'locale?': type('string').describe(
          'The IETF language tag of the locale customer portal is displayed in.\nIf blank or auto, the customer’s preferred_locales or browser’s locale is used.\n\nSee: https://docs.stripe.com/api/customer_portal/sessions/create#create_portal_session-locale',
        ),
        'returnUrl?': type('string').describe(
          'The URL to redirect the customer to after they have completed\ntheir requested actions.\n\nSee: https://docs.stripe.com/api/customer_portal/sessions/create#create_portal_session-return_url',
        ),
      }),
    )
    .output(StripeCustomerPortalSessionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1CustomersCustomerIdOrKeySubscriptions: t.procedure
    .input(
      type({
        customerIdOrKey: ULIDOrExternalKeySchema,
        'status?': type(SubscriptionStatusSchema).array(),
        'order?': SortOrderSchema,
        'orderBy?': CustomerSubscriptionOrderBySchema,
        'page?': 'number.integer >= 1',
        'pageSize?': 'number.integer >= 1 & number.integer <= 1000',
      }),
    )
    .output(SubscriptionPaginatedResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1DebugMetrics: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1Entitlements: t.procedure
    .input(
      type({
        'feature?': 'string[]',
        'subject?': 'string[]',
        'entitlementType?': type(EntitlementTypeSchema).array(),
        'excludeInactive?': 'boolean',
        'page?': 'number.integer >= 1',
        'pageSize?': 'number.integer >= 1 & number.integer <= 1000',
        'offset?': 'number.integer >= 0',
        'limit?': 'number.integer >= 1 & number.integer <= 1000',
        'order?': SortOrderSchema,
        'orderBy?': EntitlementOrderBySchema,
      }),
    )
    .output(ListEntitlementsResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1EntitlementsEntitlementId: t.procedure
    .input(
      type({ entitlementId: type('string').and(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/) }),
    )
    .output(EntitlementSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Events: t.procedure
    .input(
      type({
        'clientId?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters')),
        'ingestedAtFrom?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'ingestedAtTo?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'id?': 'string',
        'subject?': 'string',
        'customerId?': type(
          type('string')
            .and(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
            .describe('ULID (Universally Unique Lexicographically Sortable Identifier).'),
        ).array(),
        'from?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'to?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'limit?': 'number.integer >= 1 & number.integer <= 100',
      }),
    )
    .output(type(IngestedEventSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Events: t.procedure.input(EventSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1Features: t.procedure
    .input(
      type({
        'meterSlug?': 'string[]',
        'includeArchived?': 'boolean',
        'page?': 'number.integer >= 1',
        'pageSize?': 'number.integer >= 1 & number.integer <= 1000',
        'offset?': 'number.integer >= 0',
        'limit?': 'number.integer >= 1 & number.integer <= 1000',
        'order?': SortOrderSchema,
        'orderBy?': FeatureOrderBySchema,
      }),
    )
    .output(ListFeaturesResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Features: t.procedure
    .input(FeatureCreateInputsSchema)
    .output(FeatureSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1FeaturesFeatureId: t.procedure
    .input(type({ featureId: 'string' }))
    .output(FeatureSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1FeaturesFeatureId: t.procedure.input(type({ featureId: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1Grants: t.procedure
    .input(
      type({
        'feature?': 'string[]',
        'subject?': 'string[]',
        'includeDeleted?': 'boolean',
        'page?': 'number.integer >= 1',
        'pageSize?': 'number.integer >= 1 & number.integer <= 1000',
        'offset?': 'number.integer >= 0',
        'limit?': 'number.integer >= 1 & number.integer <= 1000',
        'order?': SortOrderSchema,
        'orderBy?': GrantOrderBySchema,
      }),
    )
    .output(type(type(EntitlementGrantSchema).array()).or(GrantPaginatedResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1GrantsGrantId: t.procedure
    .input(
      type({
        grantId: 'string',
        'at?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1InfoCurrencies: t.procedure.output(type(CurrencySchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1InfoProgressId: t.procedure
    .input(type({ id: 'string' }))
    .output(ProgressSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1MarketplaceListings: t.procedure
    .input(
      type({
        'page?': 'number.integer >= 1',
        'pageSize?': 'number.integer >= 1 & number.integer <= 1000',
      }),
    )
    .output(MarketplaceListingPaginatedResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1MarketplaceListingsType: t.procedure
    .input(type({ type: AppTypeSchema }))
    .output(MarketplaceListingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1MarketplaceListingsTypeInstall: t.procedure
    .input(
      type({
        type: AppTypeSchema,
        'name?': type('string').describe(
          "Name of the application to install.\n\nIf name is not provided defaults to the marketplace listing's name.",
        ),
        'createBillingProfile?': type('boolean').describe(
          'If true, a billing profile will be created for the app.\nThe Stripe app will be also set as the default billing profile if the current default is a Sandbox app.\nCustom Invoicing apps use the Auto Collection preset with an OpenMeter supplier\nin the US (postal code 94114), without replacing the default profile.',
        ),
      }),
    )
    .output(MarketplaceInstallResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1MarketplaceListingsTypeInstallApikey: t.procedure
    .input(
      type({
        type: AppTypeSchema,
        'name?': type('string').describe(
          "Name of the application to install.\n\nIf name is not provided defaults to the marketplace listing's name.",
        ),
        'createBillingProfile?': type('boolean').describe(
          'If true, a billing profile will be created for the app.\nThe Stripe app will be also set as the default billing profile if the current default is a Sandbox app.\nCustom Invoicing apps use the Auto Collection preset with an OpenMeter supplier\nin the US (postal code 94114), without replacing the default profile.',
        ),
        apiKey: type('string').describe(
          'The API key for the provider.\nFor example, the Stripe API key.',
        ),
      }),
    )
    .output(MarketplaceInstallResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1MarketplaceListingsTypeInstallOauth2: t.procedure
    .input(type({ type: AppTypeSchema }))
    .output(ClientAppStartResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1MarketplaceListingsTypeInstallOauth2Authorize: t.procedure
    .input(
      type({
        'state?': 'string',
        'code?': 'string',
        'error?': OAuth2AuthorizationCodeGrantErrorTypeSchema,
        'error_description?': 'string',
        'error_uri?': 'string',
        type: AppTypeSchema,
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Meters: t.procedure
    .input(
      type({
        'page?': 'number.integer >= 1',
        'pageSize?': 'number.integer >= 1 & number.integer <= 1000',
        'order?': SortOrderSchema,
        'orderBy?': MeterOrderBySchema,
        'includeDeleted?': 'boolean',
      }),
    )
    .output(type(MeterSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Meters: t.procedure
    .input(MeterCreateSchema)
    .output(MeterSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1MetersMeterIdOrSlug: t.procedure
    .input(
      type({
        meterIdOrSlug: type('string')
          .and(/^[a-z0-9]+(?:_[a-z0-9]+)*$|^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
      }),
    )
    .output(MeterSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1MetersMeterIdOrSlug: t.procedure
    .input(
      type({
        meterIdOrSlug: type('string')
          .and(/^[a-z0-9]+(?:_[a-z0-9]+)*$|^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
        'description?': type('string')
          .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
          .describe('Optional description of the resource. Maximum 1024 characters.'),
        'metadata?': type(MetadataSchema)
          .or('null')
          .describe('Additional metadata for the resource.'),
        'name?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe(
            'Human-readable name for the resource. Between 1 and 256 characters.\nDefaults to the slug if not specified.',
          ),
        'groupBy?': type({ '[string]': 'string' }).describe(
          'Named JSONPath expressions to extract the group by values from the event data.\n\nKeys must be unique and consist only alphanumeric and underscore characters.',
        ),
      }),
    )
    .output(MeterSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1MetersMeterIdOrSlug: t.procedure
    .input(
      type({
        meterIdOrSlug: type('string')
          .and(/^[a-z0-9]+(?:_[a-z0-9]+)*$|^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1MetersMeterIdOrSlugGroupByGroupByKeyValues: t.procedure
    .input(
      type({
        meterIdOrSlug: type('string')
          .and(/^[a-z0-9]+(?:_[a-z0-9]+)*$|^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
        groupByKey: 'string',
        'from?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'to?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      }),
    )
    .output(type('string[]'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1MetersMeterIdOrSlugQuery: t.procedure
    .input(
      type({
        meterIdOrSlug: type('string')
          .and(/^[a-z0-9]+(?:_[a-z0-9]+)*$|^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
        'clientId?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters')),
        'from?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'to?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'windowSize?': WindowSizeSchema,
        'windowTimeZone?': 'string',
        'subject?': 'string[]',
        'filterCustomerId?': type('string[]').and(type('unknown[] <= 100')),
        'filterGroupBy?': type({ '[string]': 'string' }),
        'groupBy?': 'string[]',
      }),
    )
    .output(MeterQueryResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1MetersMeterIdOrSlugQuery: t.procedure
    .input(
      type({
        meterIdOrSlug: type('string')
          .and(/^[a-z0-9]+(?:_[a-z0-9]+)*$|^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
        'clientId?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters'))
          .describe('Client ID\nUseful to track progress of a query.'),
        'from?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('Start date-time in RFC 3339 format.\n\nInclusive.'),
        'to?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('End date-time in RFC 3339 format.\n\nInclusive.'),
        'windowSize?': WindowSizeSchema.describe(
          'If not specified, a single usage aggregate will be returned for the entirety of the specified period for each subject and group.',
        ),
        'windowTimeZone?': type('string').describe(
          'The value is the name of the time zone as defined in the IANA Time Zone Database (http://www.iana.org/time-zones).\nIf not specified, the UTC timezone will be used.',
        ),
        'subject?': type('string[]')
          .and(type('unknown[] <= 100'))
          .describe('Filtering by multiple subjects.'),
        'filterCustomerId?': type('string[]')
          .and(type('unknown[] <= 100'))
          .describe('Filtering by multiple customers.'),
        'filterGroupBy?': type({ '[string]': 'string[]' }).describe(
          'Simple filter for group bys with exact match.',
        ),
        'advancedMeterGroupByFilters?': type({ '[string]': FilterStringSchema }).describe(
          'Optional advanced meter group by filters.\nYou can use this to filter for values of the meter groupBy fields.',
        ),
        'groupBy?': type('string[]')
          .and(type('unknown[] <= 100'))
          .describe(
            'If not specified a single aggregate will be returned for each subject and time window.\n`subject` is a reserved group by value.',
          ),
      }),
    )
    .output(MeterQueryResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1MetersMeterIdOrSlugSubjects: t.procedure
    .input(
      type({
        meterIdOrSlug: type('string')
          .and(/^[a-z0-9]+(?:_[a-z0-9]+)*$|^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
        'from?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'to?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      }),
    )
    .output(type('string[]'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1NotificationChannels: t.procedure
    .input(
      type({
        'includeDeleted?': 'boolean',
        'includeDisabled?': 'boolean',
        'page?': 'number.integer >= 1',
        'pageSize?': 'number.integer >= 1 & number.integer <= 1000',
        'order?': SortOrderSchema,
        'orderBy?': NotificationChannelOrderBySchema,
      }),
    )
    .output(NotificationChannelPaginatedResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1NotificationChannels: t.procedure
    .input(NotificationChannelCreateRequestSchema)
    .output(NotificationChannelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1NotificationChannelsChannelId: t.procedure
    .input(type({ channelId: type('string').and(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/) }))
    .output(NotificationChannelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1NotificationChannelsChannelId: t.procedure
    .input(
      type({
        channelId: type('string').and(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
        body: NotificationChannelCreateRequestSchema,
      }),
    )
    .output(NotificationChannelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1NotificationChannelsChannelId: t.procedure
    .input(type({ channelId: type('string').and(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1NotificationEvents: t.procedure
    .input(
      type({
        'from?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'to?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'feature?': 'string[]',
        'subject?': 'string[]',
        'rule?': type(
          type('string')
            .and(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
            .describe('ULID (Universally Unique Lexicographically Sortable Identifier).'),
        ).array(),
        'channel?': type(
          type('string')
            .and(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
            .describe('ULID (Universally Unique Lexicographically Sortable Identifier).'),
        ).array(),
        'page?': 'number.integer >= 1',
        'pageSize?': 'number.integer >= 1 & number.integer <= 1000',
        'order?': SortOrderSchema,
        'orderBy?': NotificationEventOrderBySchema,
      }),
    )
    .output(NotificationEventPaginatedResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1NotificationEventsEventId: t.procedure
    .input(type({ eventId: 'string' }))
    .output(NotificationEventSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1NotificationEventsEventIdResend: t.procedure
    .input(
      type({
        eventId: type('string').and(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
        'channels?': type(
          type('string')
            .and(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
            .describe('ULID (Universally Unique Lexicographically Sortable Identifier).'),
        )
          .array()
          .describe('Notification channels to which the event should be re-sent.'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1NotificationRules: t.procedure
    .input(
      type({
        'includeDeleted?': 'boolean',
        'includeDisabled?': 'boolean',
        'feature?': type(
          type('string')
            .and(/^[a-z0-9]+(?:_[a-z0-9]+)*$|^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
            .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
            .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
            .describe(
              'ULID (Universally Unique Lexicographically Sortable Identifier).\nA key is a unique string that is used to identify a resource.\n\nTODO: this is a temporary solution to support both ULID and Key in the same spec for codegen.',
            ),
        ).array(),
        'channel?': 'string[]',
        'page?': 'number.integer >= 1',
        'pageSize?': 'number.integer >= 1 & number.integer <= 1000',
        'order?': SortOrderSchema,
        'orderBy?': NotificationRuleOrderBySchema,
      }),
    )
    .output(NotificationRulePaginatedResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1NotificationRules: t.procedure
    .input(NotificationRuleCreateRequestSchema)
    .output(NotificationRuleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1NotificationRulesRuleId: t.procedure
    .input(type({ ruleId: type('string').and(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/) }))
    .output(NotificationRuleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1NotificationRulesRuleId: t.procedure
    .input(
      type({
        ruleId: type('string').and(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
        body: NotificationRuleCreateRequestSchema,
      }),
    )
    .output(NotificationRuleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1NotificationRulesRuleId: t.procedure
    .input(type({ ruleId: type('string').and(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1NotificationRulesRuleIdTest: t.procedure
    .input(type({ ruleId: type('string').and(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/) }))
    .output(NotificationEventSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Plans: t.procedure
    .input(
      type({
        'includeDeleted?': 'boolean',
        'id?': type(
          type('string')
            .and(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
            .describe('ULID (Universally Unique Lexicographically Sortable Identifier).'),
        ).array(),
        'key?': type(
          type('string')
            .and(/^[a-z0-9]+(?:_[a-z0-9]+)*$/)
            .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
            .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
            .describe('A key is a unique string that is used to identify a resource.'),
        ).array(),
        'keyVersion?': type({ '[string]': 'number.integer[]' }),
        'status?': type(PlanStatusSchema).array(),
        'currency?': type(CurrencyCodeSchema).array(),
        'page?': 'number.integer >= 1',
        'pageSize?': 'number.integer >= 1 & number.integer <= 1000',
        'order?': SortOrderSchema,
        'orderBy?': PlanOrderBySchema,
      }),
    )
    .output(PlanPaginatedResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Plans: t.procedure
    .input(PlanCreateSchema)
    .output(PlanSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1PlansPlanIdOrKeyNext: t.procedure
    .input(
      type({
        planIdOrKey: type('string')
          .and(/^[a-z0-9]+(?:_[a-z0-9]+)*$|^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
      }),
    )
    .output(PlanSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1PlansPlanId: t.procedure
    .input(
      type({
        planId: type('string')
          .and(/^[a-z0-9]+(?:_[a-z0-9]+)*$|^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
        'includeLatest?': 'boolean',
      }),
    )
    .output(PlanSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1PlansPlanId: t.procedure
    .input(
      type({
        planId: type('string').and(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe('Human-readable name for the resource. Between 1 and 256 characters.'),
        'description?': type('string')
          .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
          .describe('Optional description of the resource. Maximum 1024 characters.'),
        'metadata?': type(MetadataSchema)
          .or('null')
          .describe('Additional metadata for the resource.'),
        'alignment?': AlignmentSchema.describe('Alignment configuration for the plan.'),
        billingCadence: type(
          /^P(?:(\d+W)|(?!.*W)(?=\d|T\d)(\d+Y)?(\d+M)?(\d+D)?(T(?=\d)(\d+H)?(\d+M)?(\d+([.,]\d+)?S)?)?)$/,
        ).describe(
          'The default billing cadence for subscriptions using this plan.\nDefines how often customers are billed using ISO8601 duration format.\nExamples: "P1M" (monthly), "P3M" (quarterly), "P1Y" (annually).',
        ),
        'proRatingConfig?': ProRatingConfigSchema.describe(
          'Default pro-rating configuration for subscriptions using this plan.',
        ),
        'settlementMode?': BillingSettlementModeSchema.describe(
          'The settlement mode of the plan.\nIt determines how the billing system generates invoices and credits for the subscriptions using this plan.\n- credit_then_invoice: credits from the previous billing period are applied first, then the remaining balance is invoiced.\n- credit_only: only credits from the previous billing period are generated and applied. No invoices are generated for the subscription.\nThis is the default and most common settlement mode.',
        ),
        phases: type(type(PlanPhaseSchema).array())
          .and(type('unknown[] >= 1'))
          .describe(
            "The plan phase or pricing ramp allows changing a plan's rate cards over time as a subscription progresses.\nA phase switch occurs only at the end of a billing period, ensuring that a single subscription invoice will not include charges from different phase prices.",
          ),
      }),
    )
    .output(PlanSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1PlansPlanId: t.procedure
    .input(type({ planId: type('string').and(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1PlansPlanIdAddons: t.procedure
    .input(
      type({
        planId: type('string')
          .and(/^[a-z0-9]+(?:_[a-z0-9]+)*$|^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
        'includeDeleted?': 'boolean',
        'id?': type(
          type('string')
            .and(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
            .describe('ULID (Universally Unique Lexicographically Sortable Identifier).'),
        ).array(),
        'key?': type(
          type('string')
            .and(/^[a-z0-9]+(?:_[a-z0-9]+)*$/)
            .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
            .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
            .describe('A key is a unique string that is used to identify a resource.'),
        ).array(),
        'keyVersion?': type({ '[string]': 'number.integer[]' }),
        'page?': 'number.integer >= 1',
        'pageSize?': 'number.integer >= 1 & number.integer <= 1000',
        'order?': SortOrderSchema,
        'orderBy?': PlanAddonOrderBySchema,
      }),
    )
    .output(PlanAddonPaginatedResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1PlansPlanIdAddons: t.procedure
    .input(
      type({
        planId: type('string').and(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
        'metadata?': MetadataSchema.describe('Additional metadata for the resource.'),
        fromPlanPhase: type('string').describe(
          'The key of the plan phase from the add-on becomes available for purchase.',
        ),
        'maxQuantity?': type('number.integer').describe(
          'The maximum number of times the add-on can be purchased for the plan.\nIt is not applicable for add-ons with single instance type.',
        ),
        addonId: type('string')
          .and(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
          .describe('The add-on unique identifier in ULID format.'),
      }),
    )
    .output(PlanAddonSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1PlansPlanIdAddonsPlanAddonId: t.procedure
    .input(
      type({
        planId: type('string')
          .and(/^[a-z0-9]+(?:_[a-z0-9]+)*$|^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
        planAddonId: type('string')
          .and(/^[a-z0-9]+(?:_[a-z0-9]+)*$|^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
      }),
    )
    .output(PlanAddonSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1PlansPlanIdAddonsPlanAddonId: t.procedure
    .input(
      type({
        planId: type('string').and(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
        planAddonId: type('string').and(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
        'metadata?': MetadataSchema.describe('Additional metadata for the resource.'),
        fromPlanPhase: type('string').describe(
          'The key of the plan phase from the add-on becomes available for purchase.',
        ),
        'maxQuantity?': type('number.integer').describe(
          'The maximum number of times the add-on can be purchased for the plan.\nIt is not applicable for add-ons with single instance type.',
        ),
      }),
    )
    .output(PlanAddonSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1PlansPlanIdAddonsPlanAddonId: t.procedure
    .input(
      type({
        planId: type('string').and(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
        planAddonId: type('string').and(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1PlansPlanIdArchive: t.procedure
    .input(type({ planId: type('string').and(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/) }))
    .output(PlanSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1PlansPlanIdPublish: t.procedure
    .input(type({ planId: type('string').and(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/) }))
    .output(PlanSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1PortalMetersMeterSlugQuery: t.procedure
    .input(
      type({
        meterSlug: type('string')
          .and(/^[a-z0-9]+(?:_[a-z0-9]+)*$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
        'clientId?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters')),
        'from?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'to?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'windowSize?': WindowSizeSchema,
        'windowTimeZone?': 'string',
        'filterCustomerId?': type('string[]').and(type('unknown[] <= 100')),
        'filterGroupBy?': type({ '[string]': 'string' }),
        'groupBy?': 'string[]',
      }),
    )
    .output(MeterQueryResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1PortalTokens: t.procedure
    .input(type({ 'limit?': 'number.integer >= 1 & number.integer <= 100' }))
    .output(type(PortalTokenSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1PortalTokens: t.procedure
    .input(PortalTokenSchema)
    .output(PortalTokenSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1PortalTokensInvalidate: t.procedure
    .input(
      type({
        'id?': type('string').describe('Invalidate a portal token by ID.'),
        'subject?': type('string').describe('Invalidate all portal tokens for a subject.'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1StripeCheckoutSessions: t.procedure
    .input(CreateStripeCheckoutSessionRequestSchema)
    .output(CreateStripeCheckoutSessionResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Subjects: t.procedure.output(type(SubjectSchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV1Subjects: t.procedure
    .input(type(SubjectUpsertSchema).array())
    .output(type(SubjectSchema).array())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SubjectsSubjectIdOrKey: t.procedure
    .input(type({ subjectIdOrKey: 'string' }))
    .output(SubjectSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1SubjectsSubjectIdOrKey: t.procedure
    .input(type({ subjectIdOrKey: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SubjectsSubjectIdOrKeyEntitlements: t.procedure
    .input(type({ subjectIdOrKey: 'string', 'includeDeleted?': 'boolean' }))
    .output(type(EntitlementSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SubjectsSubjectIdOrKeyEntitlements: t.procedure
    .input(type({ subjectIdOrKey: 'string', body: EntitlementCreateInputsSchema }))
    .output(EntitlementSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SubjectsSubjectIdOrKeyEntitlementsEntitlementIdOrFeatureKeyGrants: t.procedure
    .input(
      type({
        subjectIdOrKey: 'string',
        entitlementIdOrFeatureKey: 'string',
        'includeDeleted?': 'boolean',
        'orderBy?': GrantOrderBySchema,
      }),
    )
    .output(type(EntitlementGrantSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SubjectsSubjectIdOrKeyEntitlementsEntitlementIdOrFeatureKeyGrants: t.procedure
    .input(
      type({
        subjectIdOrKey: 'string',
        entitlementIdOrFeatureKey: 'string',
        amount: type('number >= 0').describe('The amount to grant. Should be a positive number.'),
        'priority?': type('number.integer >= 1 & number.integer <= 255').describe(
          'The priority of the grant. Grants with higher priority are applied first.\nPriority is a positive decimal numbers. With lower numbers indicating higher importance.\nFor example, a priority of 1 is more urgent than a priority of 2.\nWhen there are several grants available for the same subject, the system selects the grant with the highest priority.\nIn cases where grants share the same priority level, the grant closest to its expiration will be used first.\nIn the case of two grants have identical priorities and expiration dates, the system will use the grant that was created first.',
        ),
        effectiveAt: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'Effective date for grants and anchor for recurring grants. Provided value will be ceiled to metering windowSize (minute).',
        ),
        expiration: ExpirationPeriodSchema.describe('The grant expiration definition'),
        'maxRolloverAmount?': type('number').describe(
          'Grants are rolled over at reset, after which they can have a different balance compared to what they had before the reset.\nBalance after the reset is calculated as: Balance_After_Reset = MIN(MaxRolloverAmount, MAX(Balance_Before_Reset, MinRolloverAmount))',
        ),
        'minRolloverAmount?': type('number').describe(
          'Grants are rolled over at reset, after which they can have a different balance compared to what they had before the reset.\nBalance after the reset is calculated as: Balance_After_Reset = MIN(MaxRolloverAmount, MAX(Balance_Before_Reset, MinRolloverAmount))',
        ),
        'metadata?': MetadataSchema.describe('The grant metadata.'),
        'recurrence?': RecurringPeriodCreateInputSchema.describe('The subject of the grant.'),
      }),
    )
    .output(EntitlementGrantSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1SubjectsSubjectIdOrKeyEntitlementsEntitlementIdOrFeatureKeyOverride: t.procedure
    .input(
      type({
        subjectIdOrKey: 'string',
        entitlementIdOrFeatureKey: 'string',
        body: EntitlementCreateInputsSchema,
      }),
    )
    .output(EntitlementSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SubjectsSubjectIdOrKeyEntitlementsEntitlementIdOrFeatureKeyValue: t.procedure
    .input(
      type({
        subjectIdOrKey: 'string',
        entitlementIdOrFeatureKey: 'string',
        'time?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      }),
    )
    .output(EntitlementValueSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SubjectsSubjectIdOrKeyEntitlementsEntitlementId: t.procedure
    .input(type({ subjectIdOrKey: 'string', entitlementId: 'string' }))
    .output(EntitlementSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1SubjectsSubjectIdOrKeyEntitlementsEntitlementId: t.procedure
    .input(type({ subjectIdOrKey: 'string', entitlementId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SubjectsSubjectIdOrKeyEntitlementsEntitlementIdHistory: t.procedure
    .input(
      type({
        subjectIdOrKey: 'string',
        entitlementId: 'string',
        'from?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'to?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        windowSize: WindowSizeSchema,
        'windowTimeZone?': 'string',
      }),
    )
    .output(WindowedBalanceHistorySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SubjectsSubjectIdOrKeyEntitlementsEntitlementIdReset: t.procedure
    .input(
      type({
        subjectIdOrKey: 'string',
        entitlementId: 'string',
        'effectiveAt?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'The time at which the reset takes effect, defaults to now. The reset cannot be in the future. The provided value is truncated to the minute due to how historical meter data is stored.',
        ),
        'retainAnchor?': type('boolean').describe(
          'Determines whether the usage period anchor is retained or reset to the effectiveAt time.\n- If true, the usage period anchor is retained.\n- If false, the usage period anchor is reset to the effectiveAt time.',
        ),
        'preserveOverage?': type('boolean').describe(
          "Determines whether the overage is preserved or forgiven, overriding the entitlement's default behavior.\n- If true, the overage is preserved.\n- If false, the overage is forgiven.",
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Subscriptions: t.procedure
    .input(SubscriptionCreateSchema)
    .output(SubscriptionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SubscriptionsSubscriptionId: t.procedure
    .input(
      type({
        subscriptionId: type('string').and(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
        'at?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      }),
    )
    .output(SubscriptionExpandedSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1SubscriptionsSubscriptionId: t.procedure
    .input(
      type({ subscriptionId: type('string').and(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/) }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV1SubscriptionsSubscriptionId: t.procedure
    .input(
      type({
        subscriptionId: type('string').and(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
        customizations: type(type(SubscriptionEditOperationSchema).array())
          .and(type('unknown[] <= 100'))
          .describe(
            'Batch processing commands for manipulating running subscriptions.\nThe key format is `/phases/{phaseKey}` or `/phases/{phaseKey}/items/{itemKey}`.',
          ),
        'timing?': SubscriptionTimingSchema.describe(
          'Whether the billing period should be restarted.Timing configuration to allow for the changes to take effect at different times.',
        ),
      }),
    )
    .output(SubscriptionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SubscriptionsSubscriptionIdAddons: t.procedure
    .input(
      type({ subscriptionId: type('string').and(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/) }),
    )
    .output(type(SubscriptionAddonSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SubscriptionsSubscriptionIdAddons: t.procedure
    .input(
      type({
        subscriptionId: type('string').and(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe('Human-readable name for the resource. Between 1 and 256 characters.'),
        'description?': type('string')
          .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
          .describe('Optional description of the resource. Maximum 1024 characters.'),
        'metadata?': type(MetadataSchema)
          .or('null')
          .describe('Additional metadata for the resource.'),
        quantity: type('number.integer >= 0').describe(
          'The quantity of the add-on. Always 1 for single instance add-ons.',
        ),
        timing: SubscriptionTimingSchema.describe(
          'The timing of the operation. After the create or update, a new entry will be created in the timeline.',
        ),
        addon: type({
          id: type('string')
            .and(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
            .describe('The ID of the add-on.'),
        }).describe('The add-on to create.'),
      }),
    )
    .output(SubscriptionAddonSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SubscriptionsSubscriptionIdAddonsSubscriptionAddonId: t.procedure
    .input(
      type({
        subscriptionId: type('string').and(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
        subscriptionAddonId: type('string').and(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
      }),
    )
    .output(SubscriptionAddonSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV1SubscriptionsSubscriptionIdAddonsSubscriptionAddonId: t.procedure
    .input(
      type({
        subscriptionId: type('string').and(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
        subscriptionAddonId: type('string').and(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
        'name?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe('Human-readable name for the resource. Between 1 and 256 characters.'),
        'description?': type('string')
          .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
          .describe('Optional description of the resource. Maximum 1024 characters.'),
        'metadata?': type(MetadataSchema)
          .or('null')
          .describe('Additional metadata for the resource.'),
        'quantity?': type('number.integer >= 0').describe(
          'The quantity of the add-on. Always 1 for single instance add-ons.',
        ),
        'timing?': SubscriptionTimingSchema.describe(
          'The timing of the operation. After the create or update, a new entry will be created in the timeline.',
        ),
      }),
    )
    .output(SubscriptionAddonSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SubscriptionsSubscriptionIdCancel: t.procedure
    .input(
      type({
        subscriptionId: type('string').and(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
        'timing?': SubscriptionTimingSchema.describe(
          'If not provided the subscription is canceled immediately.',
        ),
      }),
    )
    .output(SubscriptionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SubscriptionsSubscriptionIdChange: t.procedure
    .input(
      type({
        subscriptionId: type('string').and(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
        body: SubscriptionChangeSchema,
      }),
    )
    .output(SubscriptionChangeResponseBodySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SubscriptionsSubscriptionIdMigrate: t.procedure
    .input(
      type({
        subscriptionId: type('string').and(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
        'timing?': SubscriptionTimingSchema.describe(
          'When the migration takes effect: immediately, at the next billing cycle, or at an explicit billing-aligned timestamp.\nIn-place migrations may be scheduled into a later phase when the current and target phase timelines match.\nThe target plan reference is saved immediately; changed items take effect at the requested time.\nPast or unsupported times return an error.',
        ),
        'targetVersion?': type('number.integer >= 1').describe(
          'A strictly later version of the current plan to migrate to.\nIf not provided, the subscription will migrate to the latest version of the current plan.',
        ),
        'startingPhase?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe(
            'Explicitly replace the subscription, starting in this target plan phase.\nProviding this field always selects replacement, even if the phase matches the current one.\nReplacement may produce billing adjustments and does not transfer addons.\nOmit it to migrate in place; incompatible phase timelines then return an error.',
          ),
        'billingAnchor?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          "The anchor used with the plan's billing cadence to calculate billing periods.\nIf startingPhase is omitted and this anchor is omitted or equal to the existing one, migration preserves the current subscription.\nProviding a different anchor ends the current subscription and creates a replacement.\nThe supplied anchor is preserved; it may be before or after the replacement's start time.",
        ),
      }),
    )
    .output(SubscriptionChangeResponseBodySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SubscriptionsSubscriptionIdRestore: t.procedure
    .input(
      type({ subscriptionId: type('string').and(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/) }),
    )
    .output(SubscriptionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SubscriptionsSubscriptionIdUnscheduleCancelation: t.procedure
    .input(
      type({ subscriptionId: type('string').and(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/) }),
    )
    .output(SubscriptionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2CustomersCustomerIdOrKeyEntitlements: t.procedure
    .input(
      type({
        customerIdOrKey: ULIDOrExternalKeySchema,
        'includeDeleted?': 'boolean',
        'page?': 'number.integer >= 1',
        'pageSize?': 'number.integer >= 1 & number.integer <= 1000',
        'order?': SortOrderSchema,
        'orderBy?': EntitlementOrderBySchema,
      }),
    )
    .output(EntitlementV2PaginatedResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2CustomersCustomerIdOrKeyEntitlements: t.procedure
    .input(
      type({ customerIdOrKey: ULIDOrExternalKeySchema, body: EntitlementV2CreateInputsSchema }),
    )
    .output(EntitlementV2Schema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2CustomersCustomerIdOrKeyEntitlementsEntitlementIdOrFeatureKey: t.procedure
    .input(
      type({
        customerIdOrKey: ULIDOrExternalKeySchema,
        entitlementIdOrFeatureKey: type('string')
          .and(/^[a-z0-9]+(?:_[a-z0-9]+)*$|^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
      }),
    )
    .output(EntitlementV2Schema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2CustomersCustomerIdOrKeyEntitlementsEntitlementIdOrFeatureKey: t.procedure
    .input(
      type({
        customerIdOrKey: ULIDOrExternalKeySchema,
        entitlementIdOrFeatureKey: type('string')
          .and(/^[a-z0-9]+(?:_[a-z0-9]+)*$|^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2CustomersCustomerIdOrKeyEntitlementsEntitlementIdOrFeatureKeyGrants: t.procedure
    .input(
      type({
        customerIdOrKey: ULIDOrExternalKeySchema,
        entitlementIdOrFeatureKey: type('string')
          .and(/^[a-z0-9]+(?:_[a-z0-9]+)*$|^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
        'includeDeleted?': 'boolean',
        'page?': 'number.integer >= 1',
        'pageSize?': 'number.integer >= 1 & number.integer <= 1000',
        'offset?': 'number.integer >= 0',
        'limit?': 'number.integer >= 1 & number.integer <= 1000',
        'order?': SortOrderSchema,
        'orderBy?': GrantOrderBySchema,
      }),
    )
    .output(GrantV2PaginatedResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2CustomersCustomerIdOrKeyEntitlementsEntitlementIdOrFeatureKeyGrants: t.procedure
    .input(
      type({
        customerIdOrKey: ULIDOrExternalKeySchema,
        entitlementIdOrFeatureKey: type('string')
          .and(/^[a-z0-9]+(?:_[a-z0-9]+)*$|^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
        amount: type('number >= 0').describe('The amount to grant. Should be a positive number.'),
        'priority?': type('number.integer >= 1 & number.integer <= 255').describe(
          'The priority of the grant. Grants with higher priority are applied first.\nPriority is a positive decimal numbers. With lower numbers indicating higher importance.\nFor example, a priority of 1 is more urgent than a priority of 2.\nWhen there are several grants available for the same subject, the system selects the grant with the highest priority.\nIn cases where grants share the same priority level, the grant closest to its expiration will be used first.\nIn the case of two grants have identical priorities and expiration dates, the system will use the grant that was created first.',
        ),
        effectiveAt: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'Effective date for grants and anchor for recurring grants. Provided value will be ceiled to metering windowSize (minute).',
        ),
        'minRolloverAmount?': type('number').describe(
          'Grants are rolled over at reset, after which they can have a different balance compared to what they had before the reset.\nBalance after the reset is calculated as: Balance_After_Reset = MIN(MaxRolloverAmount, MAX(Balance_Before_Reset, MinRolloverAmount))',
        ),
        'metadata?': MetadataSchema.describe('The grant metadata.'),
        'recurrence?': RecurringPeriodCreateInputSchema.describe('The subject of the grant.'),
        'maxRolloverAmount?': type('number').describe(
          'Grants are rolled over at reset, after which they can have a different balance compared to what they had before the reset. The default value equals grant amount.\nBalance after the reset is calculated as: Balance_After_Reset = MIN(MaxRolloverAmount, MAX(Balance_Before_Reset, MinRolloverAmount))',
        ),
        'expiration?': ExpirationPeriodSchema.describe(
          'The grant expiration definition. If no expiration is provided, the grant can be active indefinitely.',
        ),
        'annotations?': AnnotationsSchema.describe('Grant annotations'),
      }),
    )
    .output(EntitlementGrantV2Schema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2CustomersCustomerIdOrKeyEntitlementsEntitlementIdOrFeatureKeyHistory: t.procedure
    .input(
      type({
        customerIdOrKey: ULIDOrExternalKeySchema,
        entitlementIdOrFeatureKey: type('string')
          .and(/^[a-z0-9]+(?:_[a-z0-9]+)*$|^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
        'from?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'to?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        windowSize: WindowSizeSchema,
        'windowTimeZone?': 'string',
      }),
    )
    .output(WindowedBalanceHistorySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2CustomersCustomerIdOrKeyEntitlementsEntitlementIdOrFeatureKeyOverride: t.procedure
    .input(
      type({
        customerIdOrKey: ULIDOrExternalKeySchema,
        entitlementIdOrFeatureKey: ULIDOrExternalKeySchema,
        body: EntitlementV2CreateInputsSchema,
      }),
    )
    .output(EntitlementV2Schema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2CustomersCustomerIdOrKeyEntitlementsEntitlementIdOrFeatureKeyReset: t.procedure
    .input(
      type({
        customerIdOrKey: ULIDOrExternalKeySchema,
        entitlementIdOrFeatureKey: type('string')
          .and(/^[a-z0-9]+(?:_[a-z0-9]+)*$|^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
        'effectiveAt?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'The time at which the reset takes effect, defaults to now. The reset cannot be in the future. The provided value is truncated to the minute due to how historical meter data is stored.',
        ),
        'retainAnchor?': type('boolean').describe(
          'Determines whether the usage period anchor is retained or reset to the effectiveAt time.\n- If true, the usage period anchor is retained.\n- If false, the usage period anchor is reset to the effectiveAt time.',
        ),
        'preserveOverage?': type('boolean').describe(
          "Determines whether the overage is preserved or forgiven, overriding the entitlement's default behavior.\n- If true, the overage is preserved.\n- If false, the overage is forgiven.",
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2CustomersCustomerIdOrKeyEntitlementsEntitlementIdOrFeatureKeyValue: t.procedure
    .input(
      type({
        customerIdOrKey: ULIDOrExternalKeySchema,
        entitlementIdOrFeatureKey: type('string')
          .and(/^[a-z0-9]+(?:_[a-z0-9]+)*$|^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
        'time?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      }),
    )
    .output(EntitlementValueV2Schema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2Entitlements: t.procedure
    .input(
      type({
        'feature?': 'string[]',
        'customerKeys?': 'string[]',
        'customerIds?': 'string[]',
        'entitlementType?': type(EntitlementTypeSchema).array(),
        'excludeInactive?': 'boolean',
        'page?': 'number.integer >= 1',
        'pageSize?': 'number.integer >= 1 & number.integer <= 1000',
        'offset?': 'number.integer >= 0',
        'limit?': 'number.integer >= 1 & number.integer <= 1000',
        'order?': SortOrderSchema,
        'orderBy?': EntitlementOrderBySchema,
      }),
    )
    .output(EntitlementV2PaginatedResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2EntitlementsEntitlementId: t.procedure
    .input(
      type({ entitlementId: type('string').and(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/) }),
    )
    .output(EntitlementV2Schema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2Events: t.procedure
    .input(
      type({
        'cursor?': 'string',
        'limit?': 'number.integer >= 1 & number.integer <= 100',
        'clientId?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters')),
      }),
    )
    .output(IngestedEventCursorPaginatedResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2Grants: t.procedure
    .input(
      type({
        'feature?': 'string[]',
        'customer?': type(ULIDOrExternalKeySchema).array(),
        'includeDeleted?': 'boolean',
        'page?': 'number.integer >= 1',
        'pageSize?': 'number.integer >= 1 & number.integer <= 1000',
        'offset?': 'number.integer >= 0',
        'limit?': 'number.integer >= 1 & number.integer <= 1000',
        'order?': SortOrderSchema,
        'orderBy?': GrantOrderBySchema,
      }),
    )
    .output(GrantV2PaginatedResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
