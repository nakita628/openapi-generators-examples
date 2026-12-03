import { Hono } from 'hono'
import {
  getV3p1beta1NameHandler,
  deleteV3p1beta1NameHandler,
  patchV3p1beta1NameHandler,
  getV3p1beta1NameCompleteHandler,
  postV3p1beta1ParentClientEventsHandler,
  getV3p1beta1ParentCompaniesHandler,
  postV3p1beta1ParentCompaniesHandler,
  getV3p1beta1ParentJobsHandler,
  postV3p1beta1ParentJobsHandler,
  postV3p1beta1ParentJobsBatchDeleteHandler,
  postV3p1beta1ParentJobsSearchHandler,
  postV3p1beta1ParentJobsSearchForAlertHandler,
} from '../routes'

export const v3p1beta1Handler = new Hono()
  .get(
    '/v3p1beta1/:name',
    getV3p1beta1NameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v3p1beta1/:name',
    deleteV3p1beta1NameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v3p1beta1/:name',
    patchV3p1beta1NameHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v3p1beta1/:name:complete',
    getV3p1beta1NameCompleteHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v3p1beta1/:parent/clientEvents',
    postV3p1beta1ParentClientEventsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v3p1beta1/:parent/companies',
    getV3p1beta1ParentCompaniesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v3p1beta1/:parent/companies',
    postV3p1beta1ParentCompaniesHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v3p1beta1/:parent/jobs',
    getV3p1beta1ParentJobsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v3p1beta1/:parent/jobs',
    postV3p1beta1ParentJobsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v3p1beta1/:parent/jobs:batchDelete',
    postV3p1beta1ParentJobsBatchDeleteHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v3p1beta1/:parent/jobs:search',
    postV3p1beta1ParentJobsSearchHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v3p1beta1/:parent/jobs:searchForAlert',
    postV3p1beta1ParentJobsSearchForAlertHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
