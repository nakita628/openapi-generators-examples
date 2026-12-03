import { t, type UnwrapSchema } from 'elysia'
import { WebhookTriggersSchema } from '../../components/schemas'

export const WebhooksModel = {
  getWehooksListQuery: t.Object({
    include: t.Optional(t.String()),
    offset: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991 })),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991, example: 100 })),
  }),
  getWehooksListHeaders: t.Object({ 'ev-api-key': t.String(), 'ev-access-token': t.String() }),
  addWebhookHeaders: t.Object({ 'ev-api-key': t.String(), 'ev-access-token': t.String() }),
  addWebhookBody: t.Object(
    {
      endpointUrl: t.String({
        format: 'uri',
        example: 'https://example.com/webhook',
        description: 'The endpoint is where the webhook request will be sent.',
      }),
      resource: t.Optional(
        t.String({
          example: '/uploads-folder',
          description: 'Resource identifier for the top folder this webhook is associated with',
        }),
      ),
      responseVersion: t.Optional(
        t.UnionEnum(['v1', 'v2'], {
          example: 'v2',
          description:
            'What version of webhook request should be sent to the endpoint URL when messages are sent',
          default: undefined,
        }),
      ),
      triggers: t.Optional(WebhookTriggersSchema),
    },
    { title: 'AddWebhookRequestBody' },
  ),
  regenerateWebhookTokenParams: t.Object({ id: t.String() }),
  regenerateWebhookTokenHeaders: t.Object({
    'ev-api-key': t.String(),
    'ev-access-token': t.String(),
  }),
  resendWebhookActivityEntryParams: t.Object({ activityId: t.String() }),
  resendWebhookActivityEntryHeaders: t.Object({
    'ev-api-key': t.String(),
    'ev-access-token': t.String(),
  }),
  getWebhookByIdParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
  getWebhookByIdQuery: t.Object({ include: t.Optional(t.String()) }),
  getWebhookByIdHeaders: t.Object({ 'ev-api-key': t.String(), 'ev-access-token': t.String() }),
  deleteWebhookParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
  deleteWebhookHeaders: t.Object({ 'ev-api-key': t.String(), 'ev-access-token': t.String() }),
  updateWebhookParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
  updateWebhookHeaders: t.Object({ 'ev-api-key': t.String(), 'ev-access-token': t.String() }),
  updateWebhookBody: t.Object(
    {
      endpointUrl: t.Optional(
        t.String({
          format: 'uri',
          example: 'https://example.com/new-endpoint',
          description: 'New endpoint URL to use for the webhook configuration',
        }),
      ),
      resource: t.Optional(
        t.String({
          example: '/newfolder',
          description: 'Resource identifier of the top folder watched by this webhook.',
        }),
      ),
      responseVersion: t.Optional(
        t.UnionEnum(['v2', 'v1'], {
          example: 'v1',
          description: 'Version of the webhooks message to send to the endpoint',
          default: undefined,
        }),
      ),
      triggers: t.Optional(WebhookTriggersSchema),
    },
    { title: 'UpdateWebhookRequestBody', description: '' },
  ),
} as const

export type WebhooksModel = {
  [k in keyof typeof WebhooksModel]: UnwrapSchema<(typeof WebhooksModel)[k]>
}
