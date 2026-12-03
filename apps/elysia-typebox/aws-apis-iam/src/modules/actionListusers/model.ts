import { t, type UnwrapSchema } from 'elysia'

export const ActionListusersModel = {
  GET_ListUsersQuery: t.Object({
    PathPrefix: t.Optional(
      t.String({ pattern: '\\u002F[\\u0021-\\u007F]*', minLength: 1, maxLength: 512 }),
    ),
    Marker: t.Optional(t.String({ pattern: '[\\u0020-\\u00FF]+', minLength: 1, maxLength: 320 })),
    MaxItems: t.Optional(t.Integer({ minimum: 1, maximum: 1000 })),
    Action: t.Literal('ListUsers'),
    Version: t.Literal('2010-05-08'),
  }),
  GET_ListUsersHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_ListUsersQuery: t.Object({
    MaxItems: t.Optional(t.String()),
    Marker: t.Optional(t.String()),
    Action: t.Literal('ListUsers'),
    Version: t.Literal('2010-05-08'),
  }),
  POST_ListUsersHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionListusersModel = {
  [k in keyof typeof ActionListusersModel]: UnwrapSchema<(typeof ActionListusersModel)[k]>
}
