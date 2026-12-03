import { Hono } from 'hono'
import { getSuiteRunsHandler } from '../routes'

export const suiteRunsHandler = new Hono().get(
  '/suiteRuns',
  getSuiteRunsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
)
