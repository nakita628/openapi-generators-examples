import { t, type UnwrapSchema } from 'elysia'

export const ActionCreatedefaultvpcModel = {
  GET_CreateDefaultVpcQuery: t.Object({
    DryRun: t.Optional(t.Boolean()),
    Action: t.Literal('CreateDefaultVpc'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_CreateDefaultVpcHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_CreateDefaultVpcQuery: t.Object({
    Action: t.Literal('CreateDefaultVpc'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_CreateDefaultVpcHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionCreatedefaultvpcModel = {
  [k in keyof typeof ActionCreatedefaultvpcModel]: UnwrapSchema<
    (typeof ActionCreatedefaultvpcModel)[k]
  >
}
