import { t, type UnwrapSchema } from 'elysia'

export const ActionApplyenvironmentmanagedactionModel = {
  GET_ApplyEnvironmentManagedActionQuery: t.Object({
    EnvironmentName: t.Optional(t.String()),
    EnvironmentId: t.Optional(t.String()),
    ActionId: t.String(),
    Action: t.Literal('ApplyEnvironmentManagedAction'),
    Version: t.Literal('2010-12-01'),
  }),
  GET_ApplyEnvironmentManagedActionHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_ApplyEnvironmentManagedActionQuery: t.Object({
    Action: t.Literal('ApplyEnvironmentManagedAction'),
    Version: t.Literal('2010-12-01'),
  }),
  POST_ApplyEnvironmentManagedActionHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionApplyenvironmentmanagedactionModel = {
  [k in keyof typeof ActionApplyenvironmentmanagedactionModel]: UnwrapSchema<
    (typeof ActionApplyenvironmentmanagedactionModel)[k]
  >
}
