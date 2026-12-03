import { Hono } from 'hono'
import { getYearsHandler, getYearsYearHandler } from '../routes'

export const yearsHandler = new Hono()
  .get(
    '/Years',
    getYearsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Years/:year',
    getYearsYearHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
