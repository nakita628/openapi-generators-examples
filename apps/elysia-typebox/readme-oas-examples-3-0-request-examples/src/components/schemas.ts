import { t } from 'elysia'

export const PetSchema = t.Object({
  name: t.Optional(t.String()),
  petType: t.Optional(t.UnionEnum(['Cat', 'Dog'], { default: undefined })),
})

export const PetsSchema = t.Array(PetSchema)

export const TagSchema = t.Object({
  id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  name: t.Optional(t.String()),
})

export const TokenSchema = t.Object(
  {
    access_token: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    token_type: t.String(),
    expires_in: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  },
  { title: 'Token' },
)

export const UserSchema = t.Object({
  id: t.Optional(t.Number()),
  email: t.Optional(t.String()),
  name: t.Optional(t.String()),
})
