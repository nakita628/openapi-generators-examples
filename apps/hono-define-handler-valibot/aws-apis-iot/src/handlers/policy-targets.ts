import { Hono } from 'hono'
import { postPolicyTargetsPolicyNameHandler } from '../routes'

export const policyTargetsHandler = new Hono().post(
  '/policy-targets/:policyName',
  postPolicyTargetsPolicyNameHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
)
