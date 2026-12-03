import { t } from 'elysia'

export const PetSchema = t.Object({
  id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  name: t.Optional(t.String()),
  status: t.Optional(
    t.UnionEnum(['available', 'pending', 'sold'], {
      description: 'An enum with available options',
      default: undefined,
    }),
  ),
})
