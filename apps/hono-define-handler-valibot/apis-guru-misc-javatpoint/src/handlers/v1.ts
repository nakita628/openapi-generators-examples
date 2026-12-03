import { Hono } from 'hono'
import { postV1ParentMessagesSendHandler } from '../routes'

export const v1Handler = new Hono().post(
  '/v1/:parent/messages:send',
  postV1ParentMessagesSendHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
)
