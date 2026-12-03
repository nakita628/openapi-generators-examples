import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  CreditNoteSchema,
  CustomerSchema,
  DownloadSchema,
  InvoiceSchema,
  QuoteEntitlementSchema,
  QuoteLineGroupSchema,
  QuoteSchema,
  QuotedChargeSchema,
  QuotedRampSchema,
  QuotedSubscriptionSchema,
  SubscriptionSchema,
  UnbilledChargeSchema,
} from '../components'

const t = initTRPC.create()

export const quotesRouter = t.router({
  getQuotesQuoteId: t.procedure
    .input(type({ 'quote-id': 'string' }))
    .output(
      type({
        quote: QuoteSchema.describe('Resource object representing quote\n'),
        'quoted_subscription?': QuotedSubscriptionSchema.describe(
          'Resource object representing quoted_subscription\n',
        ),
        'quoted_charge?': QuotedChargeSchema.describe(
          'Resource object representing quoted_charge\n',
        ),
        'quoted_ramp?': QuotedRampSchema.describe('Resource object representing quoted_ramp\n'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postQuotesQuoteIdUpdateStatus: t.procedure
    .input(type({ 'quote-id': 'string' }))
    .output(
      type({
        quote: QuoteSchema.describe('Resource object representing quote\n'),
        'quoted_subscription?': QuotedSubscriptionSchema.describe(
          'Resource object representing quoted_subscription\n',
        ),
        'quoted_charge?': QuotedChargeSchema.describe(
          'Resource object representing quoted_charge\n',
        ),
        'quoted_ramp?': QuotedRampSchema.describe('Resource object representing quoted_ramp\n'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postQuotesQuoteIdExtendExpiryDate: t.procedure
    .input(type({ 'quote-id': 'string' }))
    .output(
      type({
        quote: QuoteSchema.describe('Resource object representing quote\n'),
        'quoted_subscription?': QuotedSubscriptionSchema.describe(
          'Resource object representing quoted_subscription\n',
        ),
        'quoted_charge?': QuotedChargeSchema.describe(
          'Resource object representing quoted_charge\n',
        ),
        'quoted_ramp?': QuotedRampSchema.describe('Resource object representing quoted_ramp\n'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postQuotesQuoteIdEditUpdateSubscriptionQuoteForItems: t.procedure
    .input(type({ 'quote-id': 'string' }))
    .output(
      type({
        quote: QuoteSchema.describe('Resource object representing quote\n'),
        'quoted_subscription?': QuotedSubscriptionSchema.describe(
          'Resource object representing quoted_subscription\n',
        ),
        'quoted_ramp?': QuotedRampSchema.describe('Resource object representing quoted_ramp\n'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getQuotes: t.procedure
    .input(
      type({
        'limit?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
        'offset?': type('string').narrow(
          (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
        ),
        'include_deleted?': 'boolean',
        'id?': type({
          'is?': type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
          'is_not?': type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
          'starts_with?': type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
          'in?': type('string').and(/^\[(.*)(,.*)*\]$/),
          'not_in?': type('string').and(/^\[(.*)(,.*)*\]$/),
        }),
        'customer_id?': type({
          'is?': type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
          'is_not?': type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
          'starts_with?': type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
          'in?': type('string').and(/^\[(.*)(,.*)*\]$/),
          'not_in?': type('string').and(/^\[(.*)(,.*)*\]$/),
        }),
        'subscription_id?': type({
          'is?': type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
          'is_not?': type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
          'starts_with?': type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
          'is_present?': "'true' | 'false'",
          'in?': type('string').and(/^\[(.*)(,.*)*\]$/),
          'not_in?': type('string').and(/^\[(.*)(,.*)*\]$/),
        }),
        'status?': type({
          'is?': type(
            "'open' | 'accepted' | 'declined' | 'invoiced' | 'closed' | 'pending_approval' | 'approval_rejected' | 'proposed' | 'voided' | 'expired'",
          ).describe(
            '* `open` - Open\n* `accepted` - Accepted.\n* `declined` - Declined.\n* `invoiced` - Invoiced\n* `closed` - Closed\n* `pending_approval` - Pending Approval\n* `approval_rejected` - Approval Rejected\n* `proposed` - Proposed.\n* `voided` - Voided.\n* `expired` - Expired',
          ),
          'is_not?': type(
            "'open' | 'accepted' | 'declined' | 'invoiced' | 'closed' | 'pending_approval' | 'approval_rejected' | 'proposed' | 'voided' | 'expired'",
          ).describe(
            '* `open` - Open\n* `accepted` - Accepted.\n* `declined` - Declined.\n* `invoiced` - Invoiced\n* `closed` - Closed\n* `pending_approval` - Pending Approval\n* `approval_rejected` - Approval Rejected\n* `proposed` - Proposed.\n* `voided` - Voided.\n* `expired` - Expired',
          ),
          'in?': type(
            "'open' | 'accepted' | 'declined' | 'invoiced' | 'closed' | 'pending_approval' | 'approval_rejected' | 'proposed' | 'voided' | 'expired'",
          ).describe(
            '* `open` - Open\n* `accepted` - Accepted.\n* `declined` - Declined.\n* `invoiced` - Invoiced\n* `closed` - Closed\n* `pending_approval` - Pending Approval\n* `approval_rejected` - Approval Rejected\n* `proposed` - Proposed.\n* `voided` - Voided.\n* `expired` - Expired',
          ),
          'not_in?': type(
            "'open' | 'accepted' | 'declined' | 'invoiced' | 'closed' | 'pending_approval' | 'approval_rejected' | 'proposed' | 'voided' | 'expired'",
          ).describe(
            '* `open` - Open\n* `accepted` - Accepted.\n* `declined` - Declined.\n* `invoiced` - Invoiced\n* `closed` - Closed\n* `pending_approval` - Pending Approval\n* `approval_rejected` - Approval Rejected\n* `proposed` - Proposed.\n* `voided` - Voided.\n* `expired` - Expired',
          ),
        }),
        'date?': type({
          'after?': type('string').and(/^\d{10}$/),
          'before?': type('string').and(/^\d{10}$/),
          'on?': type('string').and(/^\d{10}$/),
          'between?': type('string').and(/^\[\d{10},\d{10}\]$/),
        }),
        'updated_at?': type({
          'after?': type('string').and(/^\d{10}$/),
          'before?': type('string').and(/^\d{10}$/),
          'on?': type('string').and(/^\d{10}$/),
          'between?': type('string').and(/^\[\d{10},\d{10}\]$/),
        }),
        'sort_by?': type({ 'asc?': "'date'", 'desc?': "'date'", '+': 'delete' }),
      }),
    )
    .output(
      type({
        list: type(
          type({
            quote: QuoteSchema.describe('Resource object representing quote'),
            'quoted_subscription?': QuotedSubscriptionSchema.describe(
              'Resource object representing quoted_subscription',
            ),
            'quoted_ramp?': QuotedRampSchema.describe('Resource object representing quoted_ramp'),
          }),
        ).array(),
        'next_offset?': type('string')
          .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
          .describe(
            'This attribute is returned only if more resources are present. To fetch the next set of resources use this value for the input parameter `offset`.\n',
          ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postQuotesQuoteIdConvert: t.procedure
    .input(type({ 'quote-id': 'string' }))
    .output(
      type({
        quote: QuoteSchema.describe('Resource object representing quote\n'),
        'quoted_subscription?': QuotedSubscriptionSchema.describe(
          'Resource object representing quoted_subscription\n',
        ),
        'quoted_charge?': QuotedChargeSchema.describe(
          'Resource object representing quoted_charge\n',
        ),
        'quoted_ramp?': QuotedRampSchema.describe('Resource object representing quoted_ramp\n'),
        customer: CustomerSchema.describe('Resource object representing customer\n'),
        'subscription?': SubscriptionSchema.describe('Resource object representing subscription\n'),
        'invoice?': InvoiceSchema.describe('Resource object representing invoice\n'),
        'credit_note?': CreditNoteSchema.describe('Resource object representing credit_note\n'),
        'unbilled_charges?': type(
          UnbilledChargeSchema.describe('Resource object representing unbilled_charge'),
        )
          .array()
          .describe('Resource object representing unbilled_charge\n'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postQuotesQuoteIdDelete: t.procedure
    .input(type({ 'quote-id': 'string' }))
    .output(
      type({
        quote: QuoteSchema.describe('Resource object representing quote\n'),
        'quoted_subscription?': QuotedSubscriptionSchema.describe(
          'Resource object representing quoted_subscription\n',
        ),
        'quoted_charge?': QuotedChargeSchema.describe(
          'Resource object representing quoted_charge\n',
        ),
        'quoted_ramp?': QuotedRampSchema.describe('Resource object representing quoted_ramp\n'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postQuotesQuoteIdEditCreateSubscriptionQuoteForItems: t.procedure
    .input(type({ 'quote-id': 'string' }))
    .output(
      type({
        quote: QuoteSchema.describe('Resource object representing quote\n'),
        'quoted_subscription?': QuotedSubscriptionSchema.describe(
          'Resource object representing quoted_subscription\n',
        ),
        'quoted_ramp?': QuotedRampSchema.describe('Resource object representing quoted_ramp\n'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postQuotesUpdateSubscriptionQuoteForItems: t.procedure
    .output(
      type({
        quote: QuoteSchema.describe('Resource object representing quote\n'),
        'quoted_subscription?': QuotedSubscriptionSchema.describe(
          'Resource object representing quoted_subscription\n',
        ),
        'quoted_ramp?': QuotedRampSchema.describe('Resource object representing quoted_ramp\n'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getQuotesQuoteIdQuoteLineGroups: t.procedure
    .input(
      type({
        'quote-id': 'string',
        'limit?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
        'offset?': type('string').narrow(
          (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
        ),
      }),
    )
    .output(
      type({
        list: type(
          type({
            quote_line_group: QuoteLineGroupSchema.describe(
              'Resource object representing quote_line_group',
            ),
          }),
        ).array(),
        'next_offset?': type('string')
          .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
          .describe(
            'This attribute is returned only if more resources are present. To fetch the next set of resources use this value for the input parameter `offset`.\n',
          ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postQuotesQuoteIdEditForChargeItemsAndCharges: t.procedure
    .input(type({ 'quote-id': 'string' }))
    .output(
      type({
        quote: QuoteSchema.describe('Resource object representing quote\n'),
        'quoted_charge?': QuotedChargeSchema.describe(
          'Resource object representing quoted_charge\n',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postQuotesQuoteIdPdf: t.procedure
    .input(type({ 'quote-id': 'string' }))
    .output(type({ download: DownloadSchema.describe('Resource object representing download\n') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postQuotesCreateForChargeItemsAndCharges: t.procedure
    .output(
      type({
        quote: QuoteSchema.describe('Resource object representing quote\n'),
        'quoted_charge?': QuotedChargeSchema.describe(
          'Resource object representing quoted_charge\n',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getQuotesQuoteIdQuoteEntitlements: t.procedure
    .input(
      type({
        'quote-id': 'string',
        'limit?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
        'offset?': type('string').narrow(
          (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
        ),
        'entity_id?': type({
          'is?': type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
        }),
        'start_date?': type({ 'on?': type('string').and(/^\d{10}$/) }),
        'end_date?': type({ 'on?': type('string').and(/^\d{10}$/) }),
      }),
    )
    .output(
      type({
        list: type(
          type({
            quote_entitlement: QuoteEntitlementSchema.describe(
              'Resource object representing quote_entitlement',
            ),
          }),
        ).array(),
        'next_offset?': type('string')
          .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
          .describe(
            'This attribute is returned only if more resources are present. To fetch the next set of resources use this value for the input parameter `offset`.\n',
          ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
