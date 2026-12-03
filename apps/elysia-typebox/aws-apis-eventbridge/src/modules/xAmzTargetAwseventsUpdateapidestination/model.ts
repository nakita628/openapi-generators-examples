import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetAwseventsUpdateapidestinationModel = {
  UpdateApiDestinationHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('AWSEvents.UpdateApiDestination'),
  }),
} as const

export type XAmzTargetAwseventsUpdateapidestinationModel = {
  [k in keyof typeof XAmzTargetAwseventsUpdateapidestinationModel]: UnwrapSchema<
    (typeof XAmzTargetAwseventsUpdateapidestinationModel)[k]
  >
}
