import { Hono } from 'hono'
import {
  getV1betaAccessPoliciesHandler,
  postV1betaAccessPoliciesHandler,
  getV1betaNameHandler,
  deleteV1betaNameHandler,
  patchV1betaNameHandler,
  getV1betaParentAccessLevelsHandler,
  postV1betaParentAccessLevelsHandler,
  getV1betaParentServicePerimetersHandler,
  postV1betaParentServicePerimetersHandler,
} from '../routes'

export const v1betaHandler = new Hono()
  .get(
    '/v1beta/accessPolicies',
    getV1betaAccessPoliciesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1beta/accessPolicies',
    postV1betaAccessPoliciesHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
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
  .get(
    '/v1beta/:parent/accessLevels',
    getV1betaParentAccessLevelsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1beta/:parent/accessLevels',
    postV1betaParentAccessLevelsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1beta/:parent/servicePerimeters',
    getV1betaParentServicePerimetersHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1beta/:parent/servicePerimeters',
    postV1betaParentServicePerimetersHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
