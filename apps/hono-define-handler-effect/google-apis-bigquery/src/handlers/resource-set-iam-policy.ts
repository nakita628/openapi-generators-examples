import { Hono } from 'hono'
import { postResourceSetIamPolicyHandler } from '../routes'

export const resourceSetIamPolicyHandler = new Hono().post(
  '/:resource:setIamPolicy',
  postResourceSetIamPolicyHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
)
