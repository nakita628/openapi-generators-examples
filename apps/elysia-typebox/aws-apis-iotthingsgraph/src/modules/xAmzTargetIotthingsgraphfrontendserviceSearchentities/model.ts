import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetIotthingsgraphfrontendserviceSearchentitiesModel = {
  SearchEntitiesQuery: t.Object({
    maxResults: t.Optional(t.String()),
    nextToken: t.Optional(t.String()),
  }),
  SearchEntitiesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('IotThingsGraphFrontEndService.SearchEntities'),
  }),
} as const

export type XAmzTargetIotthingsgraphfrontendserviceSearchentitiesModel = {
  [k in keyof typeof XAmzTargetIotthingsgraphfrontendserviceSearchentitiesModel]: UnwrapSchema<
    (typeof XAmzTargetIotthingsgraphfrontendserviceSearchentitiesModel)[k]
  >
}
