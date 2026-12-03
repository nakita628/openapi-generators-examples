import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const ResponseSchema = type({ data: type({}), success: 'boolean' }).configure({
  ref: 'Response',
})

export type Response = typeof ResponseSchema.infer

export const AuthenticationTokenResponseSchema = type(ResponseSchema)
  .and(type({ 'data?': type({ token: 'string' }) }))
  .configure({ ref: 'AuthenticationTokenResponse' })

export type AuthenticationTokenResponse = typeof AuthenticationTokenResponseSchema.infer
