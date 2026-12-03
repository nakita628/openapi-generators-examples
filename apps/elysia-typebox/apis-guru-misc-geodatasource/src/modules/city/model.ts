import { t, type UnwrapSchema } from 'elysia'

export const CityModel = {
  getCityQuery: t.Object({
    key: t.String(),
    lng: t.Number(),
    lat: t.Number(),
    format: t.Optional(t.UnionEnum(['json', 'xml'], { default: undefined })),
  }),
} as const

export type CityModel = { [k in keyof typeof CityModel]: UnwrapSchema<(typeof CityModel)[k]> }
