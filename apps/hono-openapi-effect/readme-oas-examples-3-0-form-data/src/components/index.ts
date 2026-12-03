import { Schema } from 'effect'

export const TokenSchema = Schema.Struct({
  access_token: Schema.Number.check(Schema.isInt32()),
  token_type: Schema.String,
  expires_in: Schema.Number.check(Schema.isInt32()),
}).annotate({ identifier: 'Token' })

export type Token = Schema.Schema.Type<typeof TokenSchema>
