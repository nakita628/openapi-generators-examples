import { t, type UnwrapSchema } from 'elysia'
import {
  InputAuthenticationTypeSchema,
  PasswordListInputSchema,
  TagSchema,
} from '../../components/schemas'

export const ActionCreateuserModel = {
  GET_CreateUserQuery: t.Object({
    UserId: t.String({ pattern: '[a-zA-Z][a-zA-Z0-9\\-]*', minLength: 1 }),
    UserName: t.String({ minLength: 1 }),
    Engine: t.String({ pattern: '[a-zA-Z]*' }),
    Passwords: t.Optional(t.Array(t.String(), { minItems: 1 })),
    AccessString: t.String({ pattern: '.*\\S.*' }),
    NoPasswordRequired: t.Optional(t.Boolean()),
    Tags: t.Optional(t.Array(t.Intersect([TagSchema, t.Unknown()]))),
    AuthenticationMode: t.Optional(
      t.ObjectString(
        {
          Type: t.Optional(t.Intersect([InputAuthenticationTypeSchema, t.Unknown()])),
          Passwords: t.Optional(t.Intersect([PasswordListInputSchema, t.Unknown()])),
        },
        { description: 'Specifies the authentication mode to use.' },
      ),
    ),
    Action: t.Literal('CreateUser'),
    Version: t.Literal('2015-02-02'),
  }),
  GET_CreateUserHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_CreateUserQuery: t.Object({
    Action: t.Literal('CreateUser'),
    Version: t.Literal('2015-02-02'),
  }),
  POST_CreateUserHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionCreateuserModel = {
  [k in keyof typeof ActionCreateuserModel]: UnwrapSchema<(typeof ActionCreateuserModel)[k]>
}
