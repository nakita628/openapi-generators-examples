import { Hono } from 'hono'
import { postQueryV1QueryBackendServiceInvokeHandler } from '../routes'

export const queryV1QueryBackendServiceHandler = new Hono().post(
  '/query.v1.QueryBackendService/Invoke',
  postQueryV1QueryBackendServiceInvokeHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
