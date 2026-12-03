import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { AuthProviderSchema, WebhookLogSchema, WebhookSchema } from '../components'

const t = initTRPC.create()

export const webhooksRouter = t.router({
  getWebhooks: t.procedure
    .input(type({ 'expand?': 'string' }))
    .output(
      type({
        'total?': type('number').describe('total number of results'),
        webhooks: type(WebhookSchema).array(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWebhooks: t.procedure
    .input(type({ 'expand?': 'string' }))
    .output(WebhookSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWebhooks: t.procedure
    .input(type({ 'expand?': 'string' }))
    .output(WebhookSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWebhooksAuth: t.procedure
    .input(type({ 'expand?': 'string' }))
    .output(
      type({
        authproviders: type(AuthProviderSchema).array(),
        'total?': type('number').describe('total number of results'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWebhooksAuth: t.procedure
    .input(type({ 'expand?': 'string' }))
    .output(AuthProviderSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWebhooksAuth: t.procedure
    .input(type({ 'expand?': 'string' }))
    .output(AuthProviderSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putWebhooksAuthIdAuth: t.procedure
    .input(type({ id_auth: 'number.integer', 'expand?': 'string' }))
    .output(AuthProviderSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWebhooksAuthIdAuth: t.procedure
    .input(type({ id_auth: 'number.integer', 'expand?': 'string' }))
    .output(AuthProviderSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWebhooksAuthIdAuth: t.procedure
    .input(type({ id_auth: 'number.integer', 'expand?': 'string' }))
    .output(AuthProviderSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putWebhooksIdWebhook: t.procedure
    .input(type({ id_webhook: 'number.integer', 'expand?': 'string' }))
    .output(WebhookSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWebhooksIdWebhook: t.procedure
    .input(type({ id_webhook: 'number.integer', 'expand?': 'string' }))
    .output(WebhookSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWebhooksIdWebhook: t.procedure
    .input(type({ id_webhook: 'number.integer', 'expand?': 'string' }))
    .output(WebhookSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWebhooksIdWebhookAddToData: t.procedure
    .input(type({ id_webhook: 'number.integer', 'expand?': 'string' }))
    .output(
      type({
        'total?': type('number').describe('total number of results'),
        webhooks: type(WebhookSchema).array(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWebhooksIdWebhookAddToData: t.procedure
    .input(type({ id_webhook: 'number.integer', 'expand?': 'string' }))
    .output(WebhookSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWebhooksIdWebhookAddToData: t.procedure
    .input(type({ id_webhook: 'number.integer', 'expand?': 'string' }))
    .output(WebhookSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWebhooksIdWebhookAddToDataKey: t.procedure
    .input(type({ id_webhook: 'number.integer', key: 'string', 'expand?': 'string' }))
    .output(WebhookSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWebhooksIdWebhookAddToDataKey: t.procedure
    .input(type({ id_webhook: 'number.integer', key: 'string', 'expand?': 'string' }))
    .output(WebhookSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWebhooksIdWebhookAddToDataKey: t.procedure
    .input(type({ id_webhook: 'number.integer', key: 'string', 'expand?': 'string' }))
    .output(WebhookSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWebhooksIdWebhookLogs: t.procedure
    .input(
      type({
        id_webhook: 'number.integer',
        'id_user?': 'number.integer',
        'limit?': 'number.integer',
        'offset?': 'number.integer',
        'min_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'max_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'expand?': 'string',
      }),
    )
    .output(
      type({
        'total?': type('number').describe('total number of results'),
        webhooklogs: type(WebhookLogSchema).array(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
