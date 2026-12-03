import { Hono } from 'hono'
import { getViolationEventsStartTimeEndTimeHandler } from '../routes'

export const violationEventsStartTimeEndTimeHandler = new Hono().get(
  '/violation-events#startTime&endTime',
  getViolationEventsStartTimeEndTimeHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
)
