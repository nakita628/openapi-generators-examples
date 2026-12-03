import { Hono } from 'hono'
import {
  postScrobblePauseHandler,
  postScrobbleStartHandler,
  postScrobbleStopHandler,
} from '../routes'

export const scrobbleHandler = new Hono()
  .post(
    '/scrobble/pause',
    postScrobblePauseHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/scrobble/start',
    postScrobbleStartHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/scrobble/stop',
    postScrobbleStopHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
