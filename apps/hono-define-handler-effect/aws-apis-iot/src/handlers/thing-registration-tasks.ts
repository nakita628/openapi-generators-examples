import { Hono } from 'hono'
import {
  getThingRegistrationTasksTaskIdHandler,
  getThingRegistrationTasksTaskIdReportsReportTypeHandler,
  getThingRegistrationTasksHandler,
  postThingRegistrationTasksHandler,
  putThingRegistrationTasksTaskIdCancelHandler,
} from '../routes'

export const thingRegistrationTasksHandler = new Hono()
  .get(
    '/thing-registration-tasks/:taskId',
    getThingRegistrationTasksTaskIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/thing-registration-tasks/:taskId/reports#reportType',
    getThingRegistrationTasksTaskIdReportsReportTypeHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/thing-registration-tasks',
    getThingRegistrationTasksHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/thing-registration-tasks',
    postThingRegistrationTasksHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/thing-registration-tasks/:taskId/cancel',
    putThingRegistrationTasksTaskIdCancelHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
