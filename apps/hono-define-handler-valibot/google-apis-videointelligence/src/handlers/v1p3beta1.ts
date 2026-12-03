import { Hono } from 'hono'
import { postV1p3beta1VideosAnnotateHandler } from '../routes'

export const v1p3beta1Handler = new Hono().post(
  '/v1p3beta1/videos:annotate',
  postV1p3beta1VideosAnnotateHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
)
