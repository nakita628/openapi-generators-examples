import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetElasticmapreducePutblockpublicaccessconfigurationModel = {
  PutBlockPublicAccessConfigurationHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('ElasticMapReduce.PutBlockPublicAccessConfiguration'),
  }),
} as const

export type XAmzTargetElasticmapreducePutblockpublicaccessconfigurationModel = {
  [
    k in keyof typeof XAmzTargetElasticmapreducePutblockpublicaccessconfigurationModel
  ]: UnwrapSchema<(typeof XAmzTargetElasticmapreducePutblockpublicaccessconfigurationModel)[k]>
}
