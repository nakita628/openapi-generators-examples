import { Type, type Static } from 'typebox'

export const PetSchema = Type.Object(
  {
    name: Type.Optional(Type.String()),
    petType: Type.Optional(Type.Union([Type.Literal('Cat'), Type.Literal('Dog')])),
  },
  { ref: 'pet' },
)

export type Pet = Static<typeof PetSchema>

export const PetsSchema = Type.Array(PetSchema, { ref: 'pets' })

export type Pets = Static<typeof PetsSchema>

export const TagSchema = Type.Object(
  { id: Type.Optional(Type.Integer()), name: Type.Optional(Type.String()) },
  { ref: 'tag' },
)

export type Tag = Static<typeof TagSchema>

export const TokenSchema = Type.Object(
  { access_token: Type.Integer(), token_type: Type.String(), expires_in: Type.Integer() },
  { ref: 'Token' },
)

export type Token = Static<typeof TokenSchema>

export const UserSchema = Type.Object(
  {
    id: Type.Optional(Type.Number()),
    email: Type.Optional(Type.String()),
    name: Type.Optional(Type.String()),
  },
  { ref: 'user' },
)

export type User = Static<typeof UserSchema>

export const UserExample = {
  value: { id: 12343354, email: 'test@example.com', name: 'Test user name' },
}
