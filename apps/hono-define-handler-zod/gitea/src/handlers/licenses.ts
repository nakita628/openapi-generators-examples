import { Hono } from 'hono'
import { getLicensesHandler, getLicensesNameHandler } from '../routes'

export const licensesHandler = new Hono()
  .get(
    '/licenses',
    getLicensesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/licenses/:name',
    getLicensesNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
