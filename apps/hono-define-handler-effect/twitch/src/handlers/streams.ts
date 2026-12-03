import { Hono } from 'hono'
import {
  getStreamsKeyHandler,
  getStreamsHandler,
  getStreamsFollowedHandler,
  getStreamsMarkersHandler,
  postStreamsMarkersHandler,
  getStreamsTagsHandler,
} from '../routes'

export const streamsHandler = new Hono()
  .get(
    '/streams/key',
    getStreamsKeyHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/streams',
    getStreamsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/streams/followed',
    getStreamsFollowedHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/streams/markers',
    getStreamsMarkersHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/streams/markers',
    postStreamsMarkersHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/streams/tags',
    getStreamsTagsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
