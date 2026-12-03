import * as z from 'zod'

export const ResponseSchema = z
  .object({ data: z.object({}), success: z.boolean() })
  .meta({ ref: 'Response' })

export type Response = z.infer<typeof ResponseSchema>

export const AuthenticationTokenResponseSchema = z
  .intersection(ResponseSchema, z.object({ data: z.object({ token: z.string() }).exactOptional() }))
  .meta({ ref: 'AuthenticationTokenResponse' })

export type AuthenticationTokenResponse = z.infer<typeof AuthenticationTokenResponseSchema>
