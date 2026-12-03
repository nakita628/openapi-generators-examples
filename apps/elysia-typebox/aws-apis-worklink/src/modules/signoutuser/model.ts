import { t, type UnwrapSchema } from 'elysia'

export const SignoutuserModel = {
  SignOutUserHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  SignOutUserBody: t.Object({
    FleetArn: t.String({ minLength: 20, maxLength: 2048, description: 'The ARN of the fleet.' }),
    Username: t.String({ minLength: 1, maxLength: 256, description: 'The name of the user.' }),
  }),
} as const

export type SignoutuserModel = {
  [k in keyof typeof SignoutuserModel]: UnwrapSchema<(typeof SignoutuserModel)[k]>
}
