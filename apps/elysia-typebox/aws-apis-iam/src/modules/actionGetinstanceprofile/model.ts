import { t, type UnwrapSchema } from 'elysia'

export const ActionGetinstanceprofileModel = {
  GET_GetInstanceProfileQuery: t.Object({
    InstanceProfileName: t.String({ pattern: '[\\w+=,.@-]+', minLength: 1, maxLength: 128 }),
    Action: t.Literal('GetInstanceProfile'),
    Version: t.Literal('2010-05-08'),
  }),
  GET_GetInstanceProfileHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_GetInstanceProfileQuery: t.Object({
    Action: t.Literal('GetInstanceProfile'),
    Version: t.Literal('2010-05-08'),
  }),
  POST_GetInstanceProfileHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionGetinstanceprofileModel = {
  [k in keyof typeof ActionGetinstanceprofileModel]: UnwrapSchema<
    (typeof ActionGetinstanceprofileModel)[k]
  >
}
