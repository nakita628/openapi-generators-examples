import { Hono } from 'hono'
import {
  getV1beta1NameHandler,
  deleteV1beta1NameHandler,
  patchV1beta1NameHandler,
  getV1beta1NameOperationsHandler,
  postV1beta1NameAcknowledgeHandler,
  postV1beta1NameRestrictAllowedResourcesHandler,
  getV1beta1ParentViolationsHandler,
  getV1beta1ParentWorkloadsHandler,
  postV1beta1ParentWorkloadsHandler,
  getV1beta1ProjectTargetAnalyzeWorkloadMoveHandler,
  getV1beta1SourceTargetAnalyzeWorkloadMoveHandler,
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
  .patch(
    '/v1beta1/:name',
    patchV1beta1NameHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1beta1/:name/operations',
    getV1beta1NameOperationsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1beta1/:name:acknowledge',
    postV1beta1NameAcknowledgeHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1beta1/:name:restrictAllowedResources',
    postV1beta1NameRestrictAllowedResourcesHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1beta1/:parent/violations',
    getV1beta1ParentViolationsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1beta1/:parent/workloads',
    getV1beta1ParentWorkloadsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1beta1/:parent/workloads',
    postV1beta1ParentWorkloadsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1beta1/:project/:target:analyzeWorkloadMove',
    getV1beta1ProjectTargetAnalyzeWorkloadMoveHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1beta1/:source/:target:analyzeWorkloadMove',
    getV1beta1SourceTargetAnalyzeWorkloadMoveHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
