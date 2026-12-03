import { t } from 'elysia'

export const MessageSchema = t.Object({
  text: t.Optional(t.String()),
  time: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  userId: t.Optional(t.String()),
  userName: t.Optional(t.String()),
})

export const SessionInfoSchema = t.Object({
  authorID: t.Optional(t.String()),
  groupID: t.Optional(t.String()),
  id: t.Optional(t.String()),
  validUntil: t.Optional(t.Integer({ maximum: 9007199254740991 })),
})

export const UserInfoSchema = t.Object({
  colorId: t.Optional(t.String()),
  id: t.Optional(t.String()),
  name: t.Optional(t.String()),
  timestamp: t.Optional(t.Integer({ maximum: 9007199254740991 })),
})
