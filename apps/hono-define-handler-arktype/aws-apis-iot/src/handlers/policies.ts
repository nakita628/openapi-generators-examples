import { Hono } from 'hono'
import {
  getPoliciesPolicyNameHandler,
  postPoliciesPolicyNameHandler,
  deletePoliciesPolicyNameHandler,
  getPoliciesPolicyNameVersionHandler,
  postPoliciesPolicyNameVersionHandler,
  getPoliciesPolicyNameVersionPolicyVersionIdHandler,
  deletePoliciesPolicyNameVersionPolicyVersionIdHandler,
  patchPoliciesPolicyNameVersionPolicyVersionIdHandler,
  getPoliciesHandler,
} from '../routes'

export const policiesHandler = new Hono()
  .get(
    '/policies/:policyName',
    getPoliciesPolicyNameHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/policies/:policyName',
    postPoliciesPolicyNameHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/policies/:policyName',
    deletePoliciesPolicyNameHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/policies/:policyName/version',
    getPoliciesPolicyNameVersionHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/policies/:policyName/version',
    postPoliciesPolicyNameVersionHandler(async (c, { param, query, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/policies/:policyName/version/:policyVersionId',
    getPoliciesPolicyNameVersionPolicyVersionIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/policies/:policyName/version/:policyVersionId',
    deletePoliciesPolicyNameVersionPolicyVersionIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/policies/:policyName/version/:policyVersionId',
    patchPoliciesPolicyNameVersionPolicyVersionIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/policies',
    getPoliciesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
