import { t, type UnwrapSchema } from 'elysia'
import {
  EmptyResponseSchema,
  WebhookRequestSchema,
  WebhookResponseSchema,
  WebhookUpdateRequestSchema,
} from '../../components/schemas'

export const WebhooksModel = {
  getWebhooksQuery: t.Object({
    opt_pretty: t.Optional(t.Boolean()),
    opt_fields: t.Optional(t.Array(t.String())),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    offset: t.Optional(t.String()),
    workspace: t.String(),
    resource: t.Optional(t.String()),
  }),
  getWebhooksResponse200: t.Object({ data: t.Optional(t.Array(WebhookResponseSchema)) }),
  createWebhookQuery: t.Object({
    opt_pretty: t.Optional(t.Boolean()),
    opt_fields: t.Optional(t.Array(t.String())),
  }),
  createWebhookBody: t.Object({ data: t.Optional(WebhookRequestSchema) }),
  createWebhookResponse201: t.Object({ data: t.Optional(WebhookResponseSchema) }),
  getWebhookParams: t.Object({ webhook_gid: t.String() }),
  getWebhookQuery: t.Object({
    opt_pretty: t.Optional(t.Boolean()),
    opt_fields: t.Optional(t.Array(t.String())),
  }),
  getWebhookResponse200: t.Object({ data: t.Optional(WebhookResponseSchema) }),
  updateWebhookParams: t.Object({ webhook_gid: t.String() }),
  updateWebhookQuery: t.Object({
    opt_pretty: t.Optional(t.Boolean()),
    opt_fields: t.Optional(t.Array(t.String())),
  }),
  updateWebhookBody: t.Object({ data: t.Optional(WebhookUpdateRequestSchema) }),
  updateWebhookResponse200: t.Object({ data: t.Optional(WebhookResponseSchema) }),
  deleteWebhookParams: t.Object({ webhook_gid: t.String() }),
  deleteWebhookQuery: t.Object({
    opt_pretty: t.Optional(t.Boolean()),
    opt_fields: t.Optional(t.Array(t.String())),
  }),
  deleteWebhookResponse200: t.Object({ data: t.Optional(EmptyResponseSchema) }),
} as const

export type WebhooksModel = {
  [k in keyof typeof WebhooksModel]: UnwrapSchema<(typeof WebhooksModel)[k]>
}
