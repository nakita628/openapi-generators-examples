import { Hono } from 'hono'
import {
  getLegalHoldPoliciesHandler,
  postLegalHoldPoliciesHandler,
  getLegalHoldPoliciesLegalHoldPolicyIdHandler,
  putLegalHoldPoliciesLegalHoldPolicyIdHandler,
  deleteLegalHoldPoliciesLegalHoldPolicyIdHandler,
} from '../routes'

export const legalHoldPoliciesHandler = new Hono()
  .get(
    '/legal_hold_policies',
    getLegalHoldPoliciesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/legal_hold_policies',
    postLegalHoldPoliciesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/legal_hold_policies/:legal_hold_policy_id',
    getLegalHoldPoliciesLegalHoldPolicyIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/legal_hold_policies/:legal_hold_policy_id',
    putLegalHoldPoliciesLegalHoldPolicyIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/legal_hold_policies/:legal_hold_policy_id',
    deleteLegalHoldPoliciesLegalHoldPolicyIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
