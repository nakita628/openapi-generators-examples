import { t, type UnwrapSchema } from 'elysia'
import { PaginationMetaSimpleSchema, WebhookDeliverySchema } from '../../components/schemas'

export const WebhookDeliveriesModel = {
  getWebhookDeliveriesQuery: t.Object({
    'filter[status][eq]': t.Optional(
      t.UnionEnum(['delivered', 'failed'], { example: 'delivered', default: undefined }),
    ),
    'filter[webhook][contains]': t.Optional(t.String({ example: 'call.initiated' })),
    'filter[attempts][contains]': t.Optional(
      t.String({ example: 'https://fallback.example.com/webhooks' }),
    ),
    'filter[started_at][gte]': t.Optional(t.String({ example: '2019-03-29T11:10:00Z' })),
    'filter[started_at][lte]': t.Optional(t.String({ example: '2019-03-29T11:10:00Z' })),
    'filter[finished_at][gte]': t.Optional(t.String({ example: '2019-03-29T11:10:00Z' })),
    'filter[finished_at][lte]': t.Optional(t.String({ example: '2019-03-29T11:10:00Z' })),
    'page[number]': t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991, default: 1 })),
    'page[size]': t.Optional(t.Integer({ minimum: 1, maximum: 250, default: 20 })),
  }),
  getWebhookDeliveriesResponse200: t.Object({
    data: t.Optional(t.Array(WebhookDeliverySchema)),
    meta: t.Optional(PaginationMetaSimpleSchema),
  }),
  getWebhookDeliveryParams: t.Object({
    id: t.String({ format: 'uuid', example: 'C9C0797E-901D-4349-A33C-C2C8F31A92C2' }),
  }),
  getWebhookDeliveryResponse200: t.Object({ data: t.Optional(WebhookDeliverySchema) }),
} as const

export type WebhookDeliveriesModel = {
  [k in keyof typeof WebhookDeliveriesModel]: UnwrapSchema<(typeof WebhookDeliveriesModel)[k]>
}
