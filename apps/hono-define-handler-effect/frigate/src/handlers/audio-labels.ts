import { Hono } from 'hono'
import { getAudioLabelsHandler } from '../routes'

export const audioLabelsHandler = new Hono().get(
  '/audio_labels',
  getAudioLabelsHandler(async (c) => { throw new Error('Not implemented') }),
)
