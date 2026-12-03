import { t, type UnwrapSchema } from 'elysia'

export const AuthenticationModel = {
  testAuthenticationResponse200: t.Object(
    { status: t.Literal('success') },
    { title: 'authentication_success_response' },
  ),
} as const

export type AuthenticationModel = {
  [k in keyof typeof AuthenticationModel]: UnwrapSchema<(typeof AuthenticationModel)[k]>
}
