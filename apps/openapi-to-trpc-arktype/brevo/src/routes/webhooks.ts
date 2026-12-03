import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { GetWebhookSchema } from '../components'

const t = initTRPC.create()

export const webhooksRouter = t.router({
  getWebhooks: t.procedure
    .input(
      type({ 'type?': "'marketing' | 'transactional' | 'inbound'", 'sort?': "'asc' | 'desc'" }),
    )
    .output(type({ webhooks: type(GetWebhookSchema).array() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWebhooks: t.procedure
    .input(
      type({
        'auth?': type({
          'token?': type('string').describe('Webhook authentication token'),
          'type?': type('string').describe('Type of authentication'),
        }).describe('Add authentication on webhook url'),
        'batched?': type('boolean').describe('To send batched webhooks'),
        'channel?': type("'email' | 'sms'").describe('Channel of the webhook'),
        'description?': type('string').describe('Description of the webhook'),
        'domain?': type('string').describe(
          'Inbound domain of webhook, required in case of event type\n`inbound`',
        ),
        'events?': type(
          type.enumerated(
            'sent',
            'hardBounce',
            'softBounce',
            'blocked',
            'spam',
            'delivered',
            'request',
            'click',
            'invalid',
            'deferred',
            'opened',
            'uniqueOpened',
            'unsubscribed',
            'listAddition',
            'contactUpdated',
            'contactDeleted',
            'inboundEmailProcessed',
            'reply',
          ),
        )
          .array()
          .describe(
            'Events triggering the webhook. Required for transactional and\nmarketing types, optional for inbound type (defaults to\n`inboundEmailProcessed`). Possible values for **Transactional**\ntype webhook: `sent` OR `request`, `delivered`, `hardBounce`,\n`softBounce`, `blocked`, `spam`, `invalid`, `deferred`, `click`,\n`opened`, `uniqueOpened` and `unsubscribed`. Possible values for\n**Marketing** type webhook: `spam`, `opened`, `click`,\n`hardBounce`, `softBounce`, `unsubscribed`, `listAddition`,\n`delivered`, `contactUpdated` & `contactDeleted`. Possible values\nfor **Inbound** type webhook: `inboundEmailProcessed`.',
          ),
        'headers?': type(
          type({
            'key?': type('string').describe('Header key name'),
            'value?': type('string').describe('Header value'),
          }),
        )
          .array()
          .describe('Custom headers to be send with webhooks'),
        'type?': type("'transactional' | 'marketing' | 'inbound'").describe('Type of the webhook'),
        url: type('string.url').describe('URL of the webhook'),
      }),
    )
    .output(
      type({
        id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('ID of the object created'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWebhooksExport: t.procedure
    .input(
      type({
        'days?': type('number.integer').describe(
          "Number of days in the past including today (positive\ninteger). _Not compatible with 'startDate' and 'endDate'_",
        ),
        'email?': type('string').describe('Filter the history for a specific email'),
        'endDate?': type('string').describe(
          'Mandatory if startDate is used. Ending date of the report\n(YYYY-MM-DD). Must be greater than equal to startDate',
        ),
        event: type
          .enumerated(
            'invalid_parameter',
            'missing_parameter',
            'hardBounce',
            'softBounce',
            'delivered',
            'spam',
            'request',
            'opened',
            'click',
            'invalid',
            'deferred',
            'blocked',
            'unsubscribed',
            'error',
            'uniqueOpened',
            'loadedByProxy',
            'allEvents',
          )
          .describe('Filter the history for a specific event type'),
        'messageId?': type('string').describe(
          'Filter the history for a specific message id. Applicable\nonly for transactional webhooks.',
        ),
        notifyURL: type('string').describe('Webhook URL to receive CSV file link'),
        'sort?': type('string').describe('Sorting order of records (asc or desc)'),
        'startDate?': type('string').describe(
          'Mandatory if endDate is used. Starting date of the history\n(YYYY-MM-DD). Must be lower than equal to endDate',
        ),
        type: type("'transactional' | 'marketing'").describe(
          'Filter the history based on webhook type',
        ),
        'webhookId?': type('number.integer').describe(
          'Filter the history for a specific webhook id',
        ),
      }),
    )
    .output(
      type({
        processId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('Id of the process created'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWebhooksWebhookId: t.procedure
    .input(
      type({
        webhookId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(GetWebhookSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putWebhooksWebhookId: t.procedure
    .input(
      type({
        webhookId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'auth?': type({
          'token?': type('string').describe('Webhook authentication token'),
          'type?': type('string').describe('Type of authentication'),
        }).describe('Add authentication on webhook url'),
        'batched?': type('boolean').describe('To send batched webhooks'),
        'description?': type('string').describe('Description of the webhook'),
        'domain?': type('string').describe(
          'Inbound domain of webhook, used in case of event type `inbound`',
        ),
        'events?': type(
          type.enumerated(
            'sent',
            'hardBounce',
            'softBounce',
            'blocked',
            'spam',
            'delivered',
            'request',
            'click',
            'invalid',
            'deferred',
            'opened',
            'uniqueOpened',
            'unsubscribed',
            'listAddition',
            'contactUpdated',
            'contactDeleted',
            'inboundEmailProcessed',
            'reply',
          ),
        )
          .array()
          .describe(
            '- Events triggering the webhook. Possible values for\n**Transactional** type webhook: #### `sent` OR `request`,\n`delivered`, `hardBounce`, `softBounce`, `blocked`, `spam`,\n`invalid`, `deferred`, `click`, `opened`, `uniqueOpened` and\n`unsubscribed` - Possible values for **Marketing** type webhook:\n#### `spam`, `opened`, `click`, `hardBounce`, `softBounce`,\n`unsubscribed`, `listAddition` & `delivered` - Possible values\nfor **Inbound** type webhook: #### `inboundEmailProcessed`\n#### `reply`',
          ),
        'headers?': type(
          type({
            'key?': type('string').describe('Header key name'),
            'value?': type('string').describe('Header value'),
          }),
        )
          .array()
          .describe('Custom headers to be send with webhooks'),
        'url?': type('string.url').describe('URL of the webhook'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWebhooksWebhookId: t.procedure
    .input(
      type({
        webhookId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
