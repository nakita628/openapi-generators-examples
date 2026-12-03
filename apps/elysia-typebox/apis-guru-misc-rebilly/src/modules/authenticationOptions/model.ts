import { t, type UnwrapSchema } from 'elysia'
import { AuthenticationOptionsSchema } from '../../components/schemas'

export const AuthenticationOptionsModel = {
  GetAuthenticationOptionHeaders: t.Object({
    'organization-id': t.Optional(
      t.String({
        maxLength: 50,
        example: '4f6cf35x-2c4y-483z-a0a9-158621f77a21',
        description: 'The resource ID. Defaults to UUID v4.',
      }),
    ),
  }),
  GetAuthenticationOptionResponse200: t.Array(AuthenticationOptionsSchema),
  PutAuthenticationOptionHeaders: t.Object({
    'organization-id': t.Optional(
      t.String({
        maxLength: 50,
        example: '4f6cf35x-2c4y-483z-a0a9-158621f77a21',
        description: 'The resource ID. Defaults to UUID v4.',
      }),
    ),
  }),
} as const

export type AuthenticationOptionsModel = {
  [k in keyof typeof AuthenticationOptionsModel]: UnwrapSchema<
    (typeof AuthenticationOptionsModel)[k]
  >
}
