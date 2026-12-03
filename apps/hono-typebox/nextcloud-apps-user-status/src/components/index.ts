import { Type, type Static } from 'typebox'

export const CapabilitiesSchema = Type.Object({
  user_status: Type.Object({
    enabled: Type.Boolean(),
    restore: Type.Boolean(),
    supports_emoji: Type.Boolean(),
    supports_busy: Type.Boolean(),
  }),
})

export type Capabilities = Static<typeof CapabilitiesSchema>

export const ClearAtTimeTypeSchema = Type.Union([Type.Literal('day'), Type.Literal('week')])

export type ClearAtTimeType = Static<typeof ClearAtTimeTypeSchema>

export const ClearAtSchema = Type.Object({
  type: Type.Union([Type.Literal('period'), Type.Literal('end-of')]),
  time: Type.Union([Type.Integer(), ClearAtTimeTypeSchema]),
})

export type ClearAt = Static<typeof ClearAtSchema>

export const OCSMetaSchema = Type.Object({
  status: Type.String(),
  statuscode: Type.Integer(),
  message: Type.Optional(Type.String()),
  totalitems: Type.Optional(Type.String()),
  itemsperpage: Type.Optional(Type.String()),
})

export type OCSMeta = Static<typeof OCSMetaSchema>

export const PredefinedSchema = Type.Object({
  id: Type.String(),
  icon: Type.String(),
  message: Type.String(),
  clearAt: Type.Union([ClearAtSchema, Type.Null()]),
})

export type Predefined = Static<typeof PredefinedSchema>

export const TypeSchema = Type.Union([
  Type.Literal('online'),
  Type.Literal('away'),
  Type.Literal('dnd'),
  Type.Literal('busy'),
  Type.Literal('offline'),
  Type.Literal('invisible'),
])

export type TypeType = Static<typeof TypeSchema>

export const PublicSchema = Type.Object({
  userId: Type.String(),
  message: Type.Union([Type.String(), Type.Null()]),
  icon: Type.Union([Type.String(), Type.Null()]),
  clearAt: Type.Union([Type.Integer(), Type.Null()]),
  status: TypeSchema,
})

export type Public = Static<typeof PublicSchema>

export const PrivateSchema = Type.Intersect([
  PublicSchema,
  Type.Object({
    messageId: Type.Union([Type.String(), Type.Null()]),
    messageIsPredefined: Type.Boolean(),
    statusIsUserDefined: Type.Boolean(),
  }),
])

export type Private = Static<typeof PrivateSchema>

export const BasicAuthSecurityScheme = { type: 'http', scheme: 'basic' }
export const BearerAuthSecurityScheme = { type: 'http', scheme: 'bearer' }
