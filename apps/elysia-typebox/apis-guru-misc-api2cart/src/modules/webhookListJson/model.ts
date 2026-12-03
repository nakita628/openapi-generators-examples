import { t, type UnwrapSchema } from 'elysia'
import { WebhookSchema } from '../../components/schemas'

export const WebhookListJsonModel = {
  WebhookListQuery: t.Object({
    params: t.Optional(t.String({ default: 'id,entity,action,callback' })),
    start: t.Optional(t.Integer({ maximum: 9007199254740991, default: 0 })),
    count: t.Optional(t.Integer({ maximum: 9007199254740991, default: 10 })),
    entity: t.Optional(t.String()),
    action: t.Optional(t.String()),
    active: t.Optional(t.Boolean()),
    ids: t.Optional(t.String()),
  }),
  WebhookListResponse200: t.Object({
    result: t.Optional(t.Object({ webhook: t.Optional(t.Array(WebhookSchema)) })),
    return_code: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    return_message: t.Optional(t.String()),
  }),
} as const

export type WebhookListJsonModel = {
  [k in keyof typeof WebhookListJsonModel]: UnwrapSchema<(typeof WebhookListJsonModel)[k]>
}
