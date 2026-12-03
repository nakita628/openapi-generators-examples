import { t, type UnwrapSchema } from 'elysia'

export const MatchModel = {
  postGPXQuery: t.Object({
    gps_accuracy: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    vehicle: t.Optional(t.String()),
  }),
} as const

export type MatchModel = { [k in keyof typeof MatchModel]: UnwrapSchema<(typeof MatchModel)[k]> }
