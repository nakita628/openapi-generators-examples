import { Hono } from 'hono'
import {
  getGenresHandler,
  getGenresGenreNameHandler,
  getGenresNameImagesImageTypeHandler,
  headGenresNameImagesImageTypeHandler,
  getGenresNameImagesImageTypeImageIndexHandler,
  headGenresNameImagesImageTypeImageIndexHandler,
} from '../routes'

export const genresHandler = new Hono()
  .get(
    '/Genres',
    getGenresHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Genres/:genreName',
    getGenresGenreNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Genres/:name/Images/:imageType',
    getGenresNameImagesImageTypeHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .on(
    'HEAD',
    '/Genres/:name/Images/:imageType',
    headGenresNameImagesImageTypeHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Genres/:name/Images/:imageType/:imageIndex',
    getGenresNameImagesImageTypeImageIndexHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .on(
    'HEAD',
    '/Genres/:name/Images/:imageType/:imageIndex',
    headGenresNameImagesImageTypeImageIndexHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
