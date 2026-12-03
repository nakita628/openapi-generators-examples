import { Hono } from 'hono'
import { putTargetPoliciesPolicyNameHandler, postTargetPoliciesPolicyNameHandler } from '../routes'

export const targetPoliciesHandler = new Hono()
  .put(
    '/target-policies/:policyName',
    putTargetPoliciesPolicyNameHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/target-policies/:policyName',
    postTargetPoliciesPolicyNameHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
