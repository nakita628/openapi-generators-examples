import { Hono } from 'hono'
import { getPlaceLookupPlaceLookupIDPhotoPhotoIDContentHandler } from '../routes'

export const placeLookupHandler = new Hono().get(
  '/place-lookup/:place-lookupID/photo/:photoID/content',
  getPlaceLookupPlaceLookupIDPhotoPhotoIDContentHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
)
