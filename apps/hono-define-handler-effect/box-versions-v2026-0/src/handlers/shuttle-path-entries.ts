import { Hono } from 'hono'
import { getShuttlePathEntriesHandler } from '../routes'

export const shuttlePathEntriesHandler = new Hono().get(
  '/shuttle_path_entries',
  getShuttlePathEntriesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
)
