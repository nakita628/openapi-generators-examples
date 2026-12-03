import { Hono } from 'hono'
import {
  postIntentAddMediaHandler,
  postIntentPlayMediaHandler,
  postIntentUpdateMediaAffinityHandler,
} from '../routes'

export const intentHandler = new Hono()
  .post(
    '/intent/addMedia',
    postIntentAddMediaHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/intent/playMedia',
    postIntentPlayMediaHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/intent/updateMediaAffinity',
    postIntentUpdateMediaAffinityHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
