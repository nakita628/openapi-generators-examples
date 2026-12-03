import { Hono } from 'hono'
import { putPutComponentPolicyHandler } from '../routes'

export const putComponentPolicyHandler = new Hono().put(
  '/PutComponentPolicy',
  putPutComponentPolicyHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
