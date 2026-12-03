import { Type, type Static } from 'typebox'

export const ErrorSchema = Type.Object({ code: Type.Integer(), message: Type.String() })

export type Error = Static<typeof ErrorSchema>

export const PetSchema = Type.Object({
  id: Type.Integer(),
  name: Type.String(),
  tag: Type.Optional(Type.String()),
})

export type Pet = Static<typeof PetSchema>

export const PetsSchema = Type.Array(PetSchema)

export type Pets = Static<typeof PetsSchema>

export const AppKeySecurityScheme = { in: 'header', name: 'X-VTEX-API-AppKey', type: 'apiKey' }
export const AppTokenSecurityScheme = { in: 'header', name: 'X-VTEX-API-AppToken', type: 'apiKey' }
