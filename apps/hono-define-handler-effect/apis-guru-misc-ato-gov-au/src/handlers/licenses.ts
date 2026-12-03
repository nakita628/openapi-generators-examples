import { Hono } from 'hono'
import { getLicensesHandler } from '../routes'

export const licensesHandler = new Hono().get(
  '/licenses',
  getLicensesHandler(async (c, { header }) => { throw new Error('Not implemented') }),
)
