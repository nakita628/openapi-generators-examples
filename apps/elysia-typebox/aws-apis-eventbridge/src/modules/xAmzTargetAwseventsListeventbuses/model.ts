import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetAwseventsListeventbusesModel = {
  ListEventBusesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('AWSEvents.ListEventBuses'),
  }),
} as const

export type XAmzTargetAwseventsListeventbusesModel = {
  [k in keyof typeof XAmzTargetAwseventsListeventbusesModel]: UnwrapSchema<
    (typeof XAmzTargetAwseventsListeventbusesModel)[k]
  >
}
