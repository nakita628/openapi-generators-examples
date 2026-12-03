import { t, type UnwrapSchema } from 'elysia'

export const ForecastSettingsModel = {
  getForecastSettings202609ForecastTypesForecastTypeIdForecastSettings202609BetaForecastTypesForecastTypeIdParams:
    t.Object({
      forecastTypeId: t.Integer({ format: 'int64', maximum: 9007199254740991, example: null }),
    }),
} as const

export type ForecastSettingsModel = {
  [k in keyof typeof ForecastSettingsModel]: UnwrapSchema<(typeof ForecastSettingsModel)[k]>
}
