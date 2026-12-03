import { t } from 'elysia'

export const TagSchema = t.Object({
  id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  name: t.Optional(t.String()),
})

export const PetSchema = t.Object({
  id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  name: t.String({ example: 'doggie' }),
  photoUrls: t.Array(t.String()),
  tags: t.Optional(t.Array(TagSchema)),
  status: t.Optional(
    t.UnionEnum(['available', 'pending', 'sold'], {
      description: 'pet status in the store',
      default: undefined,
    }),
  ),
})
