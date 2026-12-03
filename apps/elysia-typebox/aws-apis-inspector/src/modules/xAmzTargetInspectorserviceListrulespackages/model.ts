import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetInspectorserviceListrulespackagesModel = {
  ListRulesPackagesQuery: t.Object({
    maxResults: t.Optional(t.String()),
    nextToken: t.Optional(t.String()),
  }),
  ListRulesPackagesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('InspectorService.ListRulesPackages'),
  }),
} as const

export type XAmzTargetInspectorserviceListrulespackagesModel = {
  [k in keyof typeof XAmzTargetInspectorserviceListrulespackagesModel]: UnwrapSchema<
    (typeof XAmzTargetInspectorserviceListrulespackagesModel)[k]
  >
}
