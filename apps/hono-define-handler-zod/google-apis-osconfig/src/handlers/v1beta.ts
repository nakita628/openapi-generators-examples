import { Hono } from 'hono'
import {
  postV1betaInstanceLookupEffectiveGuestPolicyHandler,
  getV1betaNameHandler,
  deleteV1betaNameHandler,
  patchV1betaNameHandler,
  postV1betaNameCancelHandler,
  postV1betaNamePauseHandler,
  postV1betaNameResumeHandler,
  getV1betaParentGuestPoliciesHandler,
  postV1betaParentGuestPoliciesHandler,
  getV1betaParentInstanceDetailsHandler,
  getV1betaParentPatchDeploymentsHandler,
  postV1betaParentPatchDeploymentsHandler,
  getV1betaParentPatchJobsHandler,
  postV1betaParentPatchJobsExecuteHandler,
} from '../routes'

export const v1betaHandler = new Hono()
  .post(
    '/v1beta/:instance:lookupEffectiveGuestPolicy',
    postV1betaInstanceLookupEffectiveGuestPolicyHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1beta/:name',
    getV1betaNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1beta/:name',
    deleteV1betaNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v1beta/:name',
    patchV1betaNameHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1beta/:name:cancel',
    postV1betaNameCancelHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1beta/:name:pause',
    postV1betaNamePauseHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1beta/:name:resume',
    postV1betaNameResumeHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1beta/:parent/guestPolicies',
    getV1betaParentGuestPoliciesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1beta/:parent/guestPolicies',
    postV1betaParentGuestPoliciesHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1beta/:parent/instanceDetails',
    getV1betaParentInstanceDetailsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1beta/:parent/patchDeployments',
    getV1betaParentPatchDeploymentsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1beta/:parent/patchDeployments',
    postV1betaParentPatchDeploymentsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1beta/:parent/patchJobs',
    getV1betaParentPatchJobsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1beta/:parent/patchJobs:execute',
    postV1betaParentPatchJobsExecuteHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
