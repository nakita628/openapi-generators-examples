import { t, type UnwrapSchema } from 'elysia'

export const DataModel = {
  ipGeolocationWithConfidenceAreaAndHazardReportApiQuery: t.Object({
    ip: t.Optional(t.String({ example: '193.114.112.122' })),
    localityLanguage: t.Optional(t.String({ example: 'en' })),
    key: t.Optional(t.String({ example: '{{API KEY}}' })),
  }),
  ipGeolocationWithConfidenceAreaApiQuery: t.Object({
    ip: t.Optional(t.String({ example: '193.114.112.122' })),
    localityLanguage: t.Optional(t.String({ example: 'en' })),
    key: t.Optional(t.String({ example: '{{API KEY}}' })),
  }),
} as const

export type DataModel = { [k in keyof typeof DataModel]: UnwrapSchema<(typeof DataModel)[k]> }
