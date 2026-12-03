import { Hono } from 'hono'
import {
  getProvidersLyricsLyricIdHandler,
  getProvidersSubtitlesSubtitlesSubtitleIdHandler,
} from '../routes'

export const providersHandler = new Hono()
  .get(
    '/Providers/Lyrics/:lyricId',
    getProvidersLyricsLyricIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Providers/Subtitles/Subtitles/:subtitleId',
    getProvidersSubtitlesSubtitlesSubtitleIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
