import { Hono } from 'hono'
import { getRestMethodFlickrGroupsDiscussRepliesGetInfoHandler } from '../routes'

export const restMethodFlickrGroupsDiscussRepliesGetInfoHandler = new Hono().get(
  '/rest?method=flickr.groups.discuss.replies.getInfo',
  getRestMethodFlickrGroupsDiscussRepliesGetInfoHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
