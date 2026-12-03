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

export const SharedResourceSchema = Type.Object(
  {
    label: Type.String(),
    text: Type.String(),
    href: Type.String(),
    img: Type.String(),
    themedIcon: Type.Optional(Type.Boolean()),
  },
  { ref: 'SharedResource' },
)

export type SharedResource = Static<typeof SharedResourceSchema>

export const BasicAuthSecurityScheme = { type: 'http', scheme: 'basic' }
export const BearerAuthSecurityScheme = { type: 'http', scheme: 'bearer' }
