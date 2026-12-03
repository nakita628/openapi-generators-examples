import { Hono } from 'hono'
import { postGetHLSStreamingSessionURLHandler } from '../routes'

export const getHlsStreamingSessionUrlHandler = new Hono().post(
  '/getHLSStreamingSessionURL',
  postGetHLSStreamingSessionURLHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
