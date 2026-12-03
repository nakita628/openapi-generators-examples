import { Type, type Static } from 'typebox'

export const OCSMetaSchema = Type.Object(
  {
    status: Type.String(),
    statuscode: Type.Integer(),
    message: Type.Optional(Type.String()),
    totalitems: Type.Optional(Type.String()),
    itemsperpage: Type.Optional(Type.String()),
  },
  { ref: 'OCSMeta' },
)

export type OCSMeta = Static<typeof OCSMetaSchema>

export const WebhookInfoSchema = Type.Object(
  {
    id: Type.String(),
    userId: Type.String(),
    httpMethod: Type.String(),
    uri: Type.String(),
    event: Type.Optional(Type.String()),
    eventFilter: Type.Optional(Type.Record(Type.String(), Type.Object({}))),
    userIdFilter: Type.Optional(Type.String()),
    headers: Type.Optional(Type.Record(Type.String(), Type.String())),
    authMethod: Type.String(),
    authData: Type.Optional(Type.Record(Type.String(), Type.Object({}))),
    tokenNeeded: Type.Optional(
      Type.Union([
        Type.Object({
          user_ids: Type.Optional(Type.Record(Type.String(), Type.String())),
          user_roles: Type.Optional(Type.Record(Type.String(), Type.String())),
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'WebhookInfo' },
)

export type WebhookInfo = Static<typeof WebhookInfoSchema>

export const BasicAuthSecurityScheme = { type: 'http', scheme: 'basic' }
export const BearerAuthSecurityScheme = { type: 'http', scheme: 'bearer' }
