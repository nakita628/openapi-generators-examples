import { Hono } from 'hono'
import {
  getQuestionsHandler,
  getQuestionsFeaturedHandler,
  getQuestionsNoAnswersHandler,
  getQuestionsUnansweredHandler,
  getQuestionsIdsHandler,
  getQuestionsIdsAnswersHandler,
  getQuestionsIdsCommentsHandler,
  getQuestionsIdsLinkedHandler,
  getQuestionsIdsRelatedHandler,
  getQuestionsIdsTimelineHandler,
} from '../routes'

export const questionsHandler = new Hono()
  .get(
    '/questions',
    getQuestionsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/questions/featured',
    getQuestionsFeaturedHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/questions/no-answers',
    getQuestionsNoAnswersHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/questions/unanswered',
    getQuestionsUnansweredHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/questions/:ids',
    getQuestionsIdsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/questions/:ids/answers',
    getQuestionsIdsAnswersHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/questions/:ids/comments',
    getQuestionsIdsCommentsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/questions/:ids/linked',
    getQuestionsIdsLinkedHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/questions/:ids/related',
    getQuestionsIdsRelatedHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/questions/:ids/timeline',
    getQuestionsIdsTimelineHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
