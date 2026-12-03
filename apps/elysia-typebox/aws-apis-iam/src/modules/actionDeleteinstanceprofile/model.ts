import { t, type UnwrapSchema } from 'elysia'

export const ActionDeleteinstanceprofileModel = {
  GET_DeleteInstanceProfileQuery: t.Object({
    InstanceProfileName: t.String({ pattern: '[\\w+=,.@-]+', minLength: 1, maxLength: 128 }),
    Action: t.Literal('DeleteInstanceProfile'),
    Version: t.Literal('2010-05-08'),
  }),
  GET_DeleteInstanceProfileHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DeleteInstanceProfileQuery: t.Object({
    Action: t.Literal('DeleteInstanceProfile'),
    Version: t.Literal('2010-05-08'),
  }),
  POST_DeleteInstanceProfileHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDeleteinstanceprofileModel = {
  [k in keyof typeof ActionDeleteinstanceprofileModel]: UnwrapSchema<
    (typeof ActionDeleteinstanceprofileModel)[k]
  >
}
