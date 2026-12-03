import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetStarlingdoveserviceDescriberetentionconfigurationsModel = {
  DescribeRetentionConfigurationsQuery: t.Object({ NextToken: t.Optional(t.String()) }),
  DescribeRetentionConfigurationsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('StarlingDoveService.DescribeRetentionConfigurations'),
  }),
} as const

export type XAmzTargetStarlingdoveserviceDescriberetentionconfigurationsModel = {
  [
    k in keyof typeof XAmzTargetStarlingdoveserviceDescriberetentionconfigurationsModel
  ]: UnwrapSchema<(typeof XAmzTargetStarlingdoveserviceDescriberetentionconfigurationsModel)[k]>
}
