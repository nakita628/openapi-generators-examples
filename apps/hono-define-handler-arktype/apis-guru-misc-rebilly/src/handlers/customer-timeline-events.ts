import { Hono } from 'hono'
import { getCustomerTimelineEventsHandler } from '../routes'

export const customerTimelineEventsHandler = new Hono().get(
  '/customer-timeline-events',
  getCustomerTimelineEventsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
)
