import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const TokenSchema = type({
  access_token: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  token_type: 'string',
  expires_in: 'number.integer >= -2147483648 & number.integer <= 2147483647',
}).configure({ ref: 'Token' })

export type Token = typeof TokenSchema.infer
