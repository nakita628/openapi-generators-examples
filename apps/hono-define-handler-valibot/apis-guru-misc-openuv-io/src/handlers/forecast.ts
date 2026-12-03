import { Hono } from 'hono'
import { getForecastHandler } from '../routes'

export const forecastHandler = new Hono().get(
  '/forecast',
  getForecastHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
)
