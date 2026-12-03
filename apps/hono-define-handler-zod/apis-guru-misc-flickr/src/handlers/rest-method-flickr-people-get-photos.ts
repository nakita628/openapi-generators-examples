import { Hono } from 'hono'
import { getRestMethodFlickrPeopleGetPhotosHandler } from '../routes'

export const restMethodFlickrPeopleGetPhotosHandler = new Hono().get(
  '/rest?method=flickr.people.getPhotos',
  getRestMethodFlickrPeopleGetPhotosHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
