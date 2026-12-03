import { Hono } from 'hono'
import { getRestMethodFlickrPeopleGetInfoHandler } from '../routes'

export const restMethodFlickrPeopleGetInfoHandler = new Hono().get(
  '/rest?method=flickr.people.getInfo',
  getRestMethodFlickrPeopleGetInfoHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
