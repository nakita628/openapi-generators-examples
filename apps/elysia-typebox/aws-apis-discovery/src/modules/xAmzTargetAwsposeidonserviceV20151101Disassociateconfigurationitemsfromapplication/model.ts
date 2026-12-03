import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetAwsposeidonserviceV20151101DisassociateconfigurationitemsfromapplicationModel =
  {
    DisassociateConfigurationItemsFromApplicationHeaders: t.Object({
      'x-amz-content-sha256': t.Optional(t.String()),
      'x-amz-date': t.Optional(t.String()),
      'x-amz-algorithm': t.Optional(t.String()),
      'x-amz-credential': t.Optional(t.String()),
      'x-amz-security-token': t.Optional(t.String()),
      'x-amz-signature': t.Optional(t.String()),
      'x-amz-signedheaders': t.Optional(t.String()),
      'x-amz-target': t.Literal(
        'AWSPoseidonService_V2015_11_01.DisassociateConfigurationItemsFromApplication',
      ),
    }),
  } as const

export type XAmzTargetAwsposeidonserviceV20151101DisassociateconfigurationitemsfromapplicationModel =
  {
    [
      k in keyof typeof XAmzTargetAwsposeidonserviceV20151101DisassociateconfigurationitemsfromapplicationModel
    ]: UnwrapSchema<
      (typeof XAmzTargetAwsposeidonserviceV20151101DisassociateconfigurationitemsfromapplicationModel)[k]
    >
  }
