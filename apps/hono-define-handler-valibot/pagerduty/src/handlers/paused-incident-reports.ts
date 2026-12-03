import { Hono } from 'hono'
import {
  getPausedIncidentReportsAlertsHandler,
  getPausedIncidentReportsCountsHandler,
} from '../routes'

export const pausedIncidentReportsHandler = new Hono()
  .get(
    '/paused_incident_reports/alerts',
    getPausedIncidentReportsAlertsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/paused_incident_reports/counts',
    getPausedIncidentReportsCountsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
