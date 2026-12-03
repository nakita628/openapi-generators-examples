import { Hono } from 'hono'
import { getReadinessHandler } from '../routes'

export const readinessHandler = new Hono().get(
  '/readiness',
  getReadinessHandler(async (c) => { throw new Error('Not implemented') }),
)
