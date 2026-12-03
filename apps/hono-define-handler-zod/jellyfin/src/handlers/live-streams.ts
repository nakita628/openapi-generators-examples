import { Hono } from 'hono'
import { postLiveStreamsCloseHandler, postLiveStreamsOpenHandler } from '../routes'

export const liveStreamsHandler = new Hono()
  .post(
    '/LiveStreams/Close',
    postLiveStreamsCloseHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/LiveStreams/Open',
    postLiveStreamsOpenHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
