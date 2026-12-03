import * as v from 'valibot'

export const TokenSchema = v.object({
  access_token: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  token_type: v.string(),
  expires_in: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
})

export type Token = v.InferOutput<typeof TokenSchema>
