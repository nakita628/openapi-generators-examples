import { Hono } from 'hono'
import { getShuttleRunsHandler, getShuttleRunsShuttleRunIdHandler } from '../routes'

export const shuttleRunsHandler = new Hono()
  .get(
    '/shuttle_runs',
    getShuttleRunsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/shuttle_runs/:shuttle_run_id',
    getShuttleRunsShuttleRunIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
