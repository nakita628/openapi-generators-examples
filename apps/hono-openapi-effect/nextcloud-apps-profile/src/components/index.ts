import { Schema } from 'effect'

export const OCSMetaSchema = Schema.Struct({
  status: Schema.String,
  statuscode: Schema.Number.check(Schema.isInt()),
  message: Schema.optionalKey(Schema.String),
  totalitems: Schema.optionalKey(Schema.String),
  itemsperpage: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'OCSMeta' })

export type OCSMeta = Schema.Schema.Type<typeof OCSMetaSchema>

export const SharedResourceSchema = Schema.Struct({
  label: Schema.String,
  text: Schema.String,
  href: Schema.String,
  img: Schema.String,
  themedIcon: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: 'SharedResource' })

export type SharedResource = Schema.Schema.Type<typeof SharedResourceSchema>

export const BasicAuthSecurityScheme = { type: 'http', scheme: 'basic' }
export const BearerAuthSecurityScheme = { type: 'http', scheme: 'bearer' }
