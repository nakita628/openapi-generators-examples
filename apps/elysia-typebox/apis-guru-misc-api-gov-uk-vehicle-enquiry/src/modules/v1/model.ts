import { t, type UnwrapSchema } from 'elysia'

export const V1Model = {
  getVehicleDetailsByRegistrationNumberHeaders: t.Object({
    'x-api-key': t.String(),
    'x-correlation-id': t.Optional(t.String()),
  }),
} as const

export type V1Model = { [k in keyof typeof V1Model]: UnwrapSchema<(typeof V1Model)[k]> }
