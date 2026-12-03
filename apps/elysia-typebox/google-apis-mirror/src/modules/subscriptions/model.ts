import { t, type UnwrapSchema } from 'elysia'

export const SubscriptionsModel = {
  mirrorSubscriptionsListQuery: t.Object({
    alt: t.Optional(t.Literal('json', { default: 'json' })),
    fields: t.Optional(t.String()),
    key: t.Optional(t.String()),
    oauth_token: t.Optional(t.String()),
    prettyPrint: t.Optional(t.Boolean({ default: true })),
    quotaUser: t.Optional(t.String()),
    userIp: t.Optional(t.String()),
  }),
  mirrorSubscriptionsInsertQuery: t.Object({
    alt: t.Optional(t.Literal('json', { default: 'json' })),
    fields: t.Optional(t.String()),
    key: t.Optional(t.String()),
    oauth_token: t.Optional(t.String()),
    prettyPrint: t.Optional(t.Boolean({ default: true })),
    quotaUser: t.Optional(t.String()),
    userIp: t.Optional(t.String()),
  }),
  mirrorSubscriptionsUpdateParams: t.Object({ id: t.String() }),
  mirrorSubscriptionsUpdateQuery: t.Object({
    alt: t.Optional(t.Literal('json', { default: 'json' })),
    fields: t.Optional(t.String()),
    key: t.Optional(t.String()),
    oauth_token: t.Optional(t.String()),
    prettyPrint: t.Optional(t.Boolean({ default: true })),
    quotaUser: t.Optional(t.String()),
    userIp: t.Optional(t.String()),
  }),
  mirrorSubscriptionsDeleteParams: t.Object({ id: t.String() }),
  mirrorSubscriptionsDeleteQuery: t.Object({
    alt: t.Optional(t.Literal('json', { default: 'json' })),
    fields: t.Optional(t.String()),
    key: t.Optional(t.String()),
    oauth_token: t.Optional(t.String()),
    prettyPrint: t.Optional(t.Boolean({ default: true })),
    quotaUser: t.Optional(t.String()),
    userIp: t.Optional(t.String()),
  }),
} as const

export type SubscriptionsModel = {
  [k in keyof typeof SubscriptionsModel]: UnwrapSchema<(typeof SubscriptionsModel)[k]>
}
