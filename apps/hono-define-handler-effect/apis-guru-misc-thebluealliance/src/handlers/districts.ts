import { Hono } from 'hono'
import { getDistrictsYearHandler } from '../routes'

export const districtsHandler = new Hono().get(
  '/districts/:year',
  getDistrictsYearHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
)
