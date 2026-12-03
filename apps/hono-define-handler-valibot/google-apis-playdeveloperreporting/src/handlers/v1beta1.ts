import { Hono } from 'hono'
import {
  getV1beta1NameHandler,
  postV1beta1NameQueryHandler,
  getV1beta1ParentAnomaliesHandler,
  getV1beta1ParentErrorIssuesSearchHandler,
  getV1beta1ParentErrorReportsSearchHandler,
} from '../routes'

export const v1beta1Handler = new Hono()
  .get(
    '/v1beta1/:name',
    getV1beta1NameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1beta1/:name:query',
    postV1beta1NameQueryHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1beta1/:parent/anomalies',
    getV1beta1ParentAnomaliesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1beta1/:parent/errorIssues:search',
    getV1beta1ParentErrorIssuesSearchHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1beta1/:parent/errorReports:search',
    getV1beta1ParentErrorReportsSearchHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
