import { Hono } from 'hono'
import {
  getActivitiesHandler,
  getActivitiesActivityIdHandler,
  getActivitiesActivityIdCommentsHandler,
  getActivitiesActivityIdPeopleCollectionHandler,
} from '../routes'

export const activitiesHandler = new Hono()
  .get(
    '/activities',
    getActivitiesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/activities/:activityId',
    getActivitiesActivityIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/activities/:activityId/comments',
    getActivitiesActivityIdCommentsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/activities/:activityId/people/:collection',
    getActivitiesActivityIdPeopleCollectionHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
