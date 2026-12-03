import { Hono } from 'hono'
import {
  getPoliciesHandler,
  postPoliciesHandler,
  getPoliciesPolicyIdHandler,
  putPoliciesPolicyIdHandler,
  deletePoliciesPolicyIdHandler,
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
    '/policies/:policyId',
    getPoliciesPolicyIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/policies/:policyId',
    putPoliciesPolicyIdHandler(async (c, { param, query, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/policies/:policyId',
    deletePoliciesPolicyIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
