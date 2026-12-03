import { Type, type Static } from 'typebox'

export const NewPetSchema = Type.Object({ name: Type.String(), tag: Type.Optional(Type.String()) })

export type NewPet = Static<typeof NewPetSchema>

export const PetSchema = Type.Intersect([NewPetSchema, Type.Object({ id: Type.Integer() })])

export type Pet = Static<typeof PetSchema>

export const ErrorSchema = Type.Object({ code: Type.Integer(), message: Type.String() })

export type Error = Static<typeof ErrorSchema>
