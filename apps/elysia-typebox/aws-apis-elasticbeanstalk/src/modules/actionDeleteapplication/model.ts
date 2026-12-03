import { t, type UnwrapSchema } from 'elysia'

export const ActionDeleteapplicationModel = {
  GET_DeleteApplicationQuery: t.Object({
    ApplicationName: t.String({ minLength: 1, maxLength: 100 }),
    TerminateEnvByForce: t.Optional(t.Boolean()),
    Action: t.Literal('DeleteApplication'),
    Version: t.Literal('2010-12-01'),
  }),
  GET_DeleteApplicationHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DeleteApplicationQuery: t.Object({
    Action: t.Literal('DeleteApplication'),
    Version: t.Literal('2010-12-01'),
  }),
  POST_DeleteApplicationHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDeleteapplicationModel = {
  [k in keyof typeof ActionDeleteapplicationModel]: UnwrapSchema<
    (typeof ActionDeleteapplicationModel)[k]
  >
}
