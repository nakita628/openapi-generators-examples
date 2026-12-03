import { Hono } from 'hono'
import { postDeleteResourcePolicyHandler } from '../routes'

export const deleteResourcePolicyHandler = new Hono().post(
  '/deleteResourcePolicy',
  postDeleteResourcePolicyHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
