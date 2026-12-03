import { Hono } from 'hono'
import {
  getV1beta1NameHandler,
  deleteV1beta1NameHandler,
  getV1beta1NameOperationsHandler,
  postV1beta1NameCancelHandler,
  postV1beta1NameWaitHandler,
  postV1beta1ParentScansAnalyzePackagesHandler,
  getV1beta1ParentVulnerabilitiesHandler,
} from '../routes'

export const v1beta1Handler = new Hono()
  .get(
    '/v1beta1/:name',
    getV1beta1NameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1beta1/:name',
    deleteV1beta1NameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1beta1/:name/operations',
    getV1beta1NameOperationsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1beta1/:name:cancel',
    postV1beta1NameCancelHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1beta1/:name:wait',
    postV1beta1NameWaitHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1beta1/:parent/scans:analyzePackages',
    postV1beta1ParentScansAnalyzePackagesHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1beta1/:parent/vulnerabilities',
    getV1beta1ParentVulnerabilitiesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
