import { Type, type Static } from 'typebox'

export const NodeSchema = Type.Cyclic(
  {
    NodeSchema: Type.Object({ children: Type.Optional(Type.Array(Type.Ref('NodeSchema'))) }),
  },
  'NodeSchema',
  { ref: 'Node' },
)

export type Node = Static<typeof NodeSchema>

export const PetSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer()),
    name: Type.String({ examples: ['doggie'] }),
    name2: Type.Optional(Type.String({ examples: ['doggie'] })),
    name3: Type.Optional(Type.String({ examples: ['doggie'] })),
    name4: Type.Optional(Type.String({ examples: ['doggie'] })),
    name5: Type.Optional(Type.String({ examples: ['doggie'] })),
    name6: Type.Optional(Type.String({ examples: ['doggie'] })),
    name7: Type.Optional(Type.String({ examples: ['doggie'] })),
    name8: Type.Optional(Type.String({ examples: ['doggie'] })),
    name9: Type.Optional(Type.String({ examples: ['doggie'] })),
    name10: Type.Optional(Type.String({ examples: ['doggie'] })),
    name11: Type.Optional(Type.String({ examples: ['doggie'] })),
    name12: Type.Optional(Type.String({ examples: ['doggie'] })),
    name13: Type.Optional(Type.String({ examples: ['doggie'] })),
    name14: Type.Optional(Type.String({ examples: ['doggie'] })),
    name15: Type.Optional(Type.String({ examples: ['doggie'] })),
    name16: Type.Optional(Type.String({ examples: ['doggie'] })),
    name17: Type.Optional(Type.String({ examples: ['doggie'] })),
    name18: Type.Optional(Type.String({ examples: ['doggie'] })),
    name19: Type.Optional(Type.String({ examples: ['doggie'] })),
    photoUrls: Type.Array(Type.String()),
    status: Type.Optional(
      Type.Union([Type.Literal('available'), Type.Literal('pending'), Type.Literal('sold')], {
        description: 'pet status in the store',
      }),
    ),
  },
  { ref: 'Pet' },
)

export type Pet = Static<typeof PetSchema>

export const ObjectSchema = Type.Object(
  {
    primitive: Type.Optional(Type.String()),
    'read-only': Type.Optional(Type.String({ readOnly: true })),
    'write-only': Type.Optional(Type.String({ writeOnly: true })),
    object: Type.Optional(Type.Object({ primitive: Type.Optional(Type.Boolean()) })),
    array: Type.Optional(Type.Array(Type.Object({ primitive: Type.Optional(Type.Boolean()) }))),
    pets: Type.Optional(Type.Array(PetSchema)),
  },
  { ref: 'Object' },
)

export type Object = Static<typeof ObjectSchema>
