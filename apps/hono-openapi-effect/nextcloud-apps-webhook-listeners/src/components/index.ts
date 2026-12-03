import { Schema } from 'effect'

export const OCSMetaSchema = Schema.Struct({
  status: Schema.String,
  statuscode: Schema.Number.check(Schema.isInt()),
  message: Schema.optionalKey(Schema.String),
  totalitems: Schema.optionalKey(Schema.String),
  itemsperpage: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'OCSMeta' })

export type OCSMeta = Schema.Schema.Type<typeof OCSMetaSchema>

export const WebhookInfoSchema = Schema.Struct({
  id: Schema.String,
  userId: Schema.String,
  httpMethod: Schema.String,
  uri: Schema.String,
  event: Schema.optionalKey(Schema.String),
  eventFilter: Schema.optionalKey(Schema.Record(Schema.String, Schema.Struct({}))),
  userIdFilter: Schema.optionalKey(Schema.String),
  headers: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
  authMethod: Schema.String,
  authData: Schema.optionalKey(Schema.Record(Schema.String, Schema.Struct({}))),
  tokenNeeded: Schema.optionalKey(
    Schema.NullOr(
      Schema.Struct({
        user_ids: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
        user_roles: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
      }),
    ),
  ),
}).annotate({ identifier: 'WebhookInfo' })

export type WebhookInfo = Schema.Schema.Type<typeof WebhookInfoSchema>

export const BasicAuthSecurityScheme = { type: 'http', scheme: 'basic' }
export const BearerAuthSecurityScheme = { type: 'http', scheme: 'bearer' }
