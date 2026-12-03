import { t, type UnwrapSchema } from 'elysia'

export const ActionListrolesModel = {
  GET_ListRolesQuery: t.Object({
    PathPrefix: t.Optional(
      t.String({ pattern: '\\u002F[\\u0021-\\u007F]*', minLength: 1, maxLength: 512 }),
    ),
    Marker: t.Optional(t.String({ pattern: '[\\u0020-\\u00FF]+', minLength: 1, maxLength: 320 })),
    MaxItems: t.Optional(t.Integer({ minimum: 1, maximum: 1000 })),
    Action: t.Literal('ListRoles'),
    Version: t.Literal('2010-05-08'),
  }),
  GET_ListRolesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_ListRolesQuery: t.Object({
    MaxItems: t.Optional(t.String()),
    Marker: t.Optional(t.String()),
    Action: t.Literal('ListRoles'),
    Version: t.Literal('2010-05-08'),
  }),
  POST_ListRolesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionListrolesModel = {
  [k in keyof typeof ActionListrolesModel]: UnwrapSchema<(typeof ActionListrolesModel)[k]>
}
