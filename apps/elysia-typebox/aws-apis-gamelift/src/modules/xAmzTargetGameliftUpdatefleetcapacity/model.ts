import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetGameliftUpdatefleetcapacityModel = {
  UpdateFleetCapacityHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('GameLift.UpdateFleetCapacity'),
  }),
} as const

export type XAmzTargetGameliftUpdatefleetcapacityModel = {
  [k in keyof typeof XAmzTargetGameliftUpdatefleetcapacityModel]: UnwrapSchema<
    (typeof XAmzTargetGameliftUpdatefleetcapacityModel)[k]
  >
}
