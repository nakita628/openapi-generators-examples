import { t, type UnwrapSchema } from 'elysia'
import { InputAuthenticationTypeSchema, PasswordListInputSchema } from '../../components/schemas'

export const ActionModifyuserModel = {
  GET_ModifyUserQuery: t.Object({
    UserId: t.String({ pattern: '[a-zA-Z][a-zA-Z0-9\\-]*', minLength: 1 }),
    AccessString: t.Optional(t.String({ pattern: '.*\\S.*' })),
    AppendAccessString: t.Optional(t.String({ pattern: '.*\\S.*' })),
    Passwords: t.Optional(t.Array(t.String(), { minItems: 1 })),
    NoPasswordRequired: t.Optional(t.Boolean()),
    AuthenticationMode: t.Optional(
      t.ObjectString(
        {
          Type: t.Optional(t.Intersect([InputAuthenticationTypeSchema, t.Unknown()])),
          Passwords: t.Optional(t.Intersect([PasswordListInputSchema, t.Unknown()])),
        },
        { description: 'Specifies the authentication mode to use.' },
      ),
    ),
    Action: t.Literal('ModifyUser'),
    Version: t.Literal('2015-02-02'),
  }),
  GET_ModifyUserHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_ModifyUserQuery: t.Object({
    Action: t.Literal('ModifyUser'),
    Version: t.Literal('2015-02-02'),
  }),
  POST_ModifyUserHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionModifyuserModel = {
  [k in keyof typeof ActionModifyuserModel]: UnwrapSchema<(typeof ActionModifyuserModel)[k]>
}
