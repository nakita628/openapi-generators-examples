import { Hono } from 'hono'
import {
  getForecastSettings202609ForecastTypesHandler,
  getForecastSettings202609ForecastTypesForecastTypeIdHandler,
} from '../routes'

export const forecastSettingsHandler = new Hono()
  .get(
    '/forecast-settings/2026-09/forecast-types',
    getForecastSettings202609ForecastTypesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/forecast-settings/2026-09/forecast-types/:forecastTypeId',
    getForecastSettings202609ForecastTypesForecastTypeIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
