import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const TokenSchema = z.object({
  access_token: z.int32(),
  token_type: z.string(),
  expires_in: z.int32(),
})

export type Token = z.infer<typeof TokenSchema>

export const postAnythingHandler = defineHandler({
  form: z.object({
    client_id: z.string(),
    client_secret: z.string(),
    scope: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
  }),
  response: TokenSchema,
})
