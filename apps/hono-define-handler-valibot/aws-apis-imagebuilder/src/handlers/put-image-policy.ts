import { Hono } from 'hono'
import { putPutImagePolicyHandler } from '../routes'

export const putImagePolicyHandler = new Hono().put(
  '/PutImagePolicy',
  putPutImagePolicyHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
