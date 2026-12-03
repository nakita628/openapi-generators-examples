import { Hono } from 'hono'
import {
  getV1NameHandler,
  deleteV1NameHandler,
  getV1NameLocationsHandler,
  getV1NameOperationsHandler,
  postV1NameCancelHandler,
  getV1ParentJobsHandler,
  postV1ParentJobsHandler,
  postV1ParentStateReportHandler,
  getV1ParentTasksHandler,
} from '../routes'

export const v1Handler = new Hono()
  .get(
    '/v1/:name',
    getV1NameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/:name',
    deleteV1NameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/:name/locations',
    getV1NameLocationsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/:name/operations',
    getV1NameOperationsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/:name:cancel',
    postV1NameCancelHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/:parent/jobs',
    getV1ParentJobsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/:parent/jobs',
    postV1ParentJobsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/:parent/state:report',
    postV1ParentStateReportHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/:parent/tasks',
    getV1ParentTasksHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
