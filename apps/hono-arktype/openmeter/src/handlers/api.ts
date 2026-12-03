import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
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
      type({
        'includeDeleted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'id?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type('string')
              .and(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
              .describe('ULID (Universally Unique Lexicographically Sortable Identifier).'),
          ).array(),
        ),
        'key?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type('string')
              .and(/^[a-z0-9]+(?:_[a-z0-9]+)*$/)
              .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
              .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
              .describe('A key is a unique string that is used to identify a resource.'),
          ).array(),
        ),
        'keyVersion?': type({
          '[string]': type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type('string').pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              }),
            ).array(),
          ),
        }),
        'status?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(AddonStatusSchema).array(),
        ),
        'currency?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(CurrencyCodeSchema).array(),
        ),
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 1000'),
        'order?': SortOrderSchema,
        'orderBy?': AddonOrderBySchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/v1/addons', sValidator('json', AddonCreateSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v1/addons/:addonId',
    sValidator(
      'param',
      type({
        addonId: type('string')
          .and(/^[a-z0-9]+(?:_[a-z0-9]+)*$|^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
      }),
    ),
    sValidator(
      'query',
      type({
        'includeLatest?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/addons/:addonId',
    sValidator(
      'param',
      type({ addonId: type('string').and(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/) }),
    ),
    sValidator('json', AddonReplaceUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/addons/:addonId',
    sValidator(
      'param',
      type({ addonId: type('string').and(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/addons/:addonId/archive',
    sValidator(
      'param',
      type({ addonId: type('string').and(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/addons/:addonId/publish',
    sValidator(
      'param',
      type({ addonId: type('string').and(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/apps',
    sValidator(
      'query',
      type({
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 1000'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/apps/custom-invoicing/:invoiceId/draft/synchronized',
    sValidator(
      'param',
      type({ invoiceId: type('string').and(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/) }),
    ),
    sValidator('json', CustomInvoicingDraftSynchronizedRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/apps/custom-invoicing/:invoiceId/issuing/synchronized',
    sValidator(
      'param',
      type({ invoiceId: type('string').and(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/) }),
    ),
    sValidator('json', CustomInvoicingFinalizedRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/apps/custom-invoicing/:invoiceId/payment/status',
    sValidator(
      'param',
      type({ invoiceId: type('string').and(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/) }),
    ),
    sValidator('json', CustomInvoicingUpdatePaymentStatusRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/apps/:id',
    sValidator(
      'param',
      type({ id: type('string').and(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/apps/:id',
    sValidator(
      'param',
      type({ id: type('string').and(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/) }),
    ),
    sValidator('json', AppReplaceUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/apps/:id',
    sValidator(
      'param',
      type({ id: type('string').and(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/apps/:id/stripe/api-key',
    sValidator(
      'param',
      type({ id: type('string').and(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/) }),
    ),
    sValidator('json', StripeAPIKeyInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/apps/:id/stripe/webhook',
    sValidator(
      'param',
      type({ id: type('string').and(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/) }),
    ),
    sValidator('json', StripeWebhookEventSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/billing/customers',
    sValidator(
      'query',
      type({
        'billingProfile?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type('string')
              .and(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
              .describe('ULID (Universally Unique Lexicographically Sortable Identifier).'),
          ).array(),
        ),
        'customersWithoutPinnedProfile?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'includeAllCustomers?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'customerId?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type('string')
              .and(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
              .describe('ULID (Universally Unique Lexicographically Sortable Identifier).'),
          ).array(),
        ),
        'customerName?': 'string',
        'customerKey?': 'string',
        'customerPrimaryEmail?': 'string',
        'expand?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(BillingProfileCustomerOverrideExpandSchema).array(),
        ),
        'order?': SortOrderSchema,
        'orderBy?': BillingProfileCustomerOverrideOrderBySchema,
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 1000'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/billing/customers/:customerId',
    sValidator(
      'param',
      type({ customerId: type('string').and(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/) }),
    ),
    sValidator(
      'query',
      type({
        'expand?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(BillingProfileCustomerOverrideExpandSchema).array(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/billing/customers/:customerId',
    sValidator(
      'param',
      type({ customerId: type('string').and(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/) }),
    ),
    sValidator('json', BillingProfileCustomerOverrideCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/billing/customers/:customerId',
    sValidator(
      'param',
      type({ customerId: type('string').and(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/billing/customers/:customerId/invoices/pending-lines',
    sValidator(
      'param',
      type({ customerId: type('string').and(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/) }),
    ),
    sValidator('json', InvoicePendingLineCreateInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/billing/customers/:customerId/invoices/simulate',
    sValidator(
      'param',
      type({ customerId: type('string').and(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/) }),
    ),
    sValidator('json', InvoiceSimulationInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/billing/invoices',
    sValidator(
      'query',
      type({
        'statuses?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(InvoiceStatusSchema).array(),
        ),
        'extendedStatuses?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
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
        'expand?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(InvoiceExpandSchema).array(),
        ),
        'customers?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type('string')
              .and(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
              .describe('ULID (Universally Unique Lexicographically Sortable Identifier).'),
          ).array(),
        ),
        'includeDeleted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 1000'),
        'order?': SortOrderSchema,
        'orderBy?': InvoiceOrderBySchema,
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
      type({ invoiceId: type('string').and(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/) }),
    ),
    sValidator(
      'query',
      type({
        'expand?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(InvoiceExpandSchema).array(),
        ),
        'includeDeletedLines?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/billing/invoices/:invoiceId',
    sValidator(
      'param',
      type({ invoiceId: type('string').and(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/) }),
    ),
    sValidator('json', InvoiceReplaceUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/billing/invoices/:invoiceId',
    sValidator(
      'param',
      type({ invoiceId: type('string').and(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/billing/invoices/:invoiceId/advance',
    sValidator(
      'param',
      type({ invoiceId: type('string').and(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/billing/invoices/:invoiceId/approve',
    sValidator(
      'param',
      type({ invoiceId: type('string').and(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/billing/invoices/:invoiceId/retry',
    sValidator(
      'param',
      type({ invoiceId: type('string').and(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/billing/invoices/:invoiceId/snapshot-quantities',
    sValidator(
      'param',
      type({ invoiceId: type('string').and(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/billing/invoices/:invoiceId/taxes/recalculate',
    sValidator(
      'param',
      type({ invoiceId: type('string').and(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/billing/invoices/:invoiceId/void',
    sValidator(
      'param',
      type({ invoiceId: type('string').and(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/) }),
    ),
    sValidator('json', VoidInvoiceActionInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/billing/profiles',
    sValidator(
      'query',
      type({
        'includeArchived?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'expand?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(BillingProfileExpandSchema).array(),
        ),
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 1000'),
        'order?': SortOrderSchema,
        'orderBy?': BillingProfileOrderBySchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/v1/billing/profiles', sValidator('json', BillingProfileCreateSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v1/billing/profiles/:id',
    sValidator(
      'param',
      type({ id: type('string').and(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/) }),
    ),
    sValidator(
      'query',
      type({
        'expand?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(BillingProfileExpandSchema).array(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/billing/profiles/:id',
    sValidator(
      'param',
      type({ id: type('string').and(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/) }),
    ),
    sValidator('json', BillingProfileReplaceUpdateWithWorkflowSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/billing/profiles/:id',
    sValidator(
      'param',
      type({ id: type('string').and(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/customers',
    sValidator(
      'query',
      type({
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 1000'),
        'order?': SortOrderSchema,
        'orderBy?': CustomerOrderBySchema,
        'includeDeleted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'key?': 'string',
        'name?': 'string',
        'primaryEmail?': 'string',
        'subject?': 'string',
        'planKey?': 'string',
        'expand?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(CustomerExpandSchema).array(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/v1/customers', sValidator('json', CustomerCreateSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v1/customers/:customerIdOrKey',
    sValidator('param', type({ customerIdOrKey: ULIDOrExternalKeySchema })),
    sValidator(
      'query',
      type({
        'expand?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(CustomerExpandSchema).array(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/customers/:customerIdOrKey',
    sValidator('param', type({ customerIdOrKey: ULIDOrExternalKeySchema })),
    sValidator('json', CustomerReplaceUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/customers/:customerIdOrKey',
    sValidator('param', type({ customerIdOrKey: ULIDOrExternalKeySchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/customers/:customerIdOrKey/access',
    sValidator('param', type({ customerIdOrKey: ULIDOrExternalKeySchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/customers/:customerIdOrKey/apps',
    sValidator('param', type({ customerIdOrKey: ULIDOrExternalKeySchema })),
    sValidator(
      'query',
      type({
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 1000'),
        'type?': AppTypeSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/customers/:customerIdOrKey/apps',
    sValidator('param', type({ customerIdOrKey: ULIDOrExternalKeySchema })),
    sValidator('json', type(CustomerAppDataCreateOrUpdateItemSchema).array()),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/customers/:customerIdOrKey/apps/:appId',
    sValidator(
      'param',
      type({
        customerIdOrKey: ULIDOrExternalKeySchema,
        appId: type('string').and(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/customers/:customerIdOrKey/entitlements/:featureKey/value',
    sValidator(
      'param',
      type({
        customerIdOrKey: ULIDOrExternalKeySchema,
        featureKey: type('string')
          .and(/^[a-z0-9]+(?:_[a-z0-9]+)*$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
      }),
    ),
    sValidator(
      'query',
      type({
        'time?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/customers/:customerIdOrKey/stripe',
    sValidator('param', type({ customerIdOrKey: ULIDOrExternalKeySchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/customers/:customerIdOrKey/stripe',
    sValidator('param', type({ customerIdOrKey: ULIDOrExternalKeySchema })),
    sValidator('json', StripeCustomerAppDataBaseSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/customers/:customerIdOrKey/stripe/portal',
    sValidator('param', type({ customerIdOrKey: ULIDOrExternalKeySchema })),
    sValidator('json', CreateStripeCustomerPortalSessionParamsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/customers/:customerIdOrKey/subscriptions',
    sValidator('param', type({ customerIdOrKey: ULIDOrExternalKeySchema })),
    sValidator(
      'query',
      type({
        'status?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(SubscriptionStatusSchema).array(),
        ),
        'order?': SortOrderSchema,
        'orderBy?': CustomerSubscriptionOrderBySchema,
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 1000'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v1/debug/metrics', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v1/entitlements',
    sValidator(
      'query',
      type({
        'feature?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'subject?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'entitlementType?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(EntitlementTypeSchema).array(),
        ),
        'excludeInactive?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 1000'),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 1000'),
        'order?': SortOrderSchema,
        'orderBy?': EntitlementOrderBySchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/entitlements/:entitlementId',
    sValidator(
      'param',
      type({ entitlementId: type('string').and(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/events',
    sValidator(
      'query',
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
        'customerId?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type('string')
              .and(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
              .describe('ULID (Universally Unique Lexicographically Sortable Identifier).'),
          ).array(),
        ),
        'from?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'to?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/v1/events', sValidator('json', IngestEventsBodySchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v1/features',
    sValidator(
      'query',
      type({
        'meterSlug?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'includeArchived?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 1000'),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 1000'),
        'order?': SortOrderSchema,
        'orderBy?': FeatureOrderBySchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/v1/features', sValidator('json', FeatureCreateInputsSchema), (c) => { throw new Error('Not implemented') })
  .get('/api/v1/features/:featureId', sValidator('param', type({ featureId: 'string' })), (c) => { throw new Error('Not implemented') })
  .delete(
    '/api/v1/features/:featureId',
    sValidator('param', type({ featureId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/grants',
    sValidator(
      'query',
      type({
        'feature?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'subject?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'includeDeleted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 1000'),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 1000'),
        'order?': SortOrderSchema,
        'orderBy?': GrantOrderBySchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/grants/:grantId',
    sValidator('param', type({ grantId: 'string' })),
    sValidator(
      'query',
      type({
        'at?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v1/info/currencies', (c) => { throw new Error('Not implemented') })
  .get('/api/v1/info/progress/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v1/marketplace/listings',
    sValidator(
      'query',
      type({
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 1000'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/marketplace/listings/:type',
    sValidator('param', type({ type: AppTypeSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/marketplace/listings/:type/install',
    sValidator('param', type({ type: AppTypeSchema })),
    sValidator('json', MarketplaceInstallRequestPayloadSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/marketplace/listings/:type/install/apikey',
    sValidator('param', type({ type: AppTypeSchema })),
    sValidator(
      'json',
      type({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/marketplace/listings/:type/install/oauth2',
    sValidator('param', type({ type: AppTypeSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/marketplace/listings/:type/install/oauth2/authorize',
    sValidator('param', type({ type: AppTypeSchema })),
    sValidator(
      'query',
      type({
        'state?': 'string',
        'code?': 'string',
        'error?': OAuth2AuthorizationCodeGrantErrorTypeSchema,
        'error_description?': 'string',
        'error_uri?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/meters',
    sValidator(
      'query',
      type({
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 1000'),
        'order?': SortOrderSchema,
        'orderBy?': MeterOrderBySchema,
        'includeDeleted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/v1/meters', sValidator('json', MeterCreateSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v1/meters/:meterIdOrSlug',
    sValidator(
      'param',
      type({
        meterIdOrSlug: type('string')
          .and(/^[a-z0-9]+(?:_[a-z0-9]+)*$|^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/meters/:meterIdOrSlug',
    sValidator(
      'param',
      type({
        meterIdOrSlug: type('string')
          .and(/^[a-z0-9]+(?:_[a-z0-9]+)*$|^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
      }),
    ),
    sValidator('json', MeterUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/meters/:meterIdOrSlug',
    sValidator(
      'param',
      type({
        meterIdOrSlug: type('string')
          .and(/^[a-z0-9]+(?:_[a-z0-9]+)*$|^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/meters/:meterIdOrSlug/group-by/:groupByKey/values',
    sValidator(
      'param',
      type({
        meterIdOrSlug: type('string')
          .and(/^[a-z0-9]+(?:_[a-z0-9]+)*$|^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
        groupByKey: 'string',
      }),
    ),
    sValidator(
      'query',
      type({
        'from?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'to?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/meters/:meterIdOrSlug/query',
    sValidator(
      'param',
      type({
        meterIdOrSlug: type('string')
          .and(/^[a-z0-9]+(?:_[a-z0-9]+)*$|^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
      }),
    ),
    sValidator(
      'query',
      type({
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
        'subject?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'filterCustomerId?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type('string[]').and(type('unknown[] <= 100')),
        ),
        'filterGroupBy?': type({ '[string]': 'string' }),
        'groupBy?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/meters/:meterIdOrSlug/query',
    sValidator(
      'param',
      type({
        meterIdOrSlug: type('string')
          .and(/^[a-z0-9]+(?:_[a-z0-9]+)*$|^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
      }),
    ),
    sValidator('json', MeterQueryRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/meters/:meterIdOrSlug/subjects',
    sValidator(
      'param',
      type({
        meterIdOrSlug: type('string')
          .and(/^[a-z0-9]+(?:_[a-z0-9]+)*$|^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
      }),
    ),
    sValidator(
      'query',
      type({
        'from?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'to?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/notification/channels',
    sValidator(
      'query',
      type({
        'includeDeleted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'includeDisabled?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 1000'),
        'order?': SortOrderSchema,
        'orderBy?': NotificationChannelOrderBySchema,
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
      type({ channelId: type('string').and(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/notification/channels/:channelId',
    sValidator(
      'param',
      type({ channelId: type('string').and(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/) }),
    ),
    sValidator('json', NotificationChannelCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/notification/channels/:channelId',
    sValidator(
      'param',
      type({ channelId: type('string').and(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/notification/events',
    sValidator(
      'query',
      type({
        'from?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'to?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'feature?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'subject?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'rule?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type('string')
              .and(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
              .describe('ULID (Universally Unique Lexicographically Sortable Identifier).'),
          ).array(),
        ),
        'channel?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type('string')
              .and(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
              .describe('ULID (Universally Unique Lexicographically Sortable Identifier).'),
          ).array(),
        ),
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 1000'),
        'order?': SortOrderSchema,
        'orderBy?': NotificationEventOrderBySchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/notification/events/:eventId',
    sValidator('param', type({ eventId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/notification/events/:eventId/resend',
    sValidator(
      'param',
      type({ eventId: type('string').and(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/) }),
    ),
    sValidator('json', NotificationEventResendRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/notification/rules',
    sValidator(
      'query',
      type({
        'includeDeleted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'includeDisabled?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'feature?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type('string')
              .and(/^[a-z0-9]+(?:_[a-z0-9]+)*$|^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
              .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
              .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
              .describe(
                'ULID (Universally Unique Lexicographically Sortable Identifier).\nA key is a unique string that is used to identify a resource.\n\nTODO: this is a temporary solution to support both ULID and Key in the same spec for codegen.',
              ),
          ).array(),
        ),
        'channel?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 1000'),
        'order?': SortOrderSchema,
        'orderBy?': NotificationRuleOrderBySchema,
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
      type({ ruleId: type('string').and(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/notification/rules/:ruleId',
    sValidator(
      'param',
      type({ ruleId: type('string').and(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/) }),
    ),
    sValidator('json', NotificationRuleCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/notification/rules/:ruleId',
    sValidator(
      'param',
      type({ ruleId: type('string').and(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/notification/rules/:ruleId/test',
    sValidator(
      'param',
      type({ ruleId: type('string').and(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/plans',
    sValidator(
      'query',
      type({
        'includeDeleted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'id?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type('string')
              .and(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
              .describe('ULID (Universally Unique Lexicographically Sortable Identifier).'),
          ).array(),
        ),
        'key?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type('string')
              .and(/^[a-z0-9]+(?:_[a-z0-9]+)*$/)
              .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
              .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
              .describe('A key is a unique string that is used to identify a resource.'),
          ).array(),
        ),
        'keyVersion?': type({
          '[string]': type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type('string').pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              }),
            ).array(),
          ),
        }),
        'status?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(PlanStatusSchema).array(),
        ),
        'currency?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(CurrencyCodeSchema).array(),
        ),
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 1000'),
        'order?': SortOrderSchema,
        'orderBy?': PlanOrderBySchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/v1/plans', sValidator('json', PlanCreateSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/api/v1/plans/:planIdOrKey/next',
    sValidator(
      'param',
      type({
        planIdOrKey: type('string')
          .and(/^[a-z0-9]+(?:_[a-z0-9]+)*$|^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/plans/:planId',
    sValidator(
      'param',
      type({
        planId: type('string')
          .and(/^[a-z0-9]+(?:_[a-z0-9]+)*$|^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
      }),
    ),
    sValidator(
      'query',
      type({
        'includeLatest?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/plans/:planId',
    sValidator(
      'param',
      type({ planId: type('string').and(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/) }),
    ),
    sValidator('json', PlanReplaceUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/plans/:planId',
    sValidator(
      'param',
      type({ planId: type('string').and(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/plans/:planId/addons',
    sValidator(
      'param',
      type({
        planId: type('string')
          .and(/^[a-z0-9]+(?:_[a-z0-9]+)*$|^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
      }),
    ),
    sValidator(
      'query',
      type({
        'includeDeleted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'id?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type('string')
              .and(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
              .describe('ULID (Universally Unique Lexicographically Sortable Identifier).'),
          ).array(),
        ),
        'key?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type('string')
              .and(/^[a-z0-9]+(?:_[a-z0-9]+)*$/)
              .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
              .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
              .describe('A key is a unique string that is used to identify a resource.'),
          ).array(),
        ),
        'keyVersion?': type({
          '[string]': type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type('string').pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              }),
            ).array(),
          ),
        }),
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 1000'),
        'order?': SortOrderSchema,
        'orderBy?': PlanAddonOrderBySchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/plans/:planId/addons',
    sValidator(
      'param',
      type({ planId: type('string').and(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/) }),
    ),
    sValidator('json', PlanAddonCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/plans/:planId/addons/:planAddonId',
    sValidator(
      'param',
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/plans/:planId/addons/:planAddonId',
    sValidator(
      'param',
      type({
        planId: type('string').and(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
        planAddonId: type('string').and(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
      }),
    ),
    sValidator('json', PlanAddonReplaceUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/plans/:planId/addons/:planAddonId',
    sValidator(
      'param',
      type({
        planId: type('string').and(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
        planAddonId: type('string').and(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/plans/:planId/archive',
    sValidator(
      'param',
      type({ planId: type('string').and(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/plans/:planId/publish',
    sValidator(
      'param',
      type({ planId: type('string').and(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/portal/meters/:meterSlug/query',
    sValidator(
      'param',
      type({
        meterSlug: type('string')
          .and(/^[a-z0-9]+(?:_[a-z0-9]+)*$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
      }),
    ),
    sValidator(
      'query',
      type({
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
        'filterCustomerId?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type('string[]').and(type('unknown[] <= 100')),
        ),
        'filterGroupBy?': type({ '[string]': 'string' }),
        'groupBy?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/portal/tokens',
    sValidator(
      'query',
      type({
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/v1/portal/tokens', sValidator('json', PortalTokenSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/api/v1/portal/tokens/invalidate',
    sValidator(
      'json',
      type({
        'id?': type('string').describe('Invalidate a portal token by ID.'),
        'subject?': type('string').describe('Invalidate all portal tokens for a subject.'),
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
  .post('/api/v1/subjects', sValidator('json', type(SubjectUpsertSchema).array()), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v1/subjects/:subjectIdOrKey',
    sValidator('param', type({ subjectIdOrKey: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/subjects/:subjectIdOrKey',
    sValidator('param', type({ subjectIdOrKey: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/subjects/:subjectIdOrKey/entitlements',
    sValidator('param', type({ subjectIdOrKey: 'string' })),
    sValidator(
      'query',
      type({
        'includeDeleted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/subjects/:subjectIdOrKey/entitlements',
    sValidator('param', type({ subjectIdOrKey: 'string' })),
    sValidator('json', EntitlementCreateInputsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/subjects/:subjectIdOrKey/entitlements/:entitlementIdOrFeatureKey/grants',
    sValidator('param', type({ subjectIdOrKey: 'string', entitlementIdOrFeatureKey: 'string' })),
    sValidator(
      'query',
      type({
        'includeDeleted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'orderBy?': GrantOrderBySchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/subjects/:subjectIdOrKey/entitlements/:entitlementIdOrFeatureKey/grants',
    sValidator('param', type({ subjectIdOrKey: 'string', entitlementIdOrFeatureKey: 'string' })),
    sValidator('json', EntitlementGrantCreateInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/subjects/:subjectIdOrKey/entitlements/:entitlementIdOrFeatureKey/override',
    sValidator('param', type({ subjectIdOrKey: 'string', entitlementIdOrFeatureKey: 'string' })),
    sValidator('json', EntitlementCreateInputsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/subjects/:subjectIdOrKey/entitlements/:entitlementIdOrFeatureKey/value',
    sValidator('param', type({ subjectIdOrKey: 'string', entitlementIdOrFeatureKey: 'string' })),
    sValidator(
      'query',
      type({
        'time?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/subjects/:subjectIdOrKey/entitlements/:entitlementId',
    sValidator('param', type({ subjectIdOrKey: 'string', entitlementId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/subjects/:subjectIdOrKey/entitlements/:entitlementId',
    sValidator('param', type({ subjectIdOrKey: 'string', entitlementId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/subjects/:subjectIdOrKey/entitlements/:entitlementId/history',
    sValidator('param', type({ subjectIdOrKey: 'string', entitlementId: 'string' })),
    sValidator(
      'query',
      type({
        'from?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'to?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        windowSize: WindowSizeSchema,
        'windowTimeZone?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/subjects/:subjectIdOrKey/entitlements/:entitlementId/reset',
    sValidator('param', type({ subjectIdOrKey: 'string', entitlementId: 'string' })),
    sValidator('json', ResetEntitlementUsageInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/v1/subscriptions', sValidator('json', SubscriptionCreateSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v1/subscriptions/:subscriptionId',
    sValidator(
      'param',
      type({ subscriptionId: type('string').and(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/) }),
    ),
    sValidator(
      'query',
      type({
        'at?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/subscriptions/:subscriptionId',
    sValidator(
      'param',
      type({ subscriptionId: type('string').and(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v1/subscriptions/:subscriptionId',
    sValidator(
      'param',
      type({ subscriptionId: type('string').and(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/) }),
    ),
    sValidator('json', SubscriptionEditSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/subscriptions/:subscriptionId/addons',
    sValidator(
      'param',
      type({ subscriptionId: type('string').and(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/addons',
    sValidator(
      'param',
      type({ subscriptionId: type('string').and(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/) }),
    ),
    sValidator('json', SubscriptionAddonCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/subscriptions/:subscriptionId/addons/:subscriptionAddonId',
    sValidator(
      'param',
      type({
        subscriptionId: type('string').and(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
        subscriptionAddonId: type('string').and(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v1/subscriptions/:subscriptionId/addons/:subscriptionAddonId',
    sValidator(
      'param',
      type({
        subscriptionId: type('string').and(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
        subscriptionAddonId: type('string').and(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
      }),
    ),
    sValidator('json', SubscriptionAddonUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/cancel',
    sValidator(
      'param',
      type({ subscriptionId: type('string').and(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/) }),
    ),
    sValidator(
      'json',
      type({
        'timing?': SubscriptionTimingSchema.describe(
          'If not provided the subscription is canceled immediately.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/change',
    sValidator(
      'param',
      type({ subscriptionId: type('string').and(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/) }),
    ),
    sValidator('json', SubscriptionChangeSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/migrate',
    sValidator(
      'param',
      type({ subscriptionId: type('string').and(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/) }),
    ),
    sValidator(
      'json',
      type({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/restore',
    sValidator(
      'param',
      type({ subscriptionId: type('string').and(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/unschedule-cancelation',
    sValidator(
      'param',
      type({ subscriptionId: type('string').and(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/customers/:customerIdOrKey/entitlements',
    sValidator('param', type({ customerIdOrKey: ULIDOrExternalKeySchema })),
    sValidator(
      'query',
      type({
        'includeDeleted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 1000'),
        'order?': SortOrderSchema,
        'orderBy?': EntitlementOrderBySchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/customers/:customerIdOrKey/entitlements',
    sValidator('param', type({ customerIdOrKey: ULIDOrExternalKeySchema })),
    sValidator('json', EntitlementV2CreateInputsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/customers/:customerIdOrKey/entitlements/:entitlementIdOrFeatureKey',
    sValidator(
      'param',
      type({
        customerIdOrKey: ULIDOrExternalKeySchema,
        entitlementIdOrFeatureKey: type('string')
          .and(/^[a-z0-9]+(?:_[a-z0-9]+)*$|^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/customers/:customerIdOrKey/entitlements/:entitlementIdOrFeatureKey',
    sValidator(
      'param',
      type({
        customerIdOrKey: ULIDOrExternalKeySchema,
        entitlementIdOrFeatureKey: type('string')
          .and(/^[a-z0-9]+(?:_[a-z0-9]+)*$|^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/customers/:customerIdOrKey/entitlements/:entitlementIdOrFeatureKey/grants',
    sValidator(
      'param',
      type({
        customerIdOrKey: ULIDOrExternalKeySchema,
        entitlementIdOrFeatureKey: type('string')
          .and(/^[a-z0-9]+(?:_[a-z0-9]+)*$|^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
      }),
    ),
    sValidator(
      'query',
      type({
        'includeDeleted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 1000'),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 1000'),
        'order?': SortOrderSchema,
        'orderBy?': GrantOrderBySchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/customers/:customerIdOrKey/entitlements/:entitlementIdOrFeatureKey/grants',
    sValidator(
      'param',
      type({
        customerIdOrKey: ULIDOrExternalKeySchema,
        entitlementIdOrFeatureKey: type('string')
          .and(/^[a-z0-9]+(?:_[a-z0-9]+)*$|^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
      }),
    ),
    sValidator('json', EntitlementGrantCreateInputV2Schema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/customers/:customerIdOrKey/entitlements/:entitlementIdOrFeatureKey/history',
    sValidator(
      'param',
      type({
        customerIdOrKey: ULIDOrExternalKeySchema,
        entitlementIdOrFeatureKey: type('string')
          .and(/^[a-z0-9]+(?:_[a-z0-9]+)*$|^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
      }),
    ),
    sValidator(
      'query',
      type({
        'from?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'to?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        windowSize: WindowSizeSchema,
        'windowTimeZone?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/customers/:customerIdOrKey/entitlements/:entitlementIdOrFeatureKey/override',
    sValidator(
      'param',
      type({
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
      type({
        customerIdOrKey: ULIDOrExternalKeySchema,
        entitlementIdOrFeatureKey: type('string')
          .and(/^[a-z0-9]+(?:_[a-z0-9]+)*$|^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
      }),
    ),
    sValidator('json', ResetEntitlementUsageInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/customers/:customerIdOrKey/entitlements/:entitlementIdOrFeatureKey/value',
    sValidator(
      'param',
      type({
        customerIdOrKey: ULIDOrExternalKeySchema,
        entitlementIdOrFeatureKey: type('string')
          .and(/^[a-z0-9]+(?:_[a-z0-9]+)*$|^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
      }),
    ),
    sValidator(
      'query',
      type({
        'time?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/entitlements',
    sValidator(
      'query',
      type({
        'feature?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'customerKeys?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'customerIds?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'entitlementType?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(EntitlementTypeSchema).array(),
        ),
        'excludeInactive?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 1000'),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 1000'),
        'order?': SortOrderSchema,
        'orderBy?': EntitlementOrderBySchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/entitlements/:entitlementId',
    sValidator(
      'param',
      type({ entitlementId: type('string').and(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/events',
    sValidator(
      'query',
      type({
        'cursor?': 'string',
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
        'clientId?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/grants',
    sValidator(
      'query',
      type({
        'feature?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'customer?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(ULIDOrExternalKeySchema).array(),
        ),
        'includeDeleted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 1000'),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 1000'),
        'order?': SortOrderSchema,
        'orderBy?': GrantOrderBySchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
