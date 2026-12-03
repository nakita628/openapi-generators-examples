import { Hono } from 'hono'
import {
  getCallsHandler,
  getCallsCallIdHandler,
  getCallsCallIdRecordingHandler,
  getCallsIdTranscriptHandler,
  postCallsSearchHandler,
} from '../routes'

export const callsHandler = new Hono()
  .get(
    '/calls',
    getCallsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/calls/:call_id',
    getCallsCallIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/calls/:call_id/recording',
    getCallsCallIdRecordingHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/calls/:id/transcript',
    getCallsIdTranscriptHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/calls/search',
    postCallsSearchHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
