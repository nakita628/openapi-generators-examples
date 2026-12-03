import * as z from 'zod'

export const TokenSchema = z
  .object({ access_token: z.int32(), token_type: z.string(), expires_in: z.int32() })
  .meta({ ref: 'Token' })

export type Token = z.infer<typeof TokenSchema>
