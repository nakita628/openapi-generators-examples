import { Hono } from 'hono'
import {
  getSpacesHandler,
  postSpacesCreateHandler,
  getSpacesDirectoryHandler,
  getSpacesExistsNameHandler,
  putSpacesFlagItemIdHandler,
  getSpacesFlaggedHandler,
  getSpacesIdsHandler,
  deleteSpacesItemItemIdHandler,
  putSpacesLikeItemIdHandler,
  getSpacesLikesItemIdHandler,
  putSpacesSearchAddRecentHandler,
  putSpacesSearchCancelSearchIdHandler,
  getSpacesSearchRecentHandler,
  getSpacesSearchStartBasicHandler,
  getSpacesSearchStartDetailedHandler,
  putSpacesTopicTopicIdUpdateTagsHandler,
  putSpacesUnflagItemIdHandler,
  putSpacesUnlikeItemIdHandler,
  putSpacesIdHandler,
  deleteSpacesIdHandler,
  postSpacesIdJoinHandler,
  postSpacesIdLabelsAssignHandler,
  deleteSpacesIdLabelsUnassignHandler,
  postSpacesIdLeaveHandler,
  postSpacesIdParticipantHandler,
  postSpacesIdParticipantRemoveHandler,
  getSpacesIdParticipantsHandler,
  getSpacesIdParticipantsPendingHandler,
  getSpacesIdPinnedTopicsHandler,
  getSpacesIdSearchParticipantsToAddHandler,
  getSpacesIdSearchSpaceParticipantsHandler,
  putSpacesIdUpdateTimestampHandler,
  putSpacesSpaceIdParticipantHandler,
  getSpacesSpaceIdParticipantImportIndexHandler,
  postSpacesSpaceIdParticipantRequestHandler,
  postSpacesSpaceIdParticipantParticipantIdDenyHandler,
  postSpacesSpaceIdParticipantParticipantIdGrantHandler,
  postSpacesSpaceIdTopicHandler,
  getSpacesSpaceIdTopicTopicIdHandler,
  putSpacesSpaceIdTopicTopicIdHandler,
  getSpacesSpaceIdTopicTopicIdReplyHandler,
  postSpacesSpaceIdTopicTopicIdReplyHandler,
  putSpacesSpaceIdTopicTopicIdReplyReplyIdHandler,
  getSpacesSpaceIdTopicsHandler,
  putSpacesSpaceIdWelcomeboxContentHandler,
  putSpacesTopicIdPinHandler,
  putSpacesTopicIdUnpinHandler,
} from '../routes'

export const spacesHandler = new Hono()
  .get(
    '/spaces',
    getSpacesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/spaces/create',
    postSpacesCreateHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/spaces/directory',
    getSpacesDirectoryHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/spaces/exists/:name',
    getSpacesExistsNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/spaces/flag/:itemId',
    putSpacesFlagItemIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/spaces/flagged',
    getSpacesFlaggedHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/spaces/ids',
    getSpacesIdsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/spaces/item/:itemId',
    deleteSpacesItemItemIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/spaces/like/:itemId',
    putSpacesLikeItemIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/spaces/likes/:itemId',
    getSpacesLikesItemIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/spaces/search/add/recent',
    putSpacesSearchAddRecentHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/spaces/search/cancel/:searchId',
    putSpacesSearchCancelSearchIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/spaces/search/recent',
    getSpacesSearchRecentHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/spaces/search/startBasic',
    getSpacesSearchStartBasicHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/spaces/search/startDetailed',
    getSpacesSearchStartDetailedHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/spaces/topic/:topicId/updateTags',
    putSpacesTopicTopicIdUpdateTagsHandler(async (c, { param, form }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/spaces/unflag/:itemId',
    putSpacesUnflagItemIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/spaces/unlike/:itemId',
    putSpacesUnlikeItemIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/spaces/:id',
    putSpacesIdHandler(async (c, { param, form }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/spaces/:id',
    deleteSpacesIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/spaces/:id/join',
    postSpacesIdJoinHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/spaces/:id/labels/assign',
    postSpacesIdLabelsAssignHandler(async (c, { param, form }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/spaces/:id/labels/unassign',
    deleteSpacesIdLabelsUnassignHandler(async (c, { param, form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/spaces/:id/leave',
    postSpacesIdLeaveHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/spaces/:id/participant',
    postSpacesIdParticipantHandler(async (c, { param, form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/spaces/:id/participant/remove',
    postSpacesIdParticipantRemoveHandler(async (c, { param, form }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/spaces/:id/participants',
    getSpacesIdParticipantsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/spaces/:id/participants/pending',
    getSpacesIdParticipantsPendingHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/spaces/:id/pinnedTopics',
    getSpacesIdPinnedTopicsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/spaces/:id/searchParticipantsToAdd',
    getSpacesIdSearchParticipantsToAddHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/spaces/:id/searchSpaceParticipants',
    getSpacesIdSearchSpaceParticipantsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/spaces/:id/updateTimestamp',
    putSpacesIdUpdateTimestampHandler(async (c, { param, form }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/spaces/:spaceId/participant',
    putSpacesSpaceIdParticipantHandler(async (c, { param, form }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/spaces/:spaceId/participant/import/',
    getSpacesSpaceIdParticipantImportIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/spaces/:spaceId/participant/request',
    postSpacesSpaceIdParticipantRequestHandler(async (c, { param, form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/spaces/:spaceId/participant/:participantId/deny',
    postSpacesSpaceIdParticipantParticipantIdDenyHandler(async (c, { param, form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/spaces/:spaceId/participant/:participantId/grant',
    postSpacesSpaceIdParticipantParticipantIdGrantHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/spaces/:spaceId/topic',
    postSpacesSpaceIdTopicHandler(async (c, { param, form }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/spaces/:spaceId/topic/:topicId',
    getSpacesSpaceIdTopicTopicIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/spaces/:spaceId/topic/:topicId',
    putSpacesSpaceIdTopicTopicIdHandler(async (c, { param, form }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/spaces/:spaceId/topic/:topicId/reply',
    getSpacesSpaceIdTopicTopicIdReplyHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/spaces/:spaceId/topic/:topicId/reply',
    postSpacesSpaceIdTopicTopicIdReplyHandler(async (c, { param, form }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/spaces/:spaceId/topic/:topicId/reply/:replyId',
    putSpacesSpaceIdTopicTopicIdReplyReplyIdHandler(async (c, { param, form }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/spaces/:spaceId/topics',
    getSpacesSpaceIdTopicsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/spaces/:spaceId/welcomebox/:content',
    putSpacesSpaceIdWelcomeboxContentHandler(async (c, { param, form }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/spaces/:topicId/pin',
    putSpacesTopicIdPinHandler(async (c, { param, form }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/spaces/:topicId/unpin',
    putSpacesTopicIdUnpinHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
