import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetIotthingsgraphfrontendserviceSearchsysteminstancesModel = {
  SearchSystemInstancesQuery: t.Object({
    maxResults: t.Optional(t.String()),
    nextToken: t.Optional(t.String()),
  }),
  SearchSystemInstancesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('IotThingsGraphFrontEndService.SearchSystemInstances'),
  }),
} as const

export type XAmzTargetIotthingsgraphfrontendserviceSearchsysteminstancesModel = {
  [
    k in keyof typeof XAmzTargetIotthingsgraphfrontendserviceSearchsysteminstancesModel
  ]: UnwrapSchema<(typeof XAmzTargetIotthingsgraphfrontendserviceSearchsysteminstancesModel)[k]>
}
