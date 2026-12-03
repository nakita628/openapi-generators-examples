import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetInspectorserviceListexclusionsModel = {
  ListExclusionsQuery: t.Object({
    maxResults: t.Optional(t.String()),
    nextToken: t.Optional(t.String()),
  }),
  ListExclusionsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('InspectorService.ListExclusions'),
  }),
} as const

export type XAmzTargetInspectorserviceListexclusionsModel = {
  [k in keyof typeof XAmzTargetInspectorserviceListexclusionsModel]: UnwrapSchema<
    (typeof XAmzTargetInspectorserviceListexclusionsModel)[k]
  >
}
