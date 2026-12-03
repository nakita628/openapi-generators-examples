import { Type, type Static } from 'typebox'

export const PetSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer()),
    name: Type.Optional(Type.String()),
    status: Type.Optional(
      Type.Union([Type.Literal('available'), Type.Literal('pending'), Type.Literal('sold')], {
        description: 'An enum with available options',
      }),
    ),
  },
  { ref: 'Pet' },
)

export type Pet = Static<typeof PetSchema>
