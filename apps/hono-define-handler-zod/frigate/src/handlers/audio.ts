import { Hono } from 'hono'
import { putAudioTranscribeHandler } from '../routes'

export const audioHandler = new Hono().put(
  '/audio/transcribe',
  putAudioTranscribeHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
