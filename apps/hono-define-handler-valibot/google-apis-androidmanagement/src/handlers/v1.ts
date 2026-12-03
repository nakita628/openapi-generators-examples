import { Hono } from 'hono'
import {
  getV1EnterprisesHandler,
  postV1EnterprisesHandler,
  postV1SignupUrlsHandler,
  getV1NameHandler,
  deleteV1NameHandler,
  patchV1NameHandler,
  postV1NameCancelHandler,
  postV1NameIssueCommandHandler,
  getV1ParentDevicesHandler,
  getV1ParentEnrollmentTokensHandler,
  postV1ParentEnrollmentTokensHandler,
  getV1ParentPoliciesHandler,
  getV1ParentWebAppsHandler,
  postV1ParentWebAppsHandler,
  postV1ParentWebTokensHandler,
} from '../routes'

export const v1Handler = new Hono()
  .get(
    '/v1/enterprises',
    getV1EnterprisesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/enterprises',
    postV1EnterprisesHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/signupUrls',
    postV1SignupUrlsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/:name',
    getV1NameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/:name',
    deleteV1NameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v1/:name',
    patchV1NameHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/:name:cancel',
    postV1NameCancelHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/:name:issueCommand',
    postV1NameIssueCommandHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/:parent/devices',
    getV1ParentDevicesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/:parent/enrollmentTokens',
    getV1ParentEnrollmentTokensHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/:parent/enrollmentTokens',
    postV1ParentEnrollmentTokensHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/:parent/policies',
    getV1ParentPoliciesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/:parent/webApps',
    getV1ParentWebAppsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/:parent/webApps',
    postV1ParentWebAppsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/:parent/webTokens',
    postV1ParentWebTokensHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
