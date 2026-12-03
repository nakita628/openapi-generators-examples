import { t, type UnwrapSchema } from 'elysia'

export const GetnextdeparturesbycrsModel = {
  getNextDeparturesByCRSParams: t.Object({ CRS: t.String({ minLength: 3, maxLength: 3 }) }),
  getNextDeparturesByCRSQuery: t.Object({
    apiKey: t.String(),
    filterList: t.String(),
    timeOffset: t.Optional(t.Integer({ minimum: -239, maximum: 119, default: 0 })),
    timeWindow: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 120 })),
    serviceDetails: t.Optional(t.Boolean({ default: true })),
  }),
} as const

export type GetnextdeparturesbycrsModel = {
  [k in keyof typeof GetnextdeparturesbycrsModel]: UnwrapSchema<
    (typeof GetnextdeparturesbycrsModel)[k]
  >
}
