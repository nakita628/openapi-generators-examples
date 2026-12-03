import { Hono } from 'hono'
import { postResourceGetIamPolicyHandler } from '../routes'

export const resourceGetIamPolicyHandler = new Hono().post(
  '/:resource:getIamPolicy',
  postResourceGetIamPolicyHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
)
