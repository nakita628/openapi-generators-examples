import { t } from 'elysia'

export const NodeSchema = t.Recursive((Self) => t.Object({ children: t.Optional(t.Array(Self)) }))

export const PetSchema = t.Object({
  id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  name: t.String({ example: 'doggie' }),
  name2: t.Optional(t.String({ example: 'doggie' })),
  name3: t.Optional(t.String({ example: 'doggie' })),
  name4: t.Optional(t.String({ example: 'doggie' })),
  name5: t.Optional(t.String({ example: 'doggie' })),
  name6: t.Optional(t.String({ example: 'doggie' })),
  name7: t.Optional(t.String({ example: 'doggie' })),
  name8: t.Optional(t.String({ example: 'doggie' })),
  name9: t.Optional(t.String({ example: 'doggie' })),
  name10: t.Optional(t.String({ example: 'doggie' })),
  name11: t.Optional(t.String({ example: 'doggie' })),
  name12: t.Optional(t.String({ example: 'doggie' })),
  name13: t.Optional(t.String({ example: 'doggie' })),
  name14: t.Optional(t.String({ example: 'doggie' })),
  name15: t.Optional(t.String({ example: 'doggie' })),
  name16: t.Optional(t.String({ example: 'doggie' })),
  name17: t.Optional(t.String({ example: 'doggie' })),
  name18: t.Optional(t.String({ example: 'doggie' })),
  name19: t.Optional(t.String({ example: 'doggie' })),
  photoUrls: t.Array(t.String()),
  status: t.Optional(
    t.UnionEnum(['available', 'pending', 'sold'], {
      description: 'pet status in the store',
      default: undefined,
    }),
  ),
})

export const ObjectSchema = t.Object({
  primitive: t.Optional(t.String({ title: 'primitive title' })),
  'read-only': t.ReadonlyOptional(t.String({ readOnly: true })),
  'write-only': t.Optional(t.String({ writeOnly: true })),
  object: t.Optional(t.Object({ primitive: t.Optional(t.Boolean()) })),
  array: t.Optional(t.Array(t.Object({ primitive: t.Optional(t.Boolean()) }))),
  pets: t.Optional(t.Array(PetSchema)),
})
