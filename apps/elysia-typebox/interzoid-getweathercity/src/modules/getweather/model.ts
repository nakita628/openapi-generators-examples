import { t, type UnwrapSchema } from 'elysia'

export const GetweatherModel = {
  getweatherQuery: t.Object({ license: t.String(), city: t.String(), state: t.String() }),
  getweatherResponse200: t.Object({
    City: t.Optional(t.String()),
    Code: t.Optional(t.String()),
    Credits: t.Optional(t.String()),
    RelativeHumidity: t.Optional(t.String()),
    State: t.Optional(t.String()),
    TempC: t.Optional(t.String()),
    TempF: t.Optional(t.String()),
    VisibilityMiles: t.Optional(t.String()),
    Weather: t.Optional(t.String()),
    WindDir: t.Optional(t.String()),
    WindMPH: t.Optional(t.String()),
  }),
} as const

export type GetweatherModel = {
  [k in keyof typeof GetweatherModel]: UnwrapSchema<(typeof GetweatherModel)[k]>
}
