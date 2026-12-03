import { Hono } from 'hono'
import { getShuttleDiscoveredSubjectsHandler } from '../routes'

export const shuttleDiscoveredSubjectsHandler = new Hono().get(
  '/shuttle_discovered_subjects',
  getShuttleDiscoveredSubjectsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
)
