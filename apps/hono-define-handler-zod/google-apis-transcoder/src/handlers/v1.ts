import { Hono } from 'hono'
import {
  getV1NameHandler,
  deleteV1NameHandler,
  getV1ParentJobTemplatesHandler,
  postV1ParentJobTemplatesHandler,
  getV1ParentJobsHandler,
  postV1ParentJobsHandler,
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
    '/v1/:parent/jobTemplates',
    getV1ParentJobTemplatesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/:parent/jobTemplates',
    postV1ParentJobTemplatesHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/:parent/jobs',
    getV1ParentJobsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/:parent/jobs',
    postV1ParentJobsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
