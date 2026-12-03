import { Hono } from 'hono'
import { postPostReviewHandler } from '../routes'

export const postReviewHandler = new Hono().post(
  '/post-review',
  postPostReviewHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
)
