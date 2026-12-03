import { Hono } from 'hono'
import { postPutResourcePolicyHandler } from '../routes'

export const putResourcePolicyHandler = new Hono().post(
  '/putResourcePolicy',
  postPutResourcePolicyHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
