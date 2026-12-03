import { Hono } from 'hono'
import { postAttachedPoliciesTargetHandler } from '../routes'

export const attachedPoliciesHandler = new Hono().post(
  '/attached-policies/:target',
  postAttachedPoliciesTargetHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
)
