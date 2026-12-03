import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  InvoiceItemSchema,
  InvoiceSchema,
  InvoiceTimelineSchema,
  InvoiceTransactionAllocationSchema,
  PlanEmbedSchema,
  ProductEmbedSchema,
  ProductLinkSchema,
  ResourceIdSchema,
  SelfLinkSchema,
  ServerTimestampSchema,
  TimelineExtraDataSchema,
} from '../components'

const t = initTRPC.create()

export const invoicesRouter = t.router({
  getInvoices: t.procedure
    .input(
      type({
        'filter?': 'string',
        'sort?': 'string[]',
        'limit?': 'number.integer >= 0 & number.integer <= 1000',
        'offset?': 'number.integer >= 0',
        'q?': 'string',
        'expand?': 'string',
      }),
    )
    .output(type(InvoiceSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInvoices: t.procedure
    .input(InvoiceSchema)
    .output(InvoiceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInvoicesId: t.procedure
    .input(
      type({
        id: type('string')
          .and(/^[@~\-\.\w]+$/)
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
        'expand?': 'string',
      }),
    )
    .output(InvoiceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putInvoicesId: t.procedure
    .input(
      type({
        id: type('string')
          .and(/^[@~\-\.\w]+$/)
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
        body: InvoiceSchema,
      }),
    )
    .output(InvoiceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInvoicesIdAbandon: t.procedure
    .input(
      type({
        id: type('string')
          .and(/^[@~\-\.\w]+$/)
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
      }),
    )
    .output(InvoiceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInvoicesIdIssue: t.procedure
    .input(
      type({
        id: type('string')
          .and(/^[@~\-\.\w]+$/)
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
        'dueTime?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        )
          .or('null')
          .describe('Invoice due time. Will be set same as `issuedTime` if `null` or omitted.'),
        'issuedTime?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        )
          .or('null')
          .describe('Invoice issued time. Will be issued immediately if `null` or omitted.'),
      }),
    )
    .output(InvoiceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInvoicesIdItems: t.procedure
    .input(
      type({
        id: type('string')
          .and(/^[@~\-\.\w]+$/)
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
        'limit?': 'number.integer >= 0 & number.integer <= 1000',
        'offset?': 'number.integer >= 0',
        'expand?': 'string',
      }),
    )
    .output(type(InvoiceItemSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInvoicesIdItems: t.procedure
    .input(
      type({
        id: type('string')
          .and(/^[@~\-\.\w]+$/)
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
        '_embedded?': type(type(type(ProductEmbedSchema).or(PlanEmbedSchema)).array())
          .and(type('unknown[] >= 1'))
          .describe(
            'Any embedded objects available that are requested by the `expand` querystring parameter.',
          ),
        '_links?': type(type(type(SelfLinkSchema).or(ProductLinkSchema)).array())
          .and(type('unknown[] >= 1'))
          .describe('The links related to resource.'),
        'createdTime?': ServerTimestampSchema.describe('Invoice item created time.'),
        'description?': type('string').describe("Invoice item's description."),
        'discountAmount?': type('number').describe('Invoice item discount amount.'),
        'periodEndTime?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('End time.'),
        'periodNumber?': type('number.integer').describe(
          'Invoice item subscription order period number.',
        ),
        'periodStartTime?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('Start time.'),
        'price?': type('number').describe("Invoice item's total price."),
        'productId?': ResourceIdSchema.describe("The product's ID."),
        'quantity?': type('number.integer').describe("Invoice item's quantity."),
        type: type("'debit' | 'credit'").describe("Invoice item's type."),
        unitPrice: type('number').describe("Invoice item's price."),
        'updatedTime?': ServerTimestampSchema.describe('Invoice item updated time.'),
      }),
    )
    .output(InvoiceItemSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInvoicesIdRecalculate: t.procedure
    .input(
      type({
        id: type('string')
          .and(/^[@~\-\.\w]+$/)
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
      }),
    )
    .output(InvoiceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInvoicesIdReissue: t.procedure
    .input(
      type({
        id: type('string')
          .and(/^[@~\-\.\w]+$/)
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
        'dueTime?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        )
          .or('null')
          .describe('Invoice due time. Will be set as current date-time if `null` or omitted.'),
      }),
    )
    .output(InvoiceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInvoicesIdTimeline: t.procedure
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
    .output(type(InvoiceTimelineSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInvoicesIdTimeline: t.procedure
    .input(
      type({
        id: type('string')
          .and(/^[@~\-\.\w]+$/)
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
        '_links?': type(type(SelfLinkSchema).array())
          .and(type('unknown[] >= 1'))
          .describe('The links related to resource.'),
        'extraData?': TimelineExtraDataSchema,
        'message?': type('string').describe('The message that describes the message details.'),
        'occurredTime?': ServerTimestampSchema.describe('Timeline message time.'),
        'triggeredBy?': type("'rebilly' | 'app' | 'direct-api'").describe(
          'Shows who or what triggered the Timeline event.',
        ),
        'type?': type
          .enumerated(
            'timeline-comment-created',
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
            'invoice-renewal-payment-declined',
            'email-message-sent',
            'coupon-applied',
            'transaction-approved',
            'transaction-abandoned',
            'transaction-canceled',
            'transaction-declined',
            'transaction-initiated',
            'transaction-refunded',
            'transaction-voided',
          )
          .describe('Timeline message type.'),
      }),
    )
    .output(InvoiceTimelineSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInvoicesIdTimelineMessageId: t.procedure
    .input(
      type({
        id: type('string')
          .and(/^[@~\-\.\w]+$/)
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
        messageId: 'string',
      }),
    )
    .output(InvoiceTimelineSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteInvoicesIdTimelineMessageId: t.procedure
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
  postInvoicesIdTransaction: t.procedure
    .input(
      type({
        id: type('string')
          .and(/^[@~\-\.\w]+$/)
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
        'amount?': type('number').describe(
          "Amount which needs to be applied to the invoice. Can't be more than the transaction's amount. If omitted, the lesser of the transaction's unused amount or the invoice's amount due will be used.\n",
        ),
        transactionId: type('string').describe('Transaction to be applied to the invoice.'),
      }),
    )
    .output(InvoiceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInvoicesIdTransactionAllocations: t.procedure
    .input(
      type({
        id: type('string')
          .and(/^[@~\-\.\w]+$/)
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
        'limit?': 'number.integer >= 0 & number.integer <= 1000',
        'offset?': 'number.integer >= 0',
      }),
    )
    .output(type(InvoiceTransactionAllocationSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInvoicesIdVoid: t.procedure
    .input(
      type({
        id: type('string')
          .and(/^[@~\-\.\w]+$/)
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
      }),
    )
    .output(InvoiceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
