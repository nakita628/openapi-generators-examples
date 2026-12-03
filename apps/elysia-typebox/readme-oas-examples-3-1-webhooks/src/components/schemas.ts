import { t } from 'elysia'

export const PetSchema = t.Object({
  id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  name: t.String(),
  tag: t.Optional(t.String()),
})
