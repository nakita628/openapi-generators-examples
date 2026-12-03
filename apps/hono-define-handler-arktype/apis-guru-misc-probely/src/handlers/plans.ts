import { Hono } from 'hono'
import { getPlansIndexHandler } from '../routes'

export const plansHandler = new Hono().get(
  '/plans/',
  getPlansIndexHandler(async (c) => { throw new Error('Not implemented') }),
)
