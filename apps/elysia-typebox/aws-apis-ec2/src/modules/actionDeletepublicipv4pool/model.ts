import { t, type UnwrapSchema } from 'elysia'

export const ActionDeletepublicipv4poolModel = {
  GET_DeletePublicIpv4PoolQuery: t.Object({
    DryRun: t.Optional(t.Boolean()),
    PoolId: t.String(),
    Action: t.Literal('DeletePublicIpv4Pool'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_DeletePublicIpv4PoolHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DeletePublicIpv4PoolQuery: t.Object({
    Action: t.Literal('DeletePublicIpv4Pool'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_DeletePublicIpv4PoolHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDeletepublicipv4poolModel = {
  [k in keyof typeof ActionDeletepublicipv4poolModel]: UnwrapSchema<
    (typeof ActionDeletepublicipv4poolModel)[k]
  >
}
