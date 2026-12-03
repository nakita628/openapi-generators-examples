import { Hono } from 'hono'
import {
  getActivitiesHandler,
  postActivitiesHandler,
  getActivitiesStatisticsHandler,
  deleteActivitiesIdHandler,
} from '../routes'

export const activitiesHandler = new Hono()
  .get(
    '/activities',
    getActivitiesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/activities',
    postActivitiesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/activities/statistics',
    getActivitiesStatisticsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/activities/:id',
    deleteActivitiesIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
