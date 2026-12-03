import { Hono } from 'hono'
import { getGetweatherHandler } from '../routes'

export const getweatherHandler = new Hono().get(
  '/getweather',
  getGetweatherHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
