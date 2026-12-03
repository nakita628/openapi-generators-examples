import { Hono } from 'hono'
import {
  getSightingsIndexEventIdHandler,
  postSightingsAddHandler,
  postSightingsAddAttributeIdHandler,
  postSightingsDeleteSightingIdHandler,
} from '../routes'

export const sightingsHandler = new Hono()
  .get(
    '/sightings/index/:eventId',
    getSightingsIndexEventIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/sightings/add',
    postSightingsAddHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/sightings/add/:attributeId',
    postSightingsAddAttributeIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/sightings/delete/:sightingId',
    postSightingsDeleteSightingIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
