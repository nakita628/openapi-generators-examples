import { Type, type Static } from 'typebox'

export const StringEnumSchema = Type.Union(
  [Type.Literal('available'), Type.Literal('pending'), Type.Literal('sold')],
  { ref: 'string_enum' },
)

export type StringEnum = Static<typeof StringEnumSchema>

export const CircularSchema = Type.Cyclic(
  {
    CircularSchema: Type.Object({
      string: Type.Optional(Type.String()),
      children: Type.Optional(Type.Array(Type.Ref('CircularSchema'))),
    }),
  },
  'CircularSchema',
  { ref: 'Circular' },
)

export type Circular = Static<typeof CircularSchema>
