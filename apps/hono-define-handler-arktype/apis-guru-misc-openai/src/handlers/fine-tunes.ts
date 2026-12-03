import { Hono } from 'hono'
import {
  getFineTunesHandler,
  postFineTunesHandler,
  getFineTunesFineTuneIdHandler,
  postFineTunesFineTuneIdCancelHandler,
  getFineTunesFineTuneIdEventsHandler,
} from '../routes'

export const fineTunesHandler = new Hono()
  .get(
    '/fine-tunes',
    getFineTunesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/fine-tunes',
    postFineTunesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/fine-tunes/:fine_tune_id',
    getFineTunesFineTuneIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/fine-tunes/:fine_tune_id/cancel',
    postFineTunesFineTuneIdCancelHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/fine-tunes/:fine_tune_id/events',
    getFineTunesFineTuneIdEventsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
