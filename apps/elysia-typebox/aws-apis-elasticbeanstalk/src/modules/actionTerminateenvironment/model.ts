import { t, type UnwrapSchema } from 'elysia'

export const ActionTerminateenvironmentModel = {
  GET_TerminateEnvironmentQuery: t.Object({
    EnvironmentId: t.Optional(t.String()),
    EnvironmentName: t.Optional(t.String({ minLength: 4, maxLength: 40 })),
    TerminateResources: t.Optional(t.Boolean()),
    ForceTerminate: t.Optional(t.Boolean()),
    Action: t.Literal('TerminateEnvironment'),
    Version: t.Literal('2010-12-01'),
  }),
  GET_TerminateEnvironmentHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_TerminateEnvironmentQuery: t.Object({
    Action: t.Literal('TerminateEnvironment'),
    Version: t.Literal('2010-12-01'),
  }),
  POST_TerminateEnvironmentHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionTerminateenvironmentModel = {
  [k in keyof typeof ActionTerminateenvironmentModel]: UnwrapSchema<
    (typeof ActionTerminateenvironmentModel)[k]
  >
}
