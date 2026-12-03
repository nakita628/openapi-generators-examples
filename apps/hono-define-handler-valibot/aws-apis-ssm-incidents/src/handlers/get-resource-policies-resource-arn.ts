import { Hono } from 'hono'
import { postGetResourcePoliciesResourceArnHandler } from '../routes'

export const getResourcePoliciesResourceArnHandler = new Hono().post(
  '/getResourcePolicies#resourceArn',
  postGetResourcePoliciesResourceArnHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
