import { Hono } from 'hono'
import {
  getMusicGenresHandler,
  getMusicGenresGenreNameHandler,
  getMusicGenresIdInstantMixHandler,
  getMusicGenresNameImagesImageTypeHandler,
  headMusicGenresNameImagesImageTypeHandler,
  getMusicGenresNameImagesImageTypeImageIndexHandler,
  headMusicGenresNameImagesImageTypeImageIndexHandler,
  getMusicGenresNameInstantMixHandler,
} from '../routes'

export const musicGenresHandler = new Hono()
  .get(
    '/MusicGenres',
    getMusicGenresHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/MusicGenres/:genreName',
    getMusicGenresGenreNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/MusicGenres/:id/InstantMix',
    getMusicGenresIdInstantMixHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/MusicGenres/:name/Images/:imageType',
    getMusicGenresNameImagesImageTypeHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .on(
    'HEAD',
    '/MusicGenres/:name/Images/:imageType',
    headMusicGenresNameImagesImageTypeHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/MusicGenres/:name/Images/:imageType/:imageIndex',
    getMusicGenresNameImagesImageTypeImageIndexHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .on(
    'HEAD',
    '/MusicGenres/:name/Images/:imageType/:imageIndex',
    headMusicGenresNameImagesImageTypeImageIndexHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/MusicGenres/:name/InstantMix',
    getMusicGenresNameInstantMixHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
