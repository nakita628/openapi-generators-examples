import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetElasticmapreduceListsecurityconfigurationsModel = {
  ListSecurityConfigurationsQuery: t.Object({ Marker: t.Optional(t.String()) }),
  ListSecurityConfigurationsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('ElasticMapReduce.ListSecurityConfigurations'),
  }),
} as const

export type XAmzTargetElasticmapreduceListsecurityconfigurationsModel = {
  [k in keyof typeof XAmzTargetElasticmapreduceListsecurityconfigurationsModel]: UnwrapSchema<
    (typeof XAmzTargetElasticmapreduceListsecurityconfigurationsModel)[k]
  >
}
