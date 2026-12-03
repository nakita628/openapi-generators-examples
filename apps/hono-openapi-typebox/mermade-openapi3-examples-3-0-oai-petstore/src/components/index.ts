import { Type, type Static } from 'typebox'

export const PetSchema = Type.Object(
  { id: Type.Integer(), name: Type.String(), tag: Type.Optional(Type.String()) },
  { ref: 'Pet' },
)

export type Pet = Static<typeof PetSchema>

export const PetsSchema = Type.Array(PetSchema, { ref: 'Pets' })

export type Pets = Static<typeof PetsSchema>

export const ErrorSchema = Type.Object(
  { code: Type.Integer(), message: Type.String() },
  { ref: 'Error' },
)

export type Error = Static<typeof ErrorSchema>
