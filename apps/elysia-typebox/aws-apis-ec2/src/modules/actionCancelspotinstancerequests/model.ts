import { t, type UnwrapSchema } from 'elysia'

export const ActionCancelspotinstancerequestsModel = {
  GET_CancelSpotInstanceRequestsQuery: t.Object({
    DryRun: t.Optional(t.Boolean()),
    SpotInstanceRequestId: t.Array(t.String()),
    Action: t.Literal('CancelSpotInstanceRequests'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_CancelSpotInstanceRequestsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_CancelSpotInstanceRequestsQuery: t.Object({
    Action: t.Literal('CancelSpotInstanceRequests'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_CancelSpotInstanceRequestsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionCancelspotinstancerequestsModel = {
  [k in keyof typeof ActionCancelspotinstancerequestsModel]: UnwrapSchema<
    (typeof ActionCancelspotinstancerequestsModel)[k]
  >
}
