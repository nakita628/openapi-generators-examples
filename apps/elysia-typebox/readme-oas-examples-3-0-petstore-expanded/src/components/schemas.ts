import { t } from 'elysia'

export const NewPetSchema = t.Object({ name: t.String(), tag: t.Optional(t.String()) })

export const PetSchema = t.Intersect([
  NewPetSchema,
  t.Object({ id: t.Integer({ format: 'int64', maximum: 9007199254740991 }) }),
])

export const ErrorSchema = t.Object({
  code: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  message: t.String(),
})
