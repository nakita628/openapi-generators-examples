import { Hono } from 'hono'
import {
  getPoliciesHandler,
  postPoliciesHandler,
  getPoliciesPolicyIdIndexHandler,
  deletePoliciesPolicyIdIndexHandler,
  patchPoliciesPolicyIdHandler,
} from '../routes'

export const policiesHandler = new Hono()
  .get(
    '/policies',
    getPoliciesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/policies',
    postPoliciesHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/policies/:policyId/',
    getPoliciesPolicyIdIndexHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/policies/:policyId/',
    deletePoliciesPolicyIdIndexHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/policies/:policyId',
    patchPoliciesPolicyIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
