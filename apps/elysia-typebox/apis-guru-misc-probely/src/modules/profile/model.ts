import { t, type UnwrapSchema } from 'elysia'
import { PasswordSchema } from '../../components/schemas'

export const ProfileModel = {
  getProfileQuery: t.Object({
    page: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1 })),
    length: t.Optional(t.Integer({ maximum: 9007199254740991, default: 10 })),
    ordering: t.Optional(t.String({ example: '-changed' })),
    search: t.Optional(t.String()),
  }),
  postProfileChange_passwordBody: t.Object({
    confpassword: t.Intersect([t.Unknown(), PasswordSchema]),
    current_password: t.Intersect([t.Unknown(), PasswordSchema]),
    password: t.Intersect([t.Unknown(), PasswordSchema]),
  }),
  postProfileChange_passwordResponse200: t.Object({
    message: t.Optional(t.String({ description: 'Message' })),
  }),
  postProfileChange_passwordResponse400: t.Object({
    '<field name>': t.Optional(t.Array(t.String({ description: 'Error message' }))),
    non_field_errors: t.Optional(t.Array(t.String({ description: 'Error message' }))),
  }),
  postProfileChange_passwordResponse401: t.Object(
    { detail: t.Optional(t.String()) },
    { example: { detail: 'Authentication credentials were not provided.' } },
  ),
} as const

export type ProfileModel = {
  [k in keyof typeof ProfileModel]: UnwrapSchema<(typeof ProfileModel)[k]>
}
