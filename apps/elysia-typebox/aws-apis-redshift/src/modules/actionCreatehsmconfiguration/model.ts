import { t, type UnwrapSchema } from 'elysia'
import { TagSchema } from '../../components/schemas'

export const ActionCreatehsmconfigurationModel = {
  GET_CreateHsmConfigurationQuery: t.Object({
    HsmConfigurationIdentifier: t.String({ maxLength: 2147483647 }),
    Description: t.String({ maxLength: 2147483647 }),
    HsmIpAddress: t.String({ maxLength: 2147483647 }),
    HsmPartitionName: t.String({ maxLength: 2147483647 }),
    HsmPartitionPassword: t.String({ maxLength: 2147483647 }),
    HsmServerPublicCertificate: t.String({ maxLength: 2147483647 }),
    Tags: t.Optional(t.Array(t.Intersect([TagSchema, t.Unknown()]))),
    Action: t.Literal('CreateHsmConfiguration'),
    Version: t.Literal('2012-12-01'),
  }),
  GET_CreateHsmConfigurationHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_CreateHsmConfigurationQuery: t.Object({
    Action: t.Literal('CreateHsmConfiguration'),
    Version: t.Literal('2012-12-01'),
  }),
  POST_CreateHsmConfigurationHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionCreatehsmconfigurationModel = {
  [k in keyof typeof ActionCreatehsmconfigurationModel]: UnwrapSchema<
    (typeof ActionCreatehsmconfigurationModel)[k]
  >
}
