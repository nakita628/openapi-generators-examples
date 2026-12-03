import { Hono } from 'hono'
import { postAudioTranscriptionsHandler, postAudioTranslationsHandler } from '../routes'

export const audioHandler = new Hono()
  .post(
    '/audio/transcriptions',
    postAudioTranscriptionsHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/audio/translations',
    postAudioTranslationsHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
