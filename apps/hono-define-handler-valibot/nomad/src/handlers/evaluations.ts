import { Hono } from 'hono'
import { getEvaluationsHandler } from '../routes'

export const evaluationsHandler = new Hono().get(
  '/evaluations',
  getEvaluationsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
)
