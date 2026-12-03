import { Hono } from 'hono'
import {
  getImagesGeneralHandler,
  getImagesGeneralNameTypeHandler,
  getImagesMediaInfoHandler,
  getImagesMediaInfoThemeNameHandler,
  getImagesRatingsHandler,
  getImagesRatingsThemeNameHandler,
  getImagesRemoteHandler,
} from '../routes'

export const imagesHandler = new Hono()
  .get(
    '/Images/General',
    getImagesGeneralHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Images/General/:name/:type',
    getImagesGeneralNameTypeHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Images/MediaInfo',
    getImagesMediaInfoHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Images/MediaInfo/:theme/:name',
    getImagesMediaInfoThemeNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Images/Ratings',
    getImagesRatingsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Images/Ratings/:theme/:name',
    getImagesRatingsThemeNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Images/Remote',
    getImagesRemoteHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
