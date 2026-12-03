import { Hono } from 'hono'
import {
  getMeHandler,
  getMeAnswersHandler,
  getMeAssociatedHandler,
  getMeBadgesHandler,
  getMeCommentsHandler,
  getMeCommentsToIdHandler,
  getMeFavoritesHandler,
  getMeInboxHandler,
  getMeInboxUnreadHandler,
  getMeMentionedHandler,
  getMeMergesHandler,
  getMeNotificationsHandler,
  getMeNotificationsUnreadHandler,
  getMePrivilegesHandler,
  getMeQuestionsHandler,
  getMeQuestionsFeaturedHandler,
  getMeQuestionsNoAnswersHandler,
  getMeQuestionsUnacceptedHandler,
  getMeQuestionsUnansweredHandler,
  getMeReputationHandler,
  getMeReputationHistoryHandler,
  getMeReputationHistoryFullHandler,
  getMeSuggestedEditsHandler,
  getMeTagsHandler,
  getMeTagsTagsTopAnswersHandler,
  getMeTagsTagsTopQuestionsHandler,
  getMeTimelineHandler,
  getMeTopAnswerTagsHandler,
  getMeTopQuestionTagsHandler,
  getMeWritePermissionsHandler,
} from '../routes'

export const meHandler = new Hono()
  .get(
    '/me',
    getMeHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/me/answers',
    getMeAnswersHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/me/associated',
    getMeAssociatedHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/me/badges',
    getMeBadgesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/me/comments',
    getMeCommentsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/me/comments/:toId',
    getMeCommentsToIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/me/favorites',
    getMeFavoritesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/me/inbox',
    getMeInboxHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/me/inbox/unread',
    getMeInboxUnreadHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/me/mentioned',
    getMeMentionedHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/me/merges',
    getMeMergesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/me/notifications',
    getMeNotificationsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/me/notifications/unread',
    getMeNotificationsUnreadHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/me/privileges',
    getMePrivilegesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/me/questions',
    getMeQuestionsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/me/questions/featured',
    getMeQuestionsFeaturedHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/me/questions/no-answers',
    getMeQuestionsNoAnswersHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/me/questions/unaccepted',
    getMeQuestionsUnacceptedHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/me/questions/unanswered',
    getMeQuestionsUnansweredHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/me/reputation',
    getMeReputationHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/me/reputation-history',
    getMeReputationHistoryHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/me/reputation-history/full',
    getMeReputationHistoryFullHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/me/suggested-edits',
    getMeSuggestedEditsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/me/tags',
    getMeTagsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/me/tags/:tags/top-answers',
    getMeTagsTagsTopAnswersHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/me/tags/:tags/top-questions',
    getMeTagsTagsTopQuestionsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/me/timeline',
    getMeTimelineHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/me/top-answer-tags',
    getMeTopAnswerTagsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/me/top-question-tags',
    getMeTopQuestionTagsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/me/write-permissions',
    getMeWritePermissionsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
