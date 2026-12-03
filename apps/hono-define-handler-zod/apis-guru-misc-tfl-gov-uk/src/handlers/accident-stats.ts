import { Hono } from 'hono'
import { getAccidentStatsYearHandler } from '../routes'

export const accidentStatsHandler = new Hono().get(
  '/AccidentStats/:year',
  getAccidentStatsYearHandler(async (c, { param }) => { throw new Error('Not implemented') }),
)
