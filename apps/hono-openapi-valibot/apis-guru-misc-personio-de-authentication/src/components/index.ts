import * as v from 'valibot'

export const ResponseSchema = v.pipe(
  v.object({ data: v.object({}), success: v.boolean() }),
  v.metadata({ ref: 'Response' }),
)

export type Response = v.InferOutput<typeof ResponseSchema>

export const AuthenticationTokenResponseSchema = v.pipe(
  v.intersect([ResponseSchema, v.partial(v.object({ data: v.object({ token: v.string() }) }))]),
  v.metadata({ ref: 'AuthenticationTokenResponse' }),
)

export type AuthenticationTokenResponse = v.InferOutput<typeof AuthenticationTokenResponseSchema>
