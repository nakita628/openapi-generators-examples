import { Hono } from 'hono'
import {
  getRetentionPoliciesHandler,
  postRetentionPoliciesHandler,
  getRetentionPoliciesRetentionPolicyIdHandler,
  putRetentionPoliciesRetentionPolicyIdHandler,
  deleteRetentionPoliciesRetentionPolicyIdHandler,
  getRetentionPoliciesRetentionPolicyIdAssignmentsHandler,
} from '../routes'

export const retentionPoliciesHandler = new Hono()
  .get(
    '/retention_policies',
    getRetentionPoliciesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/retention_policies',
    postRetentionPoliciesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/retention_policies/:retention_policy_id',
    getRetentionPoliciesRetentionPolicyIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/retention_policies/:retention_policy_id',
    putRetentionPoliciesRetentionPolicyIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/retention_policies/:retention_policy_id',
    deleteRetentionPoliciesRetentionPolicyIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/retention_policies/:retention_policy_id/assignments',
    getRetentionPoliciesRetentionPolicyIdAssignmentsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
