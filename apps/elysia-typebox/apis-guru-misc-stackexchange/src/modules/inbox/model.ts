import { t, type UnwrapSchema } from 'elysia'

export const InboxModel = {
  getInboxQuery: t.Object({
    pagesize: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    filter: t.Optional(t.String()),
    callback: t.Optional(t.String()),
  }),
  getInboxUnreadQuery: t.Object({
    pagesize: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    filter: t.Optional(t.String()),
    callback: t.Optional(t.String()),
    since: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
} as const

export type InboxModel = { [k in keyof typeof InboxModel]: UnwrapSchema<(typeof InboxModel)[k]> }
