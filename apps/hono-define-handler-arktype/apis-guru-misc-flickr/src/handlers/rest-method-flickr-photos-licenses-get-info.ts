import { Hono } from 'hono'
import { getRestMethodFlickrPhotosLicensesGetInfoHandler } from '../routes'

export const restMethodFlickrPhotosLicensesGetInfoHandler = new Hono().get(
  '/rest?method=flickr.photos.licenses.getInfo',
  getRestMethodFlickrPhotosLicensesGetInfoHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
