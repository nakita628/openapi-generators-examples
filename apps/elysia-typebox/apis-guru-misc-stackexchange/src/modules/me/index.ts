import { Elysia, t } from 'elysia'
import { MeModel } from './model'

export const me = new Elysia()
  .get('/me', ({ query }) => { throw new Error('Not implemented') }, {
    query: MeModel.getMeQuery,
    response: {
      200: t.Void(),
      400: t.Void(),
      401: t.Void(),
      402: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      406: t.Void(),
      500: t.Void(),
      502: t.Void(),
      503: t.Void(),
    },
    detail: {
      tags: [],
      description:
        'Returns the user associated with the passed access_token.\n \nThis method returns a user.\n',
      operationId: 'getMe',
    },
  })
  .get('/me/answers', ({ query }) => { throw new Error('Not implemented') }, {
    query: MeModel.getMeAnswersQuery,
    response: {
      200: t.Void(),
      400: t.Void(),
      401: t.Void(),
      402: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      406: t.Void(),
      500: t.Void(),
      502: t.Void(),
      503: t.Void(),
    },
    detail: {
      tags: [],
      description:
        'Returns the answers owned by the user associated with the given access_token.\n \nThis method returns a list of answers.\n',
      operationId: 'getMeAnswers',
    },
  })
  .get('/me/associated', ({ query }) => { throw new Error('Not implemented') }, {
    query: MeModel.getMeAssociatedQuery,
    response: {
      200: t.Void(),
      400: t.Void(),
      401: t.Void(),
      402: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      406: t.Void(),
      500: t.Void(),
      502: t.Void(),
      503: t.Void(),
    },
    detail: {
      tags: [],
      description:
        "Returns all of a user's associated accounts, given an access_token for them.\n \nThis method returns a list of network users.\n",
      operationId: 'getMeAssociated',
    },
  })
  .get('/me/badges', ({ query }) => { throw new Error('Not implemented') }, {
    query: MeModel.getMeBadgesQuery,
    response: {
      200: t.Void(),
      400: t.Void(),
      401: t.Void(),
      402: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      406: t.Void(),
      500: t.Void(),
      502: t.Void(),
      503: t.Void(),
    },
    detail: {
      tags: [],
      description:
        'Returns the badges earned by the user associated with the given access_token.\n \nThis method returns a list of badges.\n',
      operationId: 'getMeBadges',
    },
  })
  .get('/me/comments', ({ query }) => { throw new Error('Not implemented') }, {
    query: MeModel.getMeCommentsQuery,
    response: {
      200: t.Void(),
      400: t.Void(),
      401: t.Void(),
      402: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      406: t.Void(),
      500: t.Void(),
      502: t.Void(),
      503: t.Void(),
    },
    detail: {
      tags: [],
      description:
        'Returns the comments owned by the user associated with the given access_token.\n \nThis method returns a list of comments.\n',
      operationId: 'getMeComments',
    },
  })
  .get('/me/comments/:toId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: MeModel.getMeCommentsByToIdParams,
    query: MeModel.getMeCommentsByToIdQuery,
    response: {
      200: t.Void(),
      400: t.Void(),
      401: t.Void(),
      402: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      406: t.Void(),
      500: t.Void(),
      502: t.Void(),
      503: t.Void(),
    },
    detail: {
      tags: [],
      description:
        'Returns the comments owned by the user associated with the given access_token that are in reply to the user identified by {toId}.\n \nThis method returns a list of comments.\n',
      operationId: 'getMeCommentsByToId',
    },
  })
  .get('/me/favorites', ({ query }) => { throw new Error('Not implemented') }, {
    query: MeModel.getMeFavoritesQuery,
    response: {
      200: t.Void(),
      400: t.Void(),
      401: t.Void(),
      402: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      406: t.Void(),
      500: t.Void(),
      502: t.Void(),
      503: t.Void(),
    },
    detail: {
      tags: [],
      description:
        'Returns the questions favorites by the user associated with the given access_token.\n \nThis method returns a list of questions.\n',
      operationId: 'getMeFavorites',
    },
  })
  .get('/me/inbox', ({ query }) => { throw new Error('Not implemented') }, {
    query: MeModel.getMeInboxQuery,
    response: {
      200: t.Void(),
      400: t.Void(),
      401: t.Void(),
      402: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      406: t.Void(),
      500: t.Void(),
      502: t.Void(),
      503: t.Void(),
    },
    detail: {
      tags: [],
      description:
        'Returns the user identified by access_token\'s inbox.\n \nThis method requires an access_token, with a scope containing "read_inbox".\n \nThis method returns a list of inbox items.\n',
      operationId: 'getMeInbox',
    },
  })
  .get('/me/inbox/unread', ({ query }) => { throw new Error('Not implemented') }, {
    query: MeModel.getMeInboxUnreadQuery,
    response: {
      200: t.Void(),
      400: t.Void(),
      401: t.Void(),
      402: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      406: t.Void(),
      500: t.Void(),
      502: t.Void(),
      503: t.Void(),
    },
    detail: {
      tags: [],
      description:
        'Returns the unread items in the user identified by access_token\'s inbox.\n \nThis method requires an access_token, with a scope containing "read_inbox".\n \nThis method returns a list of inbox items.\n',
      operationId: 'getMeInboxUnread',
    },
  })
  .get('/me/mentioned', ({ query }) => { throw new Error('Not implemented') }, {
    query: MeModel.getMeMentionedQuery,
    response: {
      200: t.Void(),
      400: t.Void(),
      401: t.Void(),
      402: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      406: t.Void(),
      500: t.Void(),
      502: t.Void(),
      503: t.Void(),
    },
    detail: {
      tags: [],
      description:
        'Returns the comments mentioning the user associated with the given access_token.\n \nThis method returns a list of comments.\n',
      operationId: 'getMeMentioned',
    },
  })
  .get('/me/merges', ({ query }) => { throw new Error('Not implemented') }, {
    query: MeModel.getMeMergesQuery,
    response: {
      200: t.Void(),
      400: t.Void(),
      401: t.Void(),
      402: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      406: t.Void(),
      500: t.Void(),
      502: t.Void(),
      503: t.Void(),
    },
    detail: {
      tags: [],
      description:
        'Returns a record of merges that have occurred involving a user identified by an access_token.\n \nThis method allows you to take now invalid account ids and find what account they\'ve become, or take currently valid account ids and find which ids were equivalent in the past.\n \nThis is most useful when confirming that an account_id is in fact "new" to an application.\n \nAccount merges can happen for a wide range of reasons, applications should not make assumptions that merges have particular causes.\n \nNote that accounts are managed at a network level, users on a site may be merged due to an account level merge but there is no guarantee that a merge has an effect on any particular site.\n \nThis method returns a list of account_merge.\n',
      operationId: 'getMeMerges',
    },
  })
  .get('/me/notifications', ({ query }) => { throw new Error('Not implemented') }, {
    query: MeModel.getMeNotificationsQuery,
    response: {
      200: t.Void(),
      400: t.Void(),
      401: t.Void(),
      402: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      406: t.Void(),
      500: t.Void(),
      502: t.Void(),
      503: t.Void(),
    },
    detail: {
      tags: [],
      description:
        'Returns a user\'s notifications, given an access_token.\n \nThis method requires an access_token, with a scope containing "read_inbox".\n \nThis method returns a list of notifications.\n',
      operationId: 'getMeNotifications',
    },
  })
  .get('/me/notifications/unread', ({ query }) => { throw new Error('Not implemented') }, {
    query: MeModel.getMeNotificationsUnreadQuery,
    response: {
      200: t.Void(),
      400: t.Void(),
      401: t.Void(),
      402: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      406: t.Void(),
      500: t.Void(),
      502: t.Void(),
      503: t.Void(),
    },
    detail: {
      tags: [],
      description:
        'Returns a user\'s unread notifications, given an access_token.\n \nThis method requires an access_token, with a scope containing "read_inbox".\n \nThis method returns a list of notifications.\n',
      operationId: 'getMeNotificationsUnread',
    },
  })
  .get('/me/privileges', ({ query }) => { throw new Error('Not implemented') }, {
    query: MeModel.getMePrivilegesQuery,
    response: {
      200: t.Void(),
      400: t.Void(),
      401: t.Void(),
      402: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      406: t.Void(),
      500: t.Void(),
      502: t.Void(),
      503: t.Void(),
    },
    detail: {
      tags: [],
      description:
        'Returns the privileges the user identified by access_token has.\n \nThis method returns a list of privileges.\n',
      operationId: 'getMePrivileges',
    },
  })
  .get('/me/questions', ({ query }) => { throw new Error('Not implemented') }, {
    query: MeModel.getMeQuestionsQuery,
    response: {
      200: t.Void(),
      400: t.Void(),
      401: t.Void(),
      402: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      406: t.Void(),
      500: t.Void(),
      502: t.Void(),
      503: t.Void(),
    },
    detail: {
      tags: [],
      description:
        'Returns the questions owned by the user associated with the given access_token.\n \nThis method returns a list of questions.\n',
      operationId: 'getMeQuestions',
    },
  })
  .get('/me/questions/featured', ({ query }) => { throw new Error('Not implemented') }, {
    query: MeModel.getMeQuestionsFeaturedQuery,
    response: {
      200: t.Void(),
      400: t.Void(),
      401: t.Void(),
      402: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      406: t.Void(),
      500: t.Void(),
      502: t.Void(),
      503: t.Void(),
    },
    detail: {
      tags: [],
      description:
        'Returns the questions that have active bounties offered by the user associated with the given access_token.\n \nThis method returns a list of questions.\n',
      operationId: 'getMeQuestionsFeatured',
    },
  })
  .get('/me/questions/no-answers', ({ query }) => { throw new Error('Not implemented') }, {
    query: MeModel.getMeQuestionsNoAnswersQuery,
    response: {
      200: t.Void(),
      400: t.Void(),
      401: t.Void(),
      402: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      406: t.Void(),
      500: t.Void(),
      502: t.Void(),
      503: t.Void(),
    },
    detail: {
      tags: [],
      description:
        'Returns the questions owned by the user associated with the given access_token that have no answers.\n \nThis method returns a list of questions.\n',
      operationId: 'getMeQuestionsNoAnswers',
    },
  })
  .get('/me/questions/unaccepted', ({ query }) => { throw new Error('Not implemented') }, {
    query: MeModel.getMeQuestionsUnacceptedQuery,
    response: {
      200: t.Void(),
      400: t.Void(),
      401: t.Void(),
      402: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      406: t.Void(),
      500: t.Void(),
      502: t.Void(),
      503: t.Void(),
    },
    detail: {
      tags: [],
      description:
        'Returns the questions owned by the user associated with the given access_token that have no accepted answer.\n \nThis method returns a list of questions.\n',
      operationId: 'getMeQuestionsUnaccepted',
    },
  })
  .get('/me/questions/unanswered', ({ query }) => { throw new Error('Not implemented') }, {
    query: MeModel.getMeQuestionsUnansweredQuery,
    response: {
      200: t.Void(),
      400: t.Void(),
      401: t.Void(),
      402: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      406: t.Void(),
      500: t.Void(),
      502: t.Void(),
      503: t.Void(),
    },
    detail: {
      tags: [],
      description:
        'Returns the questions owned by the user associated with the given access_token that are not considered answered.\n \nThis method returns a list of questions.\n',
      operationId: 'getMeQuestionsUnanswered',
    },
  })
  .get('/me/reputation', ({ query }) => { throw new Error('Not implemented') }, {
    query: MeModel.getMeReputationQuery,
    response: {
      200: t.Void(),
      400: t.Void(),
      401: t.Void(),
      402: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      406: t.Void(),
      500: t.Void(),
      502: t.Void(),
      503: t.Void(),
    },
    detail: {
      tags: [],
      description:
        'Returns the reputation changed for the user associated with the given access_token.\n \nThis method returns a list of reputation changes.\n',
      operationId: 'getMeReputation',
    },
  })
  .get('/me/reputation-history', ({ query }) => { throw new Error('Not implemented') }, {
    query: MeModel.getMeReputationHistoryQuery,
    response: {
      200: t.Void(),
      400: t.Void(),
      401: t.Void(),
      402: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      406: t.Void(),
      500: t.Void(),
      502: t.Void(),
      503: t.Void(),
    },
    detail: {
      tags: [],
      description:
        "Returns user's public reputation history.\n \nThis method returns a list of reputation_history.\n",
      operationId: 'getMeReputationHistory',
    },
  })
  .get('/me/reputation-history/full', ({ query }) => { throw new Error('Not implemented') }, {
    query: MeModel.getMeReputationHistoryFullQuery,
    response: {
      200: t.Void(),
      400: t.Void(),
      401: t.Void(),
      402: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      406: t.Void(),
      500: t.Void(),
      502: t.Void(),
      503: t.Void(),
    },
    detail: {
      tags: [],
      description:
        'Returns user\'s full reputation history, including private events.\n \n This method requires an access_token, with a scope containing "private_info".\n\n \nThis method returns a list of reputation_history.\n',
      operationId: 'getMeReputationHistoryFull',
    },
  })
  .get('/me/suggested-edits', ({ query }) => { throw new Error('Not implemented') }, {
    query: MeModel.getMeSuggestedEditsQuery,
    response: {
      200: t.Void(),
      400: t.Void(),
      401: t.Void(),
      402: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      406: t.Void(),
      500: t.Void(),
      502: t.Void(),
      503: t.Void(),
    },
    detail: {
      tags: [],
      description:
        'Returns the suggested edits the user identified by access_token has submitted.\n \nThis method returns a list of suggested-edits.\n',
      operationId: 'getMeSuggestedEdits',
    },
  })
  .get('/me/tags', ({ query }) => { throw new Error('Not implemented') }, {
    query: MeModel.getMeTagsQuery,
    response: {
      200: t.Void(),
      400: t.Void(),
      401: t.Void(),
      402: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      406: t.Void(),
      500: t.Void(),
      502: t.Void(),
      503: t.Void(),
    },
    detail: {
      tags: [],
      description:
        'Returns the tags the user identified by the access_token passed is active in.\n \nThis method returns a list of tags.\n',
      operationId: 'getMeTags',
    },
  })
  .get('/me/tags/:tags/top-answers', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: MeModel.getMeTagsByTagsTopAnswersParams,
    query: MeModel.getMeTagsByTagsTopAnswersQuery,
    response: {
      200: t.Void(),
      400: t.Void(),
      401: t.Void(),
      402: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      406: t.Void(),
      500: t.Void(),
      502: t.Void(),
      503: t.Void(),
    },
    detail: {
      tags: [],
      description:
        'Returns the top 30 answers the user associated with the given access_token has posted in response to questions with the given tags.\n \nThis method returns a list of answers.\n',
      operationId: 'getMeTagsByTagsTopAnswers',
    },
  })
  .get('/me/tags/:tags/top-questions', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: MeModel.getMeTagsByTagsTopQuestionsParams,
    query: MeModel.getMeTagsByTagsTopQuestionsQuery,
    response: {
      200: t.Void(),
      400: t.Void(),
      401: t.Void(),
      402: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      406: t.Void(),
      500: t.Void(),
      502: t.Void(),
      503: t.Void(),
    },
    detail: {
      tags: [],
      description:
        'Returns the top 30 questions the user associated with the given access_token has posted in response to questions with the given tags.\n \nThis method returns a list of questions.\n',
      operationId: 'getMeTagsByTagsTopQuestions',
    },
  })
  .get('/me/timeline', ({ query }) => { throw new Error('Not implemented') }, {
    query: MeModel.getMeTimelineQuery,
    response: {
      200: t.Void(),
      400: t.Void(),
      401: t.Void(),
      402: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      406: t.Void(),
      500: t.Void(),
      502: t.Void(),
      503: t.Void(),
    },
    detail: {
      tags: [],
      description:
        'Returns a subset of the actions the user identified by the passed access_token has taken on the site.\n \nThis method returns a list of user timeline objects.\n',
      operationId: 'getMeTimeline',
    },
  })
  .get('/me/top-answer-tags', ({ query }) => { throw new Error('Not implemented') }, {
    query: MeModel.getMeTopAnswerTagsQuery,
    response: {
      200: t.Void(),
      400: t.Void(),
      401: t.Void(),
      402: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      406: t.Void(),
      500: t.Void(),
      502: t.Void(),
      503: t.Void(),
    },
    detail: {
      tags: [],
      description:
        "Returns the user identified by access_token's top 30 tags by answer score.\n \nThis method returns a list of top tag objects.\n",
      operationId: 'getMeTopAnswerTags',
    },
  })
  .get('/me/top-question-tags', ({ query }) => { throw new Error('Not implemented') }, {
    query: MeModel.getMeTopQuestionTagsQuery,
    response: {
      200: t.Void(),
      400: t.Void(),
      401: t.Void(),
      402: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      406: t.Void(),
      500: t.Void(),
      502: t.Void(),
      503: t.Void(),
    },
    detail: {
      tags: [],
      description:
        "Returns the user identified by access_token's top 30 tags by question score.\n \nThis method returns a list of top tag objects.\n",
      operationId: 'getMeTopQuestionTags',
    },
  })
  .get('/me/write-permissions', ({ query }) => { throw new Error('Not implemented') }, {
    query: MeModel.getMeWritePermissionsQuery,
    response: {
      200: t.Void(),
      400: t.Void(),
      401: t.Void(),
      402: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      406: t.Void(),
      500: t.Void(),
      502: t.Void(),
      503: t.Void(),
    },
    detail: {
      tags: [],
      description:
        "Returns the write permissions a user has via the api, given an access token.\n \nThe Stack Exchange API gives users the ability to create, edit, and delete certain types. This method returns whether the passed user is capable of performing those actions at all, as well as how many times a day they can.\n \nThis method does not consider the user's current quota (ie. if they've already exhausted it for today) nor any additional restrictions on write access, such as editing deleted comments.\n \nThis method returns a list of write_permissions.\n",
      operationId: 'getMeWritePermissions',
    },
  })
