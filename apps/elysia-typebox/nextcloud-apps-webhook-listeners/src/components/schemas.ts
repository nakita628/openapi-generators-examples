import { t } from 'elysia'

export const OCSMetaSchema = t.Object({
  status: t.String(),
  statuscode: t.Integer({ maximum: 9007199254740991 }),
  message: t.Optional(t.String()),
  totalitems: t.Optional(t.String()),
  itemsperpage: t.Optional(t.String()),
})

export const WebhookInfoSchema = t.Object({
  id: t.String(),
  userId: t.String(),
  httpMethod: t.String(),
  uri: t.String(),
  event: t.Optional(t.String()),
  eventFilter: t.Optional(t.Record(t.String(), t.Object({}))),
  userIdFilter: t.Optional(t.String()),
  headers: t.Optional(t.Record(t.String(), t.String())),
  authMethod: t.String(),
  authData: t.Optional(t.Record(t.String(), t.Object({}))),
  tokenNeeded: t.Optional(
    t.Union([
      t.Object({
        user_ids: t.Optional(t.Record(t.String(), t.String())),
        user_roles: t.Optional(t.Record(t.String(), t.String())),
      }),
      t.Null(),
    ]),
  ),
})
