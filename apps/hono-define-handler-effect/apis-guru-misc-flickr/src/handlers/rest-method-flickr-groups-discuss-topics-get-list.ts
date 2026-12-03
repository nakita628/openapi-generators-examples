import { Hono } from 'hono'
import { getRestMethodFlickrGroupsDiscussTopicsGetListHandler } from '../routes'

export const restMethodFlickrGroupsDiscussTopicsGetListHandler = new Hono().get(
  '/rest?method=flickr.groups.discuss.topics.getList',
  getRestMethodFlickrGroupsDiscussTopicsGetListHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
