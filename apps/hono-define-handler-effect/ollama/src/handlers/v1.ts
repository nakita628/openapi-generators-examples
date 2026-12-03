import { Hono } from 'hono'
import { postV1SystemoneHandler } from '../routes'

export const v1Handler = new Hono().post(
  '/v1/systemone',
  postV1SystemoneHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
