import { Hono } from 'hono'
import { getLicensesIndexHandler } from '../routes'

export const licensesHandler = new Hono().get(
  '/licenses/',
  getLicensesIndexHandler(async (c) => { throw new Error('Not implemented') }),
)
