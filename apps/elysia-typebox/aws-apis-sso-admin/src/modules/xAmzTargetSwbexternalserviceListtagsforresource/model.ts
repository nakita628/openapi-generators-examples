import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetSwbexternalserviceListtagsforresourceModel = {
  ListTagsForResourceQuery: t.Object({ NextToken: t.Optional(t.String()) }),
  ListTagsForResourceHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('SWBExternalService.ListTagsForResource'),
  }),
} as const

export type XAmzTargetSwbexternalserviceListtagsforresourceModel = {
  [k in keyof typeof XAmzTargetSwbexternalserviceListtagsforresourceModel]: UnwrapSchema<
    (typeof XAmzTargetSwbexternalserviceListtagsforresourceModel)[k]
  >
}
