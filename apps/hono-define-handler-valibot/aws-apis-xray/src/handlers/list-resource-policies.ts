import { Hono } from 'hono'
import { postListResourcePoliciesHandler } from '../routes'

export const listResourcePoliciesHandler = new Hono().post(
  '/ListResourcePolicies',
  postListResourcePoliciesHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
