import { Hono } from 'hono'
import { getPlansIdHandler } from '../routes'

export const plansHandler = new Hono().get(
  '/plans/:id',
  getPlansIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
)
