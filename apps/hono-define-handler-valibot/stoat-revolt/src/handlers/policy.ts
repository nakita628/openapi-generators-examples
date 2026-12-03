import { Hono } from 'hono'
import { postPolicyAcknowledgeHandler } from '../routes'

export const policyHandler = new Hono().post(
  '/policy/acknowledge',
  postPolicyAcknowledgeHandler(async (c) => { throw new Error('Not implemented') }),
)
