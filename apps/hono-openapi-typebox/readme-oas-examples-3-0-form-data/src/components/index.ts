import { Type, type Static } from 'typebox'

export const TokenSchema = Type.Object(
  { access_token: Type.Integer(), token_type: Type.String(), expires_in: Type.Integer() },
  { ref: 'Token' },
)

export type Token = Static<typeof TokenSchema>
