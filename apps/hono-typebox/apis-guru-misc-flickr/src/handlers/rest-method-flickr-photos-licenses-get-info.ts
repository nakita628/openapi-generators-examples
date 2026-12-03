import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const restMethodFlickrPhotosLicensesGetInfoHandler = new Hono().get(
  '/rest?method=flickr.photos.licenses.getInfo',
  tbValidator('query', Type.Object({ api_key: Type.String() })),
  (c) => { throw new Error('Not implemented') },
)
