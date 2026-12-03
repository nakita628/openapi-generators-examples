import { t, type UnwrapSchema } from 'elysia'

export const ActionModifyaquaconfigurationModel = {
  GET_ModifyAquaConfigurationQuery: t.Object({
    ClusterIdentifier: t.String({ maxLength: 2147483647 }),
    AquaConfigurationStatus: t.Optional(
      t.UnionEnum(['enabled', 'disabled', 'auto'], { default: undefined }),
    ),
    Action: t.Literal('ModifyAquaConfiguration'),
    Version: t.Literal('2012-12-01'),
  }),
  GET_ModifyAquaConfigurationHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_ModifyAquaConfigurationQuery: t.Object({
    Action: t.Literal('ModifyAquaConfiguration'),
    Version: t.Literal('2012-12-01'),
  }),
  POST_ModifyAquaConfigurationHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionModifyaquaconfigurationModel = {
  [k in keyof typeof ActionModifyaquaconfigurationModel]: UnwrapSchema<
    (typeof ActionModifyaquaconfigurationModel)[k]
  >
}
