import { t, type UnwrapSchema } from 'elysia'

export const ActionRetrieveenvironmentinfoModel = {
  GET_RetrieveEnvironmentInfoQuery: t.Object({
    EnvironmentId: t.Optional(t.String()),
    EnvironmentName: t.Optional(t.String({ minLength: 4, maxLength: 40 })),
    InfoType: t.UnionEnum(['tail', 'bundle'], { default: undefined }),
    Action: t.Literal('RetrieveEnvironmentInfo'),
    Version: t.Literal('2010-12-01'),
  }),
  GET_RetrieveEnvironmentInfoHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_RetrieveEnvironmentInfoQuery: t.Object({
    Action: t.Literal('RetrieveEnvironmentInfo'),
    Version: t.Literal('2010-12-01'),
  }),
  POST_RetrieveEnvironmentInfoHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionRetrieveenvironmentinfoModel = {
  [k in keyof typeof ActionRetrieveenvironmentinfoModel]: UnwrapSchema<
    (typeof ActionRetrieveenvironmentinfoModel)[k]
  >
}
