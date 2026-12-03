import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetAwsposeidonserviceV20151101ExportconfigurationsModel = {
  ExportConfigurationsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('AWSPoseidonService_V2015_11_01.ExportConfigurations'),
  }),
} as const

export type XAmzTargetAwsposeidonserviceV20151101ExportconfigurationsModel = {
  [k in keyof typeof XAmzTargetAwsposeidonserviceV20151101ExportconfigurationsModel]: UnwrapSchema<
    (typeof XAmzTargetAwsposeidonserviceV20151101ExportconfigurationsModel)[k]
  >
}
