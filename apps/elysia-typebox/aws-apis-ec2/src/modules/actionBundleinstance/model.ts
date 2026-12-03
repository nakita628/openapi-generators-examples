import { t, type UnwrapSchema } from 'elysia'
import { S3StorageSchema } from '../../components/schemas'

export const ActionBundleinstanceModel = {
  GET_BundleInstanceQuery: t.Object({
    InstanceId: t.String(),
    Storage: t.ObjectString(
      { S3: t.Optional(t.Intersect([S3StorageSchema, t.Unknown()])) },
      { description: 'Describes the storage location for an instance store-backed AMI.' },
    ),
    DryRun: t.Optional(t.Boolean()),
    Action: t.Literal('BundleInstance'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_BundleInstanceHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_BundleInstanceQuery: t.Object({
    Action: t.Literal('BundleInstance'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_BundleInstanceHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionBundleinstanceModel = {
  [k in keyof typeof ActionBundleinstanceModel]: UnwrapSchema<(typeof ActionBundleinstanceModel)[k]>
}
