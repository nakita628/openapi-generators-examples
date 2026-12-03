import { t } from 'elysia'

export const CapabilitiesSchema = t.Object({
  user_status: t.Object({
    enabled: t.Boolean(),
    restore: t.Boolean(),
    supports_emoji: t.Boolean(),
    supports_busy: t.Boolean(),
  }),
})

export const ClearAtTimeTypeSchema = t.UnionEnum(['day', 'week'], { default: undefined })

export const ClearAtSchema = t.Object({
  type: t.UnionEnum(['period', 'end-of'], { default: undefined }),
  time: t.Union([t.Integer({ format: 'int64', maximum: 9007199254740991 }), ClearAtTimeTypeSchema]),
})

export const OCSMetaSchema = t.Object({
  status: t.String(),
  statuscode: t.Integer({ maximum: 9007199254740991 }),
  message: t.Optional(t.String()),
  totalitems: t.Optional(t.String()),
  itemsperpage: t.Optional(t.String()),
})

export const PredefinedSchema = t.Object({
  id: t.String(),
  icon: t.String(),
  message: t.String(),
  clearAt: t.Union([ClearAtSchema, t.Null()]),
})

export const TypeSchema = t.UnionEnum(['online', 'away', 'dnd', 'busy', 'offline', 'invisible'], {
  default: undefined,
})

export const PublicSchema = t.Object({
  userId: t.String(),
  message: t.Union([t.String(), t.Null()]),
  icon: t.Union([t.String(), t.Null()]),
  clearAt: t.Union([t.Integer({ format: 'int64', maximum: 9007199254740991 }), t.Null()]),
  status: TypeSchema,
})

export const PrivateSchema = t.Intersect([
  PublicSchema,
  t.Object({
    messageId: t.Union([t.String(), t.Null()]),
    messageIsPredefined: t.Boolean(),
    statusIsUserDefined: t.Boolean(),
  }),
])
