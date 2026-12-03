import { Hono } from 'hono'
import {
  getStoriesHandler,
  postStoriesHandler,
  getStoriesStoryIdHandler,
  putStoriesStoryIdLikeHandler,
  putStoriesStoryIdUnlikeHandler,
  postStoriesStoryIdViewedHandler,
} from '../routes'

export const storiesHandler = new Hono()
  .get(
    '/stories',
    getStoriesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/stories',
    postStoriesHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/stories/:story_id',
    getStoriesStoryIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/stories/:story_id/like',
    putStoriesStoryIdLikeHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/stories/:story_id/unlike',
    putStoriesStoryIdUnlikeHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/stories/:story_id/viewed',
    postStoriesStoryIdViewedHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
