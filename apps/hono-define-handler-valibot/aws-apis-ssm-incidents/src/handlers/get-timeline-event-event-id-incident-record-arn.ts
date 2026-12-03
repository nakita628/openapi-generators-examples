import { Hono } from 'hono'
import { getGetTimelineEventEventIdIncidentRecordArnHandler } from '../routes'

export const getTimelineEventEventIdIncidentRecordArnHandler = new Hono().get(
  '/getTimelineEvent#eventId&incidentRecordArn',
  getGetTimelineEventEventIdIncidentRecordArnHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
)
