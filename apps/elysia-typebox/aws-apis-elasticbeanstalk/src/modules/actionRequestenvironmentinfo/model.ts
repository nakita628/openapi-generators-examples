import { t, type UnwrapSchema } from 'elysia'

export const ActionRequestenvironmentinfoModel = {
  GET_RequestEnvironmentInfoQuery: t.Object({
    EnvironmentId: t.Optional(t.String()),
    EnvironmentName: t.Optional(t.String({ minLength: 4, maxLength: 40 })),
    InfoType: t.UnionEnum(['tail', 'bundle'], { default: undefined }),
    Action: t.Literal('RequestEnvironmentInfo'),
    Version: t.Literal('2010-12-01'),
  }),
  GET_RequestEnvironmentInfoHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_RequestEnvironmentInfoQuery: t.Object({
    Action: t.Literal('RequestEnvironmentInfo'),
    Version: t.Literal('2010-12-01'),
  }),
  POST_RequestEnvironmentInfoHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionRequestenvironmentinfoModel = {
  [k in keyof typeof ActionRequestenvironmentinfoModel]: UnwrapSchema<
    (typeof ActionRequestenvironmentinfoModel)[k]
  >
}
