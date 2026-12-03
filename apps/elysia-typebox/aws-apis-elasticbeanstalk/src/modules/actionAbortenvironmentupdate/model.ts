import { t, type UnwrapSchema } from 'elysia'

export const ActionAbortenvironmentupdateModel = {
  GET_AbortEnvironmentUpdateQuery: t.Object({
    EnvironmentId: t.Optional(t.String()),
    EnvironmentName: t.Optional(t.String({ minLength: 4, maxLength: 40 })),
    Action: t.Literal('AbortEnvironmentUpdate'),
    Version: t.Literal('2010-12-01'),
  }),
  GET_AbortEnvironmentUpdateHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_AbortEnvironmentUpdateQuery: t.Object({
    Action: t.Literal('AbortEnvironmentUpdate'),
    Version: t.Literal('2010-12-01'),
  }),
  POST_AbortEnvironmentUpdateHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionAbortenvironmentupdateModel = {
  [k in keyof typeof ActionAbortenvironmentupdateModel]: UnwrapSchema<
    (typeof ActionAbortenvironmentupdateModel)[k]
  >
}
