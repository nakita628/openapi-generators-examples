import { t, type UnwrapSchema } from 'elysia'

export const GetarrivalsbycrsModel = {
  getArrivalsByCRSParams: t.Object({ CRS: t.String({ minLength: 3, maxLength: 3 }) }),
  getArrivalsByCRSQuery: t.Object({
    apiKey: t.String(),
    numServices: t.Optional(t.Integer({ maximum: 9007199254740991, default: 10 })),
    timeOffset: t.Optional(t.Integer({ minimum: -239, maximum: 119, default: 0 })),
    timeWindow: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 120 })),
    serviceDetails: t.Optional(t.Boolean({ default: true })),
    filterStation: t.Optional(t.String()),
  }),
} as const

export type GetarrivalsbycrsModel = {
  [k in keyof typeof GetarrivalsbycrsModel]: UnwrapSchema<(typeof GetarrivalsbycrsModel)[k]>
}
