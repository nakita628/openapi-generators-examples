import { Hono } from 'hono'
import { getScalingPoliciesHandler, getScalingPolicyPolicyIDHandler } from '../routes'

export const scalingHandler = new Hono()
  .get(
    '/scaling/policies',
    getScalingPoliciesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/scaling/policy/:policyID',
    getScalingPolicyPolicyIDHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
