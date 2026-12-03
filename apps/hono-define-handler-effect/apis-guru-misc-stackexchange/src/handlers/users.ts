import { Hono } from 'hono'
import {
  getUsersHandler,
  getUsersModeratorsHandler,
  getUsersModeratorsElectedHandler,
  getUsersIdsHandler,
  getUsersIdsAnswersHandler,
  getUsersIdsAssociatedHandler,
  getUsersIdsBadgesHandler,
  getUsersIdsCommentsHandler,
  getUsersIdsCommentsToidHandler,
  getUsersIdsFavoritesHandler,
  getUsersIdsMentionedHandler,
  getUsersIdsMergesHandler,
  getUsersIdsQuestionsHandler,
  getUsersIdsQuestionsFeaturedHandler,
  getUsersIdsQuestionsNoAnswersHandler,
  getUsersIdsQuestionsUnacceptedHandler,
  getUsersIdsQuestionsUnansweredHandler,
  getUsersIdsReputationHandler,
  getUsersIdsReputationHistoryHandler,
  getUsersIdsSuggestedEditsHandler,
  getUsersIdsTagsHandler,
  getUsersIdsTimelineHandler,
  getUsersIdInboxHandler,
  getUsersIdInboxUnreadHandler,
  getUsersIdNotificationsHandler,
  getUsersIdNotificationsUnreadHandler,
  getUsersIdPrivilegesHandler,
  getUsersIdReputationHistoryFullHandler,
  getUsersIdTagsTagsTopAnswersHandler,
  getUsersIdTagsTagsTopQuestionsHandler,
  getUsersIdTopAnswerTagsHandler,
  getUsersIdTopQuestionTagsHandler,
  getUsersIdWritePermissionsHandler,
} from '../routes'

export const usersHandler = new Hono()
  .get(
    '/users',
    getUsersHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/moderators',
    getUsersModeratorsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/moderators/elected',
    getUsersModeratorsElectedHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/:ids',
    getUsersIdsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/:ids/answers',
    getUsersIdsAnswersHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/:ids/associated',
    getUsersIdsAssociatedHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/:ids/badges',
    getUsersIdsBadgesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/:ids/comments',
    getUsersIdsCommentsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/:ids/comments/:toid',
    getUsersIdsCommentsToidHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/:ids/favorites',
    getUsersIdsFavoritesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/:ids/mentioned',
    getUsersIdsMentionedHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/:ids/merges',
    getUsersIdsMergesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/:ids/questions',
    getUsersIdsQuestionsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/:ids/questions/featured',
    getUsersIdsQuestionsFeaturedHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/:ids/questions/no-answers',
    getUsersIdsQuestionsNoAnswersHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/:ids/questions/unaccepted',
    getUsersIdsQuestionsUnacceptedHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/:ids/questions/unanswered',
    getUsersIdsQuestionsUnansweredHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/:ids/reputation',
    getUsersIdsReputationHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/:ids/reputation-history',
    getUsersIdsReputationHistoryHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/:ids/suggested-edits',
    getUsersIdsSuggestedEditsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/:ids/tags',
    getUsersIdsTagsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/:ids/timeline',
    getUsersIdsTimelineHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/:id/inbox',
    getUsersIdInboxHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/:id/inbox/unread',
    getUsersIdInboxUnreadHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/:id/notifications',
    getUsersIdNotificationsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/:id/notifications/unread',
    getUsersIdNotificationsUnreadHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/:id/privileges',
    getUsersIdPrivilegesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/:id/reputation-history/full',
    getUsersIdReputationHistoryFullHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/:id/tags/:tags/top-answers',
    getUsersIdTagsTagsTopAnswersHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/:id/tags/:tags/top-questions',
    getUsersIdTagsTagsTopQuestionsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/:id/top-answer-tags',
    getUsersIdTopAnswerTagsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/:id/top-question-tags',
    getUsersIdTopQuestionTagsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/:id/write-permissions',
    getUsersIdWritePermissionsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
