import { Hono } from 'hono'
import { postGetDASHStreamingSessionURLHandler } from '../routes'

export const getDashStreamingSessionUrlHandler = new Hono().post(
  '/getDASHStreamingSessionURL',
  postGetDASHStreamingSessionURLHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
