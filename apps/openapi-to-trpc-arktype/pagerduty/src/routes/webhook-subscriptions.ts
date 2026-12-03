import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  CreateOAuthClientRequestSchema,
  OAuthClientSchema,
  PaginationSchema,
  WebhookSubscriptionSchema,
} from '../components'

const t = initTRPC.create()

export const webhookSubscriptionsRouter = t.router({
  getWebhookSubscriptions: t.procedure
    .input(
      type({
        'limit?': 'number.integer',
        'offset?': 'number.integer',
        'total?': 'boolean',
        'filter_type?': "'account' | 'service' | 'team'",
        'filter_id?': 'string',
      }),
    )
    .output(
      type(type({ webhook_subscriptions: type(WebhookSubscriptionSchema).array() })).and(
        PaginationSchema,
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWebhookSubscriptions: t.procedure
    .input(type({ webhook_subscription: WebhookSubscriptionSchema }))
    .output(type({ webhook_subscription: WebhookSubscriptionSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWebhookSubscriptionsId: t.procedure
    .input(type({ id: 'string' }))
    .output(type({ webhook_subscription: WebhookSubscriptionSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putWebhookSubscriptionsId: t.procedure
    .input(
      type({
        id: 'string',
        'webhook_subscription?': type({
          'description?': type('string').describe(
            'A short description of the webhook subscription.',
          ),
          'events?': type('string[]')
            .and(type('unknown[] >= 1'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
            .describe('The set of outbound event types the subscription will receive.'),
          'filter?': type({
            'id?': type('string').describe(
              'The id of the object being used as the filter.  This field is required for all filter types except account_reference.',
            ),
            'type?': type("'account_reference' | 'service_reference' | 'team_reference'").describe(
              'The type of object being used as the filter.',
            ),
          }),
          'active?': type('boolean').describe(
            'If true, a webhook will be sent. True is the default state. If false, a webhook will not be sent.',
          ),
          'oauth_client_id?': type('string | null').describe(
            'The ID of the OAuth client to use for authenticating webhook requests. Optional field.',
          ),
        }),
      }),
    )
    .output(type({ webhook_subscription: WebhookSubscriptionSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWebhookSubscriptionsId: t.procedure.input(type({ id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postWebhookSubscriptionsIdEnable: t.procedure
    .input(type({ id: 'string' }))
    .output(type({ webhook_subscription: WebhookSubscriptionSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWebhookSubscriptionsIdPing: t.procedure.input(type({ id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getWebhookSubscriptionsOauthClients: t.procedure
    .output(type({ 'oauth_clients?': type(OAuthClientSchema).array() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWebhookSubscriptionsOauthClients: t.procedure
    .input(CreateOAuthClientRequestSchema)
    .output(type({ 'oauth_client?': OAuthClientSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWebhookSubscriptionsOauthClientsId: t.procedure
    .input(type({ id: 'string' }))
    .output(type({ 'oauth_client?': OAuthClientSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putWebhookSubscriptionsOauthClientsId: t.procedure
    .input(
      type({
        id: 'string',
        oauth_client: type({
          'name?': type('string')
            .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
            .describe('A human-readable name for the OAuth client'),
          'client_id?': type('string')
            .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
            .describe('The OAuth client ID provided by the OAuth server'),
          'client_secret?': type('string')
            .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
            .describe('The OAuth client secret provided by the OAuth server'),
          'scope?': type('string')
            .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
            .describe('The OAuth scopes requested for this client'),
          'token_url?': type('string.url')
            .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
            .describe('The OAuth token endpoint URL'),
          'grant_type?': type("'client_credentials'").describe(
            'The OAuth grant type (currently only client_credentials is supported)',
          ),
        }),
      }),
    )
    .output(type({ 'oauth_client?': OAuthClientSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWebhookSubscriptionsOauthClientsId: t.procedure
    .input(type({ id: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
