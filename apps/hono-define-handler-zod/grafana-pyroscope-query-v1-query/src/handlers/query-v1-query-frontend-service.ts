import { Hono } from 'hono'
import { postQueryV1QueryFrontendServiceQueryHandler } from '../routes'

export const queryV1QueryFrontendServiceHandler = new Hono().post(
  '/query.v1.QueryFrontendService/Query',
  postQueryV1QueryFrontendServiceQueryHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
