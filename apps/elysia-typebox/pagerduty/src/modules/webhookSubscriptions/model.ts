import { t, type UnwrapSchema } from 'elysia'
import {
  OAuthClientSchema,
  PaginationSchema,
  WebhookSubscriptionSchema,
} from '../../components/schemas'

export const WebhookSubscriptionsModel = {
  listWebhookSubscriptionsQuery: t.Object({
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    total: t.Optional(t.Boolean({ default: false })),
    filter_type: t.Optional(t.UnionEnum(['account', 'service', 'team'], { default: undefined })),
    filter_id: t.Optional(t.String()),
  }),
  listWebhookSubscriptionsHeaders: t.Object({
    accept: t.String({ default: 'application/vnd.pagerduty+json;version=2' }),
  }),
  listWebhookSubscriptionsResponse200: t.Intersect([
    t.Object({ webhook_subscriptions: t.Array(WebhookSubscriptionSchema) }),
    PaginationSchema,
  ]),
  createWebhookSubscriptionHeaders: t.Object({
    accept: t.String({ default: 'application/vnd.pagerduty+json;version=2' }),
    'content-type': t.Literal('application/json', { default: 'application/json' }),
  }),
  createWebhookSubscriptionBody: t.Object({ webhook_subscription: WebhookSubscriptionSchema }),
  createWebhookSubscriptionResponse200: t.Object({
    webhook_subscription: WebhookSubscriptionSchema,
  }),
  getWebhookSubscriptionParams: t.Object({ id: t.String() }),
  getWebhookSubscriptionHeaders: t.Object({
    accept: t.String({ default: 'application/vnd.pagerduty+json;version=2' }),
  }),
  getWebhookSubscriptionResponse200: t.Object({ webhook_subscription: WebhookSubscriptionSchema }),
  updateWebhookSubscriptionParams: t.Object({ id: t.String() }),
  updateWebhookSubscriptionHeaders: t.Object({
    accept: t.String({ default: 'application/vnd.pagerduty+json;version=2' }),
    'content-type': t.Literal('application/json', { default: 'application/json' }),
  }),
  updateWebhookSubscriptionResponse200: t.Object({
    webhook_subscription: WebhookSubscriptionSchema,
  }),
  deleteWebhookSubscriptionParams: t.Object({ id: t.String() }),
  deleteWebhookSubscriptionHeaders: t.Object({
    accept: t.String({ default: 'application/vnd.pagerduty+json;version=2' }),
  }),
  enableWebhookSubscriptionParams: t.Object({ id: t.String() }),
  enableWebhookSubscriptionHeaders: t.Object({
    accept: t.String({ default: 'application/vnd.pagerduty+json;version=2' }),
  }),
  enableWebhookSubscriptionResponse200: t.Object({
    webhook_subscription: WebhookSubscriptionSchema,
  }),
  testWebhookSubscriptionParams: t.Object({ id: t.String() }),
  testWebhookSubscriptionHeaders: t.Object({
    accept: t.String({ default: 'application/vnd.pagerduty+json;version=2' }),
  }),
  listOauthClientsHeaders: t.Object({
    accept: t.String({ default: 'application/vnd.pagerduty+json;version=2' }),
    'content-type': t.Literal('application/json', { default: 'application/json' }),
  }),
  listOauthClientsResponse200: t.Object({ oauth_clients: t.Optional(t.Array(OAuthClientSchema)) }),
  createOauthClientHeaders: t.Object({
    accept: t.String({ default: 'application/vnd.pagerduty+json;version=2' }),
    'content-type': t.Literal('application/json', { default: 'application/json' }),
  }),
  createOauthClientResponse201: t.Object({ oauth_client: t.Optional(OAuthClientSchema) }),
  getOauthClientParams: t.Object({ id: t.String() }),
  getOauthClientHeaders: t.Object({
    accept: t.String({ default: 'application/vnd.pagerduty+json;version=2' }),
    'content-type': t.Literal('application/json', { default: 'application/json' }),
  }),
  getOauthClientResponse200: t.Object({ oauth_client: t.Optional(OAuthClientSchema) }),
  updateOauthClientParams: t.Object({ id: t.String() }),
  updateOauthClientHeaders: t.Object({
    accept: t.String({ default: 'application/vnd.pagerduty+json;version=2' }),
    'content-type': t.Literal('application/json', { default: 'application/json' }),
  }),
  updateOauthClientResponse200: t.Object({ oauth_client: t.Optional(OAuthClientSchema) }),
  deleteOauthClientParams: t.Object({ id: t.String() }),
  deleteOauthClientHeaders: t.Object({
    accept: t.String({ default: 'application/vnd.pagerduty+json;version=2' }),
    'content-type': t.Literal('application/json', { default: 'application/json' }),
  }),
} as const

export type WebhookSubscriptionsModel = {
  [k in keyof typeof WebhookSubscriptionsModel]: UnwrapSchema<(typeof WebhookSubscriptionsModel)[k]>
}
