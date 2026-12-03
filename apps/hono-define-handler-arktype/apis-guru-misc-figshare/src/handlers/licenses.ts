import { Hono } from 'hono'
import { getLicensesHandler } from '../routes'

export const licensesHandler = new Hono().get(
  '/licenses',
  getLicensesHandler(async (c) => { throw new Error('Not implemented') }),
)
