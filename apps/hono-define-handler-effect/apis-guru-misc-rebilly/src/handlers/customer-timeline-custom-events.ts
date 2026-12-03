import { Hono } from 'hono'
import {
  getCustomerTimelineCustomEventsHandler,
  postCustomerTimelineCustomEventsHandler,
  getCustomerTimelineCustomEventsIdHandler,
} from '../routes'

export const customerTimelineCustomEventsHandler = new Hono()
  .get(
    '/customer-timeline-custom-events',
    getCustomerTimelineCustomEventsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/customer-timeline-custom-events',
    postCustomerTimelineCustomEventsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/customer-timeline-custom-events/:id',
    getCustomerTimelineCustomEventsIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
