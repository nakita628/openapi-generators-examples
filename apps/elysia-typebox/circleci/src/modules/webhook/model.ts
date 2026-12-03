import { t, type UnwrapSchema } from 'elysia'

export const WebhookModel = {
  getWebhooksQuery: t.Object({
    'scope-id': t.String({ format: 'uuid' }),
    'scope-type': t.Literal('project'),
    'is-enabled': t.Optional(t.Boolean()),
  }),
  getWebhooksResponse400: t.Object(
    { message: t.Optional(t.String({ default: 'Unexpected request body provided.' })) },
    { additionalProperties: false },
  ),
  getWebhooksResponse404: t.Object(
    { message: t.Optional(t.String()) },
    { additionalProperties: false },
  ),
  getWebhooksResponse500: t.Object(
    { message: t.Optional(t.String({ default: 'Internal server error.' })) },
    { additionalProperties: false },
  ),
  createWebhookResponse400: t.Object(
    { message: t.Optional(t.String({ default: 'Unexpected request body provided.' })) },
    { additionalProperties: false },
  ),
  createWebhookResponse404: t.Object(
    { message: t.Optional(t.String()) },
    { additionalProperties: false },
  ),
  createWebhookResponse500: t.Object(
    { message: t.Optional(t.String({ default: 'Internal server error.' })) },
    { additionalProperties: false },
  ),
  getWebhookByIdParams: t.Object({ webhook_id: t.String({ format: 'uuid' }) }),
  getWebhookByIdResponse400: t.Object(
    { message: t.Optional(t.String({ default: 'Unexpected request body provided.' })) },
    { additionalProperties: false },
  ),
  getWebhookByIdResponse401: t.Object(
    { message: t.Optional(t.String()) },
    { additionalProperties: false },
  ),
  getWebhookByIdResponse404: t.Object(
    { message: t.Optional(t.String()) },
    { additionalProperties: false },
  ),
  getWebhookByIdResponse500: t.Object(
    { message: t.Optional(t.String({ default: 'Internal server error.' })) },
    { additionalProperties: false },
  ),
  updateWebhookParams: t.Object({ webhook_id: t.String({ format: 'uuid' }) }),
  updateWebhookResponse400: t.Object(
    { message: t.Optional(t.String({ default: 'Unexpected request body provided.' })) },
    { additionalProperties: false },
  ),
  updateWebhookResponse401: t.Object(
    { message: t.Optional(t.String()) },
    { additionalProperties: false },
  ),
  updateWebhookResponse404: t.Object(
    { message: t.Optional(t.String()) },
    { additionalProperties: false },
  ),
  updateWebhookResponse500: t.Object(
    { message: t.Optional(t.String({ default: 'Internal server error.' })) },
    { additionalProperties: false },
  ),
  deleteWebhookParams: t.Object({ webhook_id: t.String({ format: 'uuid' }) }),
  deleteWebhookResponse400: t.Object(
    { message: t.Optional(t.String({ default: 'Unexpected request body provided.' })) },
    { additionalProperties: false },
  ),
  deleteWebhookResponse401: t.Object(
    { message: t.Optional(t.String()) },
    { additionalProperties: false },
  ),
  deleteWebhookResponse404: t.Object(
    { message: t.Optional(t.String()) },
    { additionalProperties: false },
  ),
  deleteWebhookResponse500: t.Object(
    { message: t.Optional(t.String({ default: 'Internal server error.' })) },
    { additionalProperties: false },
  ),
} as const

export type WebhookModel = {
  [k in keyof typeof WebhookModel]: UnwrapSchema<(typeof WebhookModel)[k]>
}
