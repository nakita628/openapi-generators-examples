import { Hono } from 'hono'
import {
  getStoriesStoryGidHandler,
  putStoriesStoryGidHandler,
  deleteStoriesStoryGidHandler,
} from '../routes'

export const storiesHandler = new Hono()
  .get(
    '/stories/:story_gid',
    getStoriesStoryGidHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/stories/:story_gid',
    putStoriesStoryGidHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/stories/:story_gid',
    deleteStoriesStoryGidHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
