import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ContactObjectSchema,
  CustomerAverageValueSchema,
  CustomerLifetimeRevenueSchema,
  CustomerSchema,
  CustomerTimelineSchema,
  DefaultPaymentInstrumentLinkSchema,
  InvoiceSchema,
  LeadSourceEmbedSchema,
  LeadSourceLinkSchema,
  LeadSourceSchema,
  PaymentInstrumentSchema,
  ResourceCustomFieldsSchema,
  ResourceIdSchema,
  SelfLinkSchema,
  ServerTimestampSchema,
  TagSchema,
  TimelineExtraDataSchema,
  WebsiteLinkSchema,
} from '../components'

const t = initTRPC.create()

export const customersRouter = t.router({
  getCustomers: t.procedure
    .input(
      type({
        'limit?': 'number.integer >= 0 & number.integer <= 1000',
        'offset?': 'number.integer >= 0',
        'filter?': 'string',
        'q?': 'string',
        'expand?': 'string',
        'fields?': 'string',
        'sort?': 'string[]',
      }),
    )
    .output(type(CustomerSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCustomers: t.procedure
    .input(CustomerSchema)
    .output(CustomerSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCustomersId: t.procedure
    .input(
      type({
        id: type('string')
          .and(/^[@~\-\.\w]+$/)
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
        'expand?': 'string',
        'fields?': 'string',
      }),
    )
    .output(CustomerSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCustomersId: t.procedure
    .input(
      type({
        id: type('string')
          .and(/^[@~\-\.\w]+$/)
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
        '_embedded?': type(type(LeadSourceEmbedSchema).array())
          .and(type('unknown[] >= 1'))
          .describe(
            'Any embedded objects available that are requested by the `expand` querystring parameter.',
          ),
        '_links?': type(
          type(
            type(
              type(type(SelfLinkSchema).or(DefaultPaymentInstrumentLinkSchema)).or(
                LeadSourceLinkSchema,
              ),
            ).or(WebsiteLinkSchema),
          ).array(),
        )
          .and(type('unknown[] >= 3'))
          .describe('The links related to resource.'),
        'averageValue?': CustomerAverageValueSchema,
        'createdTime?': ServerTimestampSchema.describe('The customer created time.'),
        'customFields?': ResourceCustomFieldsSchema,
        'defaultPaymentInstrument?': PaymentInstrumentSchema,
        'email?': type('string.email').describe("The customer's email."),
        'firstName?': type('string').describe("The customer's first name."),
        'invoiceCount?': type('number.integer').describe(
          'An auto-incrementing number based on the sequence of invoices. If set to 0, then this record is a Lead, otherwise is a Customer.',
        ),
        'lastName?': type('string').describe("The customer's last name."),
        'lastPaymentTime?': ServerTimestampSchema.describe(
          'The most recent time of an approved payment for the customer.',
        ),
        'lifetimeRevenue?': CustomerLifetimeRevenueSchema,
        'paymentCount?': type('number.integer').describe(
          'The number of approved payments for the customer.',
        ),
        'paymentToken?': type('string').describe(
          'A write-only payment token; if supplied, it will be converted into a\npayment instrument and be set as the `defaultPaymentInstrument`. The\nvalue of this property will override the `defaultPaymentInstrument`\nin the case that both are supplied. The token may only be used once\nbefore it is expired.\n',
        ),
        'primaryAddress?': ContactObjectSchema,
        'revision?': type('number.integer').describe(
          'The number of times the customer data has been modified.\nThe revision is useful when analyzing webhook data to determine if the change takes precedence over the current representation.\n',
        ),
        'tags?': type(TagSchema).array().describe("A list of customer's tags."),
        'updatedTime?': ServerTimestampSchema.describe('The customer updated time.'),
        'websiteId?': ResourceIdSchema.describe("The website's ID."),
      }),
    )
    .output(CustomerSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCustomersId: t.procedure
    .input(
      type({
        id: type('string')
          .and(/^[@~\-\.\w]+$/)
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
        targetCustomerId: 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCustomersIdLeadSource: t.procedure
    .input(
      type({
        id: type('string')
          .and(/^[@~\-\.\w]+$/)
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
      }),
    )
    .output(LeadSourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCustomersIdLeadSource: t.procedure
    .input(
      type({
        id: type('string')
          .and(/^[@~\-\.\w]+$/)
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
        body: LeadSourceSchema,
      }),
    )
    .output(LeadSourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCustomersIdLeadSource: t.procedure
    .input(
      type({
        id: type('string')
          .and(/^[@~\-\.\w]+$/)
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCustomersIdTimeline: t.procedure
    .input(
      type({
        id: type('string')
          .and(/^[@~\-\.\w]+$/)
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
        'limit?': 'number.integer >= 0 & number.integer <= 1000',
        'offset?': 'number.integer >= 0',
        'filter?': 'string',
        'sort?': 'string[]',
        'q?': 'string',
      }),
    )
    .output(type(CustomerTimelineSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCustomersIdTimeline: t.procedure
    .input(
      type({
        id: type('string')
          .and(/^[@~\-\.\w]+$/)
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
        '_links?': type(type(SelfLinkSchema).array())
          .and(type('unknown[] >= 1'))
          .describe('The links related to resource.'),
        'customData?': type({}).describe(
          'Timeline custom event data. Used with `custom-event` type. Will be transformed to `extraData` two-column table in response.',
        ),
        'customEventType?': type(
          type('string')
            .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
            .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
        )
          .or('null')
          .describe(
            'Timeline custom event type. Used with `custom-event` type. Must be defined using [Customer Timeline custom event API](#operation/PostCustomerTimelineCustomEventType).',
          ),
        'extraData?': TimelineExtraDataSchema,
        'message?': type('string').describe('The message that describes the message details.'),
        'occurredTime?': ServerTimestampSchema.describe('Timeline message time.'),
        'triggeredBy?': type("'rebilly' | 'app' | 'direct-api'").describe(
          'Shows who or what triggered the Timeline message.',
        ),
        'type?': type
          .enumerated(
            'customer-comment-created',
            'customer-created',
            'primary-address-changed',
            'default-payment-instrument-changed',
            'lead-source-changed',
            'custom-fields-changed',
            'coupon-applied',
            'coupon-redeemed',
            'coupon-redemption-canceled',
            'kyc-document-created',
            'kyc-document-accepted',
            'kyc-document-manually-accepted',
            'kyc-document-rejected',
            'kyc-document-manually-rejected',
            'kyc-document-modified',
            'payment-card-expired',
            'payment-instrument-created',
            'payment-instrument-deactivated',
            'customer-bank-account-blocked',
            'customer-blocked',
            'customer-payment-card-blocked',
            'invoice-created',
            'invoice-issued',
            'invoice-abandoned',
            'invoice-voided',
            'invoice-past-due',
            'invoice-paid',
            'invoice-partially-paid',
            'invoice-disputed',
            'invoice-refunded',
            'invoice-partially-refunded',
            'order-created',
            'order-renewed',
            'order-activated',
            'order-completed',
            'order-reactivated',
            'order-canceled',
            'order-upgraded',
            'order-downgraded',
            'order-churned',
            'order-paid-early',
            'transaction-approved',
            'transaction-canceled',
            'transaction-declined',
            'transaction-abandoned',
            'transaction-refunded',
            'transaction-voided',
            'transaction-discrepancy-found',
            'transaction-amount-discrepancy-found',
            'email-message-sent',
            'custom-event-processed',
            'custom-event',
            'transaction-waiting-gateway',
            'aml-list-was-possibly-matched',
            'experian-check-performed',
          )
          .describe('Timeline message type.'),
      }),
    )
    .output(CustomerTimelineSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCustomersIdTimelineMessageId: t.procedure
    .input(
      type({
        id: type('string')
          .and(/^[@~\-\.\w]+$/)
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
        messageId: 'string',
      }),
    )
    .output(CustomerTimelineSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCustomersIdTimelineMessageId: t.procedure
    .input(
      type({
        id: type('string')
          .and(/^[@~\-\.\w]+$/)
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
        messageId: 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCustomersIdUpcomingInvoices: t.procedure
    .input(
      type({
        id: type('string')
          .and(/^[@~\-\.\w]+$/)
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
        'expand?': 'string',
      }),
    )
    .output(type(InvoiceSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
