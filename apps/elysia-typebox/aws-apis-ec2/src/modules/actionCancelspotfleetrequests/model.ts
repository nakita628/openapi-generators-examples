import { t, type UnwrapSchema } from 'elysia'

export const ActionCancelspotfleetrequestsModel = {
  GET_CancelSpotFleetRequestsQuery: t.Object({
    DryRun: t.Optional(t.Boolean()),
    SpotFleetRequestId: t.Array(t.String()),
    TerminateInstances: t.Boolean(),
    Action: t.Literal('CancelSpotFleetRequests'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_CancelSpotFleetRequestsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_CancelSpotFleetRequestsQuery: t.Object({
    Action: t.Literal('CancelSpotFleetRequests'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_CancelSpotFleetRequestsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionCancelspotfleetrequestsModel = {
  [k in keyof typeof ActionCancelspotfleetrequestsModel]: UnwrapSchema<
    (typeof ActionCancelspotfleetrequestsModel)[k]
  >
}
