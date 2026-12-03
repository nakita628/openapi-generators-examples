import { Hono } from 'hono'
import { postPutResourcePolicyHandler } from '../routes'

export const putResourcePolicyHandler = new Hono().post(
  '/PutResourcePolicy',
  postPutResourcePolicyHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
