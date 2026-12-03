import { Hono } from 'hono'
import {
  getAccessPoliciesHandler,
  postAccessPoliciesHandler,
  getAccessPoliciesAccessPolicyIdHandler,
  putAccessPoliciesAccessPolicyIdHandler,
  deleteAccessPoliciesAccessPolicyIdHandler,
} from '../routes'

export const accessPoliciesHandler = new Hono()
  .get(
    '/access-policies',
    getAccessPoliciesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/access-policies',
    postAccessPoliciesHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/access-policies/:accessPolicyId',
    getAccessPoliciesAccessPolicyIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/access-policies/:accessPolicyId',
    putAccessPoliciesAccessPolicyIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/access-policies/:accessPolicyId',
    deleteAccessPoliciesAccessPolicyIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
