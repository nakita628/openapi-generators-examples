import { Hono } from 'hono'
import { postCodereviewsProjectIdHandler, getCodereviewsReviewIdHandler } from '../routes'

export const codereviewsHandler = new Hono()
  .post(
    '/codereviews/:project-id',
    postCodereviewsProjectIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/codereviews/:review-id',
    getCodereviewsReviewIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
