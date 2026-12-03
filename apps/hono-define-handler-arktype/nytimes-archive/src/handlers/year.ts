import { Hono } from 'hono'
import { getYearMonthJsonHandler } from '../routes'

export const yearHandler = new Hono().get(
  '/:year/:month.json',
  getYearMonthJsonHandler(async (c, { param }) => { throw new Error('Not implemented') }),
)
