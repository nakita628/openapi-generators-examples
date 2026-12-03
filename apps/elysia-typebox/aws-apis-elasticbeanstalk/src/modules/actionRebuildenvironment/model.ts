import { t, type UnwrapSchema } from 'elysia'

export const ActionRebuildenvironmentModel = {
  GET_RebuildEnvironmentQuery: t.Object({
    EnvironmentId: t.Optional(t.String()),
    EnvironmentName: t.Optional(t.String({ minLength: 4, maxLength: 40 })),
    Action: t.Literal('RebuildEnvironment'),
    Version: t.Literal('2010-12-01'),
  }),
  GET_RebuildEnvironmentHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_RebuildEnvironmentQuery: t.Object({
    Action: t.Literal('RebuildEnvironment'),
    Version: t.Literal('2010-12-01'),
  }),
  POST_RebuildEnvironmentHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionRebuildenvironmentModel = {
  [k in keyof typeof ActionRebuildenvironmentModel]: UnwrapSchema<
    (typeof ActionRebuildenvironmentModel)[k]
  >
}
