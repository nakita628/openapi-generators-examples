import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetInspectorserviceListeventsubscriptionsModel = {
  ListEventSubscriptionsQuery: t.Object({
    maxResults: t.Optional(t.String()),
    nextToken: t.Optional(t.String()),
  }),
  ListEventSubscriptionsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('InspectorService.ListEventSubscriptions'),
  }),
} as const

export type XAmzTargetInspectorserviceListeventsubscriptionsModel = {
  [k in keyof typeof XAmzTargetInspectorserviceListeventsubscriptionsModel]: UnwrapSchema<
    (typeof XAmzTargetInspectorserviceListeventsubscriptionsModel)[k]
  >
}
