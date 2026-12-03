import { t, type UnwrapSchema } from 'elysia'

export const WebhooksModel = {
  webhooksListQuery: t.Object({
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    after: t.Optional(t.String({ format: 'uuid' })),
    before: t.Optional(t.String({ format: 'uuid' })),
  }),
  webhooksGetParams: t.Object({ webhook_id: t.String({ format: 'uuid' }) }),
  webhooksRemoveParams: t.Object({ webhook_id: t.String({ format: 'uuid' }) }),
  webhooksUpdateParams: t.Object({ webhook_id: t.String({ format: 'uuid' }) }),
  webhooksRotateSigningSecretParams: t.Object({ webhook_id: t.String({ format: 'uuid' }) }),
  webhooksListEventsParams: t.Object({ webhook_id: t.String({ format: 'uuid' }) }),
  webhooksListEventsQuery: t.Object({
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 100 })),
    after: t.Optional(t.String()),
  }),
  webhooksGetEventParams: t.Object({
    webhook_id: t.String({ format: 'uuid' }),
    event_id: t.String(),
  }),
  webhooksReplayEventParams: t.Object({
    webhook_id: t.String({ format: 'uuid' }),
    event_id: t.String(),
  }),
  webhooksListEventAttemptsParams: t.Object({
    webhook_id: t.String({ format: 'uuid' }),
    event_id: t.String(),
  }),
  webhooksListEventAttemptsQuery: t.Object({
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 100 })),
    after: t.Optional(t.String()),
  }),
} as const

export type WebhooksModel = {
  [k in keyof typeof WebhooksModel]: UnwrapSchema<(typeof WebhooksModel)[k]>
}
