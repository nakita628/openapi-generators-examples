import { t, type UnwrapSchema } from 'elysia'

export const WebhookEndpointsModel = {
  findAllWebhookEndpointsQuery: t.Object({
    page: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1 })),
    per_page: t.Optional(t.Integer({ maximum: 9007199254740991, example: 20 })),
  }),
  findWebhookEndpointParams: t.Object({
    lago_id: t.String({ format: 'uuid', example: '1a901a90-1a90-1a90-1a90-1a901a901a90' }),
  }),
  updateWebhookEndpointParams: t.Object({
    lago_id: t.String({ format: 'uuid', example: '1a901a90-1a90-1a90-1a90-1a901a901a90' }),
  }),
  destroyWebhookEndpointParams: t.Object({
    lago_id: t.String({ format: 'uuid', example: '1a901a90-1a90-1a90-1a90-1a901a901a90' }),
  }),
} as const

export type WebhookEndpointsModel = {
  [k in keyof typeof WebhookEndpointsModel]: UnwrapSchema<(typeof WebhookEndpointsModel)[k]>
}
