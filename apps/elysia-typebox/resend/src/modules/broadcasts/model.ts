import { t, type UnwrapSchema } from 'elysia'

export const BroadcastsModel = {
  broadcastsListQuery: t.Object({
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 100 })),
    after: t.Optional(t.String()),
    before: t.Optional(t.String()),
  }),
  broadcastsGetParams: t.Object({ id: t.String() }),
  broadcastsRemoveParams: t.Object({ id: t.String() }),
  broadcastsUpdateParams: t.Object({ id: t.String() }),
  broadcastsSendParams: t.Object({ id: t.String() }),
  broadcastsCancelParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  broadcastsDuplicateParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  broadcastsRecipientsParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  broadcastsRecipientsQuery: t.Object({
    type: t.UnionEnum(
      [
        'sent',
        'delivered',
        'opened',
        'clicked',
        'bounced',
        'complained',
        'unsubscribed',
        'suppressed',
      ],
      { default: undefined },
    ),
    email: t.Optional(t.String()),
    bounce_type: t.Optional(
      t.UnionEnum(['permanent', 'transient', 'undetermined'], { default: undefined }),
    ),
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 100 })),
    after: t.Optional(t.String()),
    before: t.Optional(t.String()),
  }),
  broadcastsListClickedLinksParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  broadcastsListClickedLinksQuery: t.Object({
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 100 })),
    after: t.Optional(t.String()),
    before: t.Optional(t.String()),
  }),
} as const

export type BroadcastsModel = {
  [k in keyof typeof BroadcastsModel]: UnwrapSchema<(typeof BroadcastsModel)[k]>
}
