import { Hono } from 'hono'
import {
  postCodereviewsHandler,
  getCodereviewsCodeReviewArnHandler,
  getCodereviewsCodeReviewArnRecommendationsHandler,
} from '../routes'

export const codereviewsHandler = new Hono()
  .post(
    '/codereviews',
    postCodereviewsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/codereviews/:CodeReviewArn',
    getCodereviewsCodeReviewArnHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/codereviews/:CodeReviewArn/Recommendations',
    getCodereviewsCodeReviewArnRecommendationsHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
