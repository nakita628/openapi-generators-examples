import { Type, type Static } from 'typebox'

export const NewPetSchema = Type.Object(
  { name: Type.String(), tag: Type.Optional(Type.String()) },
  { ref: 'NewPet' },
)

export type NewPet = Static<typeof NewPetSchema>

export const PetSchema = Type.Intersect([NewPetSchema, Type.Object({ id: Type.Integer() })], {
  ref: 'Pet',
})

export type Pet = Static<typeof PetSchema>

export const ErrorSchema = Type.Object(
  { code: Type.Integer(), message: Type.String() },
  { ref: 'Error' },
)

export type Error = Static<typeof ErrorSchema>
