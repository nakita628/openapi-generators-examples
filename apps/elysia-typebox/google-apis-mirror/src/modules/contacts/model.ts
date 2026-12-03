import { t, type UnwrapSchema } from 'elysia'

export const ContactsModel = {
  mirrorContactsListQuery: t.Object({
    alt: t.Optional(t.Literal('json', { default: 'json' })),
    fields: t.Optional(t.String()),
    key: t.Optional(t.String()),
    oauth_token: t.Optional(t.String()),
    prettyPrint: t.Optional(t.Boolean({ default: true })),
    quotaUser: t.Optional(t.String()),
    userIp: t.Optional(t.String()),
  }),
  mirrorContactsInsertQuery: t.Object({
    alt: t.Optional(t.Literal('json', { default: 'json' })),
    fields: t.Optional(t.String()),
    key: t.Optional(t.String()),
    oauth_token: t.Optional(t.String()),
    prettyPrint: t.Optional(t.Boolean({ default: true })),
    quotaUser: t.Optional(t.String()),
    userIp: t.Optional(t.String()),
  }),
  mirrorContactsGetParams: t.Object({ id: t.String() }),
  mirrorContactsGetQuery: t.Object({
    alt: t.Optional(t.Literal('json', { default: 'json' })),
    fields: t.Optional(t.String()),
    key: t.Optional(t.String()),
    oauth_token: t.Optional(t.String()),
    prettyPrint: t.Optional(t.Boolean({ default: true })),
    quotaUser: t.Optional(t.String()),
    userIp: t.Optional(t.String()),
  }),
  mirrorContactsUpdateParams: t.Object({ id: t.String() }),
  mirrorContactsUpdateQuery: t.Object({
    alt: t.Optional(t.Literal('json', { default: 'json' })),
    fields: t.Optional(t.String()),
    key: t.Optional(t.String()),
    oauth_token: t.Optional(t.String()),
    prettyPrint: t.Optional(t.Boolean({ default: true })),
    quotaUser: t.Optional(t.String()),
    userIp: t.Optional(t.String()),
  }),
  mirrorContactsDeleteParams: t.Object({ id: t.String() }),
  mirrorContactsDeleteQuery: t.Object({
    alt: t.Optional(t.Literal('json', { default: 'json' })),
    fields: t.Optional(t.String()),
    key: t.Optional(t.String()),
    oauth_token: t.Optional(t.String()),
    prettyPrint: t.Optional(t.Boolean({ default: true })),
    quotaUser: t.Optional(t.String()),
    userIp: t.Optional(t.String()),
  }),
  mirrorContactsPatchParams: t.Object({ id: t.String() }),
  mirrorContactsPatchQuery: t.Object({
    alt: t.Optional(t.Literal('json', { default: 'json' })),
    fields: t.Optional(t.String()),
    key: t.Optional(t.String()),
    oauth_token: t.Optional(t.String()),
    prettyPrint: t.Optional(t.Boolean({ default: true })),
    quotaUser: t.Optional(t.String()),
    userIp: t.Optional(t.String()),
  }),
} as const

export type ContactsModel = {
  [k in keyof typeof ContactsModel]: UnwrapSchema<(typeof ContactsModel)[k]>
}
