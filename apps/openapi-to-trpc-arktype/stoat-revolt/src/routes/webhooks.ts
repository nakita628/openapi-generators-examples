import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  FieldsWebhookSchema,
  IdSchema,
  InteractionsSchema,
  MasqueradeSchema,
  MessageSchema,
  ReplyIntentSchema,
  ResponseWebhookSchema,
  SendableEmbedSchema,
  WebhookSchema,
} from '../components'

const t = initTRPC.create()

export const webhooksRouter = t.router({
  deleteWebhooksWebhookIdTokenMessageId: t.procedure
    .input(type({ webhook_id: IdSchema, token: 'string', message_id: IdSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchWebhooksWebhookIdTokenMessageId: t.procedure
    .input(
      type({
        webhook_id: IdSchema,
        token: 'string',
        message_id: IdSchema,
        'content?': type(
          type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
        )
          .or('null')
          .describe('New message content'),
        'embeds?': type(type(type(SendableEmbedSchema).array()).and(type('0 <= unknown[] <= 10')))
          .or('null')
          .describe('Embeds to include in the message'),
      }),
    )
    .output(MessageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWebhooksWebhookIdToken: t.procedure
    .input(type({ webhook_id: IdSchema, token: 'string' }))
    .output(WebhookSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWebhooksWebhookIdToken: t.procedure
    .input(
      type({
        webhook_id: IdSchema,
        token: 'string',
        'nonce?': type(
          type('string')
            .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
            .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
        )
          .or('null')
          .describe(
            'Unique token to prevent duplicate message sending\n\n**This is deprecated and replaced by `Idempotency-Key`!**',
          ),
        'content?': type(
          type('string').narrow(
            (data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'),
          ),
        )
          .or('null')
          .describe('Message content to send'),
        'attachments?': type('string[] | null').describe('Attachments to include in message'),
        'replies?': type(type(ReplyIntentSchema).array())
          .or('null')
          .describe('Messages to reply to'),
        'embeds?': type(type(SendableEmbedSchema).array())
          .or('null')
          .describe(
            'Embeds to include in message\n\nText embed content contributes to the content length cap',
          ),
        'masquerade?': type(MasqueradeSchema)
          .or('null')
          .describe('Masquerade to apply to this message'),
        'interactions?': type(InteractionsSchema)
          .or('null')
          .describe('Information about how this message should be interacted with'),
        'flags?': type(
          'number.integer >= 0 & number.integer <= 4294967295 & number.integer >= 0 | null',
        ).describe(
          'Bitfield of message flags\n\nhttps://docs.rs/revolt-models/latest/revolt_models/v0/enum.MessageFlags.html',
        ),
      }),
    )
    .output(MessageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWebhooksWebhookIdToken: t.procedure
    .input(type({ webhook_id: IdSchema, token: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchWebhooksWebhookIdToken: t.procedure
    .input(
      type({
        webhook_id: IdSchema,
        token: 'string',
        'name?': type(
          type('string')
            .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
            .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters')),
        )
          .or('null')
          .describe('Webhook name'),
        'avatar?': type(
          type('string')
            .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
            .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
        )
          .or('null')
          .describe('Avatar ID'),
        'permissions?': type(
          type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= 0n && data <= 18446744073709551615n) || ctx.mustBe('a uint64'),
            )
            .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
        )
          .or('null')
          .describe('Webhook permissions'),
        'remove?': type(FieldsWebhookSchema).array().describe('Fields to remove from webhook'),
      }),
    )
    .output(WebhookSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWebhooksWebhookId: t.procedure
    .input(type({ webhook_id: IdSchema }))
    .output(ResponseWebhookSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWebhooksWebhookId: t.procedure.input(type({ webhook_id: IdSchema })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchWebhooksWebhookId: t.procedure
    .input(
      type({
        webhook_id: IdSchema,
        'name?': type(
          type('string')
            .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
            .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters')),
        )
          .or('null')
          .describe('Webhook name'),
        'avatar?': type(
          type('string')
            .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
            .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
        )
          .or('null')
          .describe('Avatar ID'),
        'permissions?': type(
          type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= 0n && data <= 18446744073709551615n) || ctx.mustBe('a uint64'),
            )
            .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
        )
          .or('null')
          .describe('Webhook permissions'),
        'remove?': type(FieldsWebhookSchema).array().describe('Fields to remove from webhook'),
      }),
    )
    .output(WebhookSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWebhooksWebhookIdTokenGithub: t.procedure
    .input(type({ webhook_id: IdSchema, token: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
