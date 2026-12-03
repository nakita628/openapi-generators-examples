import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetInspectorserviceListassessmentrunagentsModel = {
  ListAssessmentRunAgentsQuery: t.Object({
    maxResults: t.Optional(t.String()),
    nextToken: t.Optional(t.String()),
  }),
  ListAssessmentRunAgentsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('InspectorService.ListAssessmentRunAgents'),
  }),
} as const

export type XAmzTargetInspectorserviceListassessmentrunagentsModel = {
  [k in keyof typeof XAmzTargetInspectorserviceListassessmentrunagentsModel]: UnwrapSchema<
    (typeof XAmzTargetInspectorserviceListassessmentrunagentsModel)[k]
  >
}
