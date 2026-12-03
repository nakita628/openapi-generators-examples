import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  CurrencyCodeSchema,
  ResourceCustomFieldsSchema,
  SelfLinkSchema,
  ServerTimestampSchema,
  TimelineExtraDataSchema,
  TransactionQuerySchema,
  TransactionRequestSchema,
  TransactionSchema,
  TransactionTimelineSchema,
} from '../components'

const t = initTRPC.create()

export const transactionsRouter = t.router({
  getTransactions: t.procedure
    .input(
      type({
        'limit?': 'number.integer >= 0 & number.integer <= 1000',
        'offset?': 'number.integer >= 0',
        'filter?': 'string',
        'q?': 'string',
        'sort?': 'string[]',
        'expand?': 'string',
      }),
    )
    .output(type(TransactionSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTransactions: t.procedure
    .input(type({ 'expand?': 'string', body: TransactionRequestSchema }))
    .output(TransactionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTransactionsId: t.procedure
    .input(
      type({
        id: type('string')
          .and(/^[@~\-\.\w]+$/)
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
        'expand?': 'string',
      }),
    )
    .output(TransactionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchTransactionsId: t.procedure
    .input(
      type({
        id: type('string')
          .and(/^[@~\-\.\w]+$/)
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
        'customFields?': ResourceCustomFieldsSchema,
      }),
    )
    .output(TransactionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTransactionsIdQuery: t.procedure
    .input(
      type({
        id: type('string')
          .and(/^[@~\-\.\w]+$/)
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
      }),
    )
    .output(TransactionQuerySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTransactionsIdRefund: t.procedure
    .input(
      type({
        id: type('string')
          .and(/^[@~\-\.\w]+$/)
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
        amount: type('number').describe('Refund amount.'),
      }),
    )
    .output(TransactionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTransactionsIdTimeline: t.procedure
    .input(
      type({
        id: type('string')
          .and(/^[@~\-\.\w]+$/)
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
        'limit?': 'number.integer >= 0 & number.integer <= 1000',
        'offset?': 'number.integer >= 0',
        'filter?': 'string',
      }),
    )
    .output(type(TransactionTimelineSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTransactionsIdTimeline: t.procedure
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
          'Shows who or what triggered the Timeline message.',
        ),
        'type?': type
          .enumerated(
            'amount-adjusted',
            'blocklist-matched',
            'bump-offer-accepted',
            'bump-offer-presented',
            'bump-offer-rejected',
            'customer-redirected-offsite',
            'customer-returned',
            'dcc-offer-accepted',
            'dcc-offer-forced',
            'dcc-offer-presented',
            'dcc-offer-rejected',
            'dispute-changed',
            'dispute-created',
            'dispute-forfeited',
            'dispute-lost',
            'dispute-responded',
            'dispute-won',
            'gateway-connection-failed',
            'gateway-connection-timed-out',
            'gateway-response-received',
            'risk-score-changed',
            'timeline-comment-created',
            'transaction-abandoned',
            'transaction-amount-discrepancy-found',
            'transaction-approved',
            'transaction-canceled',
            'transaction-capture-delayed',
            'transaction-captured',
            'transaction-declined',
            'transaction-discrepancy-found',
            'transaction-initiated',
            'transaction-reconciled',
            'transaction-refunded',
            'transaction-retried',
            'transaction-rules-processed',
            'transaction-scheduled-time-changed',
            'transaction-timeout-resolved',
            'transaction-voided',
            'transaction-waiting-gateway',
            'transaction-queried',
            'transaction-updated',
          )
          .describe('Timeline message type.'),
      }),
    )
    .output(TransactionTimelineSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTransactionsIdTimelineMessageId: t.procedure
    .input(
      type({
        id: type('string')
          .and(/^[@~\-\.\w]+$/)
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
        messageId: 'string',
      }),
    )
    .output(TransactionTimelineSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTransactionsIdTimelineMessageId: t.procedure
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
  postTransactionsIdUpdate: t.procedure
    .input(
      type({
        id: type('string')
          .and(/^[@~\-\.\w]+$/)
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
        'amount?': type('number').describe('The transaction amount.'),
        'currency?': CurrencyCodeSchema.describe('The transaction currency.'),
        result: type("'abandoned' | 'approved' | 'canceled' | 'declined'").describe(
          'Transaction result.',
        ),
      }),
    )
    .output(TransactionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
