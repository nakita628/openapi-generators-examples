import { t, type UnwrapSchema } from 'elysia'

export const ActionComposeenvironmentsModel = {
  GET_ComposeEnvironmentsQuery: t.Object({
    ApplicationName: t.Optional(t.String({ minLength: 1, maxLength: 100 })),
    GroupName: t.Optional(t.String({ minLength: 1, maxLength: 19 })),
    VersionLabels: t.Optional(t.Array(t.String({ minLength: 1, maxLength: 100 }))),
    Action: t.Literal('ComposeEnvironments'),
    Version: t.Literal('2010-12-01'),
  }),
  GET_ComposeEnvironmentsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_ComposeEnvironmentsQuery: t.Object({
    Action: t.Literal('ComposeEnvironments'),
    Version: t.Literal('2010-12-01'),
  }),
  POST_ComposeEnvironmentsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionComposeenvironmentsModel = {
  [k in keyof typeof ActionComposeenvironmentsModel]: UnwrapSchema<
    (typeof ActionComposeenvironmentsModel)[k]
  >
}
