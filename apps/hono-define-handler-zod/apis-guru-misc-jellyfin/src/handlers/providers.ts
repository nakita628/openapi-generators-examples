import { Hono } from 'hono'
import { getProvidersSubtitlesSubtitlesIdHandler } from '../routes'

export const providersHandler = new Hono().get(
  '/Providers/Subtitles/Subtitles/:id',
  getProvidersSubtitlesSubtitlesIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
)
