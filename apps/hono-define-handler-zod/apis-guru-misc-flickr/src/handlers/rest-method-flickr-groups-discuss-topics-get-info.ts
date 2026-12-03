import { Hono } from 'hono'
import { getRestMethodFlickrGroupsDiscussTopicsGetInfoHandler } from '../routes'

export const restMethodFlickrGroupsDiscussTopicsGetInfoHandler = new Hono().get(
  '/rest?method=flickr.groups.discuss.topics.getInfo',
  getRestMethodFlickrGroupsDiscussTopicsGetInfoHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
