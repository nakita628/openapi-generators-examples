import { t, type UnwrapSchema } from 'elysia'
import { TagSpecificationSchema } from '../../components/schemas'

export const ActionCreatepublicipv4poolModel = {
  GET_CreatePublicIpv4PoolQuery: t.Object({
    DryRun: t.Optional(t.Boolean()),
    TagSpecification: t.Optional(t.Array(t.Intersect([TagSpecificationSchema, t.Unknown()]))),
    Action: t.Literal('CreatePublicIpv4Pool'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_CreatePublicIpv4PoolHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_CreatePublicIpv4PoolQuery: t.Object({
    Action: t.Literal('CreatePublicIpv4Pool'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_CreatePublicIpv4PoolHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionCreatepublicipv4poolModel = {
  [k in keyof typeof ActionCreatepublicipv4poolModel]: UnwrapSchema<
    (typeof ActionCreatepublicipv4poolModel)[k]
  >
}
