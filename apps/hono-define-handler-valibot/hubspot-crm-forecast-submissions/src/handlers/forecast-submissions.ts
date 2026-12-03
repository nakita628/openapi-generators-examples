import { Hono } from 'hono'
import { getForecastSubmissions202609EventsHandler } from '../routes'

export const forecastSubmissionsHandler = new Hono().get(
  '/forecast-submissions/2026-09/events',
  getForecastSubmissions202609EventsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
