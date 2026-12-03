import { t, type UnwrapSchema } from 'elysia'

export const ActionListinstanceprofilesforroleModel = {
  GET_ListInstanceProfilesForRoleQuery: t.Object({
    RoleName: t.String({ pattern: '[\\w+=,.@-]+', minLength: 1, maxLength: 64 }),
    Marker: t.Optional(t.String({ pattern: '[\\u0020-\\u00FF]+', minLength: 1, maxLength: 320 })),
    MaxItems: t.Optional(t.Integer({ minimum: 1, maximum: 1000 })),
    Action: t.Literal('ListInstanceProfilesForRole'),
    Version: t.Literal('2010-05-08'),
  }),
  GET_ListInstanceProfilesForRoleHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_ListInstanceProfilesForRoleQuery: t.Object({
    MaxItems: t.Optional(t.String()),
    Marker: t.Optional(t.String()),
    Action: t.Literal('ListInstanceProfilesForRole'),
    Version: t.Literal('2010-05-08'),
  }),
  POST_ListInstanceProfilesForRoleHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionListinstanceprofilesforroleModel = {
  [k in keyof typeof ActionListinstanceprofilesforroleModel]: UnwrapSchema<
    (typeof ActionListinstanceprofilesforroleModel)[k]
  >
}
