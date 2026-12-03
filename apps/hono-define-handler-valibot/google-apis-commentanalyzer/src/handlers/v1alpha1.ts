import { Hono } from 'hono'
import {
  postV1alpha1CommentsAnalyzeHandler,
  postV1alpha1CommentsSuggestscoreHandler,
} from '../routes'

export const v1alpha1Handler = new Hono()
  .post(
    '/v1alpha1/comments:analyze',
    postV1alpha1CommentsAnalyzeHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1alpha1/comments:suggestscore',
    postV1alpha1CommentsSuggestscoreHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
