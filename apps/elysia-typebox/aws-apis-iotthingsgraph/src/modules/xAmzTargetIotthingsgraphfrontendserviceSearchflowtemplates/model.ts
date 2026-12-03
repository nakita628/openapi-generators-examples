import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetIotthingsgraphfrontendserviceSearchflowtemplatesModel = {
  SearchFlowTemplatesQuery: t.Object({
    maxResults: t.Optional(t.String()),
    nextToken: t.Optional(t.String()),
  }),
  SearchFlowTemplatesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('IotThingsGraphFrontEndService.SearchFlowTemplates'),
  }),
} as const

export type XAmzTargetIotthingsgraphfrontendserviceSearchflowtemplatesModel = {
  [k in keyof typeof XAmzTargetIotthingsgraphfrontendserviceSearchflowtemplatesModel]: UnwrapSchema<
    (typeof XAmzTargetIotthingsgraphfrontendserviceSearchflowtemplatesModel)[k]
  >
}
