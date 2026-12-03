import { Elysia, t } from 'elysia'
import {
  AddParticipantsSearchResultSchema,
  BasicSearchResultSchema,
  DirectoryResultSchema,
  FlaggedItemSchema,
  FlaggedItemsResultSchema,
  GetSpacesResultSchema,
  LabelIdsSchema,
  ParticipantAddResultSchema,
  ParticipantSearchResultSchema,
  ParticipantSearchResultLargeSchema,
  ParticipantSpaceWrapperSchema,
  ParticipantsImportDataResultSchema,
  ParticipantsLikeSchema,
  ParticipantsLikeResultSchema,
  ParticipantsSearchResultSchema,
  ParticipantsSearchResultLargeSchema,
  SharedItemSchema,
  SpaceSchema,
  SpaceAttachmentSchema,
  SpaceExternalAttachmentSchema,
  SpaceItemSchema,
  SpaceItemPreviewSchema,
  SpacePinnedTopicSchema,
  SpaceReplySchema,
  SpaceSearchResultDetailedSchema,
  SpaceSearchResultDetailedBackSchema,
  SpaceTopicSchema,
  SpaceTopicWithRepliesSchema,
} from '../../components/schemas'
import { SpacesModel } from './model'

export const spaces = new Elysia()
  .model({
    AddParticipantsSearchResult: AddParticipantsSearchResultSchema,
    BasicSearchResult: BasicSearchResultSchema,
    DirectoryResult: DirectoryResultSchema,
    FlaggedItem: FlaggedItemSchema,
    FlaggedItemsResult: FlaggedItemsResultSchema,
    GetSpacesResult: GetSpacesResultSchema,
    LabelIds: LabelIdsSchema,
    ParticipantAddResult: ParticipantAddResultSchema,
    ParticipantSearchResult: ParticipantSearchResultSchema,
    ParticipantSearchResultLarge: ParticipantSearchResultLargeSchema,
    ParticipantSpaceWrapper: ParticipantSpaceWrapperSchema,
    ParticipantsImportDataResult: ParticipantsImportDataResultSchema,
    ParticipantsLike: ParticipantsLikeSchema,
    ParticipantsLikeResult: ParticipantsLikeResultSchema,
    ParticipantsSearchResult: ParticipantsSearchResultSchema,
    ParticipantsSearchResultLarge: ParticipantsSearchResultLargeSchema,
    SharedItem: SharedItemSchema,
    Space: SpaceSchema,
    SpaceAttachment: SpaceAttachmentSchema,
    SpaceExternalAttachment: SpaceExternalAttachmentSchema,
    SpaceItem: SpaceItemSchema,
    SpaceItemPreview: SpaceItemPreviewSchema,
    SpacePinnedTopic: SpacePinnedTopicSchema,
    SpaceReply: SpaceReplySchema,
    SpaceSearchResultDetailed: SpaceSearchResultDetailedSchema,
    SpaceSearchResultDetailedBack: SpaceSearchResultDetailedBackSchema,
    SpaceTopic: SpaceTopicSchema,
    SpaceTopicWithReplies: SpaceTopicWithRepliesSchema,
  })
  .get('/spaces', ({ query }) => { throw new Error('Not implemented') }, {
    query: SpacesModel.getSpacesQuery,
    response: { 200: 'GetSpacesResult', 401: t.Void(), 500: t.Void(), 503: t.Void() },
    detail: {
      tags: ['Spaces'],
      summary: 'Get the spaces',
      description: 'Get the spaces\nOauthScopes: READ_SPACE',
      operationId: 'getSpaces',
      security: [{ oauth: ['ALL', 'READ_SPACE'] }],
    },
  })
  .post('/spaces/create', ({ body }) => { throw new Error('Not implemented') }, {
    body: SpacesModel.createSpaceBody,
    response: { 200: 'ParticipantSpaceWrapper', 401: t.Void(), 500: t.Void(), 503: t.Void() },
    detail: {
      tags: ['Spaces'],
      summary: 'Create a space',
      description: 'Create a space\nOauthScopes: WRITE_SPACE, MANAGE_SPACE, CREATE_SPACE_CONTENT',
      operationId: 'createSpace',
      security: [{ oauth: ['ALL', 'WRITE_SPACE', 'MANAGE_SPACE', 'CREATE_SPACE_CONTENT'] }],
    },
  })
  .get('/spaces/directory', ({ query }) => { throw new Error('Not implemented') }, {
    query: SpacesModel.getDirectoryQuery,
    response: { 200: 'DirectoryResult', 401: t.Void(), 500: t.Void(), 503: t.Void() },
    detail: {
      tags: ['Spaces'],
      summary: 'Get the directory',
      description: 'Get the directory by a search query in ordered way\nOauthScopes: READ_SPACE',
      operationId: 'getDirectory',
      security: [{ oauth: ['ALL', 'READ_SPACE'] }],
    },
  })
  .get('/spaces/exists/:name', ({ params }) => { throw new Error('Not implemented') }, {
    params: SpacesModel.existsSpaceNameParams,
    response: { 200: t.Void(), 401: t.Void(), 500: t.Void(), 503: t.Void() },
    detail: {
      tags: ['Spaces'],
      summary: 'Space name exists',
      description:
        'Find out if a space name already exists for non-secret spaces.\nOauthScopes: READ_SPACE',
      operationId: 'existsSpaceName',
      security: [{ oauth: ['ALL', 'READ_SPACE'] }],
    },
  })
  .put('/spaces/flag/:itemId', ({ params }) => { throw new Error('Not implemented') }, {
    params: SpacesModel.flagSpaceItemParams,
    response: { 200: t.Void(), 401: t.Void(), 500: t.Void(), 503: t.Void() },
    detail: {
      tags: ['Spaces'],
      summary: 'flag a space item',
      description: 'flag a space item\nOauthScopes: WRITE_SPACE, UPDATE_SPACE_CONTENT',
      operationId: 'flagSpaceItem',
      security: [{ oauth: ['ALL', 'WRITE_SPACE', 'UPDATE_SPACE_CONTENT'] }],
    },
  })
  .get('/spaces/flagged', ({ query }) => { throw new Error('Not implemented') }, {
    query: SpacesModel.getFlaggedItemsQuery,
    response: { 200: 'FlaggedItemsResult', 401: t.Void(), 500: t.Void(), 503: t.Void() },
    detail: {
      tags: ['Spaces'],
      summary: 'Get flagged items',
      description: 'Get flagged items\nOauthScopes: READ_SPACE',
      operationId: 'getFlaggedItems',
      security: [{ oauth: ['ALL', 'READ_SPACE'] }],
    },
  })
  .get('/spaces/ids', ({ query }) => { throw new Error('Not implemented') }, {
    query: SpacesModel.getSpacesByIdsQuery,
    response: { 200: 'GetSpacesResult', 401: t.Void(), 500: t.Void(), 503: t.Void() },
    detail: {
      tags: ['Spaces'],
      summary: 'Get the spaces by their ids',
      description: 'Get the spaces by their ids\nOauthScopes: READ_SPACE',
      operationId: 'getSpacesByIds',
      security: [{ oauth: ['ALL', 'READ_SPACE'] }],
    },
  })
  .delete('/spaces/item/:itemId', ({ params }) => { throw new Error('Not implemented') }, {
    params: SpacesModel.deleteSpaceItemParams,
    response: { 200: t.Void(), 400: t.Void(), 401: t.Void(), 500: t.Void(), 503: t.Void() },
    detail: {
      tags: ['Spaces'],
      summary: 'deletes a space item',
      description: 'deletes a space item\nOauthScopes: WRITE_SPACE, DELETE_SPACE_CONTENT',
      operationId: 'deleteSpaceItem',
      security: [{ oauth: ['ALL', 'WRITE_SPACE', 'DELETE_SPACE_CONTENT'] }],
    },
  })
  .put('/spaces/like/:itemId', ({ params }) => { throw new Error('Not implemented') }, {
    params: SpacesModel.likeSpaceItemParams,
    response: { 200: t.Void(), 401: t.Void(), 500: t.Void(), 503: t.Void() },
    detail: {
      tags: ['Spaces'],
      summary: 'Like a space item',
      description: 'Like a space item\nOauthScopes: WRITE_SPACE, UPDATE_SPACE_CONTENT',
      operationId: 'likeSpaceItem',
      security: [{ oauth: ['ALL', 'WRITE_SPACE', 'UPDATE_SPACE_CONTENT'] }],
    },
  })
  .get('/spaces/likes/:itemId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: SpacesModel.getLikesParams,
    query: SpacesModel.getLikesQuery,
    response: { 200: 'ParticipantsLikeResult', 401: t.Void(), 500: t.Void(), 503: t.Void() },
    detail: {
      tags: ['Spaces'],
      summary: 'Get the likes of an item',
      description: 'Get the likes of an item\nOauthScopes: READ_SPACE',
      operationId: 'getLikes',
      security: [{ oauth: ['ALL', 'READ_SPACE'] }],
    },
  })
  .put('/spaces/search/add/recent', ({ body }) => { throw new Error('Not implemented') }, {
    body: SpacesModel.addRecentSpaceSearchBody,
    response: { 200: t.Void(), 401: t.Void(), 500: t.Void(), 503: t.Void() },
    detail: {
      tags: ['Spaces'],
      summary: 'Add recent search ',
      description:
        'Add recent search of a client to search controller.\nOauthScopes: WRITE_SPACE, MANAGE_SPACE, ORGANIZE_SPACE',
      operationId: 'addRecentSpaceSearch',
      security: [{ oauth: ['ALL', 'WRITE_SPACE', 'MANAGE_SPACE', 'ORGANIZE_SPACE'] }],
    },
  })
  .put('/spaces/search/cancel/:searchId', ({ params }) => { throw new Error('Not implemented') }, {
    params: SpacesModel.cancelSpaceSearchParams,
    response: { 200: t.Void(), 401: t.Void(), 500: t.Void(), 503: t.Void() },
    detail: {
      tags: ['Spaces'],
      summary: 'Cancels a space search of a client.',
      description: 'Cancels a space search of a client.\nOauthScopes: WRITE_SPACE, MANAGE_SPACE',
      operationId: 'cancelSpaceSearch',
      security: [{ oauth: ['ALL', 'WRITE_SPACE', 'MANAGE_SPACE'] }],
    },
  })
  .get('/spaces/search/recent', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void(), 401: t.Void(), 500: t.Void(), 503: t.Void() },
    detail: {
      tags: ['Spaces'],
      summary: 'Retrieve recent space searches',
      description: 'Retrieve recent space searches for a user.\nOauthScopes: READ_SPACE',
      operationId: 'getRecentSearches',
      security: [{ oauth: ['ALL', 'READ_SPACE'] }],
    },
  })
  .get('/spaces/search/startBasic', ({ query }) => { throw new Error('Not implemented') }, {
    query: SpacesModel.startBasicSpacesSearchQuery,
    response: { 200: 'BasicSearchResult', 401: t.Void(), 500: t.Void(), 503: t.Void() },
    detail: {
      tags: ['Spaces'],
      summary: 'starts a basic search in spaces',
      description: 'starts a basic search in spaces\nOauthScopes: READ_SPACE',
      operationId: 'startBasicSpacesSearch',
      security: [{ oauth: ['ALL', 'READ_SPACE'] }],
    },
  })
  .get('/spaces/search/startDetailed', ({ query }) => { throw new Error('Not implemented') }, {
    query: SpacesModel.startDetailedSpaceSearchQuery,
    response: {
      200: SpacesModel.startDetailedSpaceSearchResponse200,
      401: t.Void(),
      500: t.Void(),
      503: t.Void(),
    },
    detail: {
      tags: ['Spaces'],
      summary: 'starts a detailed search in a space',
      description: 'starts a detailed search in a space\nOauthScopes: READ_SPACE',
      operationId: 'startDetailedSpaceSearch',
      security: [{ oauth: ['ALL', 'READ_SPACE'] }],
    },
  })
  .put('/spaces/topic/:topicId/updateTags', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: SpacesModel.updateTopicTagsParams,
    body: SpacesModel.updateTopicTagsBody,
    response: { 200: 'SpaceTopic', 401: t.Void(), 500: t.Void(), 503: t.Void() },
    detail: {
      tags: ['Spaces'],
      summary: 'Update tags',
      description: 'Update the tags of a topic  \nOauthScopes: WRITE_SPACE, UPDATE_SPACE_CONTENT',
      operationId: 'updateTopicTags',
      security: [{ oauth: ['ALL', 'WRITE_SPACE', 'UPDATE_SPACE_CONTENT'] }],
    },
  })
  .put('/spaces/unflag/:itemId', ({ params }) => { throw new Error('Not implemented') }, {
    params: SpacesModel.unflagSpaceItemParams,
    response: { 200: t.Void(), 401: t.Void(), 500: t.Void(), 503: t.Void() },
    detail: {
      tags: ['Spaces'],
      summary: 'Unflag a space item',
      description: 'Unflag a space item\nOauthScopes: WRITE_SPACE, UPDATE_SPACE_CONTENT',
      operationId: 'unflagSpaceItem',
      security: [{ oauth: ['ALL', 'WRITE_SPACE', 'UPDATE_SPACE_CONTENT'] }],
    },
  })
  .put('/spaces/unlike/:itemId', ({ params }) => { throw new Error('Not implemented') }, {
    params: SpacesModel.unlikeSpaceItemParams,
    response: { 200: t.Void(), 401: t.Void(), 500: t.Void(), 503: t.Void() },
    detail: {
      tags: ['Spaces'],
      summary: 'Unlike a space item',
      description: 'Unlike a space item\nOauthScopes: WRITE_SPACE, UPDATE_SPACE_CONTENT',
      operationId: 'unlikeSpaceItem',
      security: [{ oauth: ['ALL', 'WRITE_SPACE', 'UPDATE_SPACE_CONTENT'] }],
    },
  })
  .put('/spaces/:spaceId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: SpacesModel.updateSpaceParams,
    body: SpacesModel.updateSpaceBody,
    response: { 200: 'ParticipantSpaceWrapper', 401: t.Void(), 500: t.Void(), 503: t.Void() },
    detail: {
      tags: ['Spaces'],
      summary: 'Update a space',
      description: 'Update a space\nOauthScopes: WRITE_SPACE, UPDATE_SPACE_CONTENT',
      operationId: 'updateSpace',
      security: [{ oauth: ['ALL', 'WRITE_SPACE', 'UPDATE_SPACE_CONTENT'] }],
    },
  })
  .delete('/spaces/:spaceId', ({ params }) => { throw new Error('Not implemented') }, {
    params: SpacesModel.deleteSpaceParams,
    response: { 200: t.Void(), 401: t.Void(), 500: t.Void(), 503: t.Void() },
    detail: {
      tags: ['Spaces'],
      summary: 'Delete a space',
      description: 'Delete a space\nOauthScopes: WRITE_SPACE, MANAGE_SPACE, DELETE_SPACE_CONTENT',
      operationId: 'deleteSpace',
      security: [{ oauth: ['ALL', 'WRITE_SPACE', 'MANAGE_SPACE', 'DELETE_SPACE_CONTENT'] }],
    },
  })
  .post('/spaces/:spaceId/join', ({ params }) => { throw new Error('Not implemented') }, {
    params: SpacesModel.joinSpaceParams,
    response: { 200: 'ParticipantSpaceWrapper', 401: t.Void(), 500: t.Void(), 503: t.Void() },
    detail: {
      tags: ['Spaces'],
      summary: 'Join a space',
      description: 'Join a space\nOauthScopes: WRITE_SPACE',
      operationId: 'joinSpace',
      security: [{ oauth: ['ALL', 'WRITE_SPACE'] }],
    },
  })
  .post('/spaces/:spaceId/labels/assign', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: SpacesModel.assignLabelsParams,
    body: SpacesModel.assignLabelsBody,
    response: {
      200: SpacesModel.assignLabelsResponse200,
      401: t.Void(),
      500: t.Void(),
      503: t.Void(),
    },
    detail: {
      tags: ['Spaces'],
      summary: 'Assign labels',
      description: 'Assign labels to space\nOauthScopes: WRITE_SPACE, ORGANIZE_SPACE',
      operationId: 'assignLabels',
      security: [{ oauth: ['ALL', 'WRITE_SPACE', 'ORGANIZE_SPACE'] }],
    },
  })
  .delete('/spaces/:spaceId/labels/unassign', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: SpacesModel.unassignLabelsParams,
    body: SpacesModel.unassignLabelsBody,
    response: {
      200: SpacesModel.unassignLabelsResponse200,
      401: t.Void(),
      500: t.Void(),
      503: t.Void(),
    },
    detail: {
      tags: ['Spaces'],
      summary: 'Unassign labels',
      description: 'Unassign labels from a space\nOauthScopes: WRITE_SPACE, ORGANIZE_SPACE',
      operationId: 'unassignLabels',
      security: [{ oauth: ['ALL', 'WRITE_SPACE', 'ORGANIZE_SPACE'] }],
    },
  })
  .post('/spaces/:spaceId/leave', ({ params }) => { throw new Error('Not implemented') }, {
    params: SpacesModel.leaveSpaceParams,
    response: { 200: t.Void(), 401: t.Void(), 500: t.Void(), 503: t.Void() },
    detail: {
      tags: ['Spaces'],
      summary: 'Leave a space',
      description: 'Leave a space\nOauthScopes: WRITE_SPACE',
      operationId: 'leaveSpace',
      security: [{ oauth: ['ALL', 'WRITE_SPACE'] }],
    },
  })
  .post('/spaces/:spaceId/participant', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: SpacesModel.addParticipantsToSpaceParams,
    body: SpacesModel.addParticipantsToSpaceBody,
    response: {
      200: SpacesModel.addParticipantsToSpaceResponse200,
      401: t.Void(),
      500: t.Void(),
      503: t.Void(),
    },
    detail: {
      tags: ['Spaces'],
      summary: 'Add Participant to Space',
      description: 'Add a participant to a space\nOauthScopes: WRITE_SPACE, MANAGE_SPACE',
      operationId: 'addParticipantsToSpace',
      security: [{ oauth: ['ALL', 'WRITE_SPACE', 'MANAGE_SPACE'] }],
    },
  })
  .post('/spaces/:spaceId/participant/remove', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: SpacesModel.v2RemoveParticipantsFromSpaceParams,
    body: SpacesModel.v2RemoveParticipantsFromSpaceBody,
    response: { 200: t.Void(), 401: t.Void(), 500: t.Void(), 503: t.Void() },
    detail: {
      tags: ['Spaces'],
      summary: 'Removes participants from a space',
      description:
        'removes Participants from a space\nOauthScopes: WRITE_SPACE, MANAGE_SPACE, ORGANIZE_SPACE',
      operationId: 'v2RemoveParticipantsFromSpace',
      security: [{ oauth: ['ALL', 'WRITE_SPACE', 'MANAGE_SPACE', 'ORGANIZE_SPACE'] }],
    },
  })
  .get('/spaces/:spaceId/participants', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: SpacesModel.getSpaceParticipantsParams,
    query: SpacesModel.getSpaceParticipantsQuery,
    response: { 200: 'ParticipantsSearchResult', 401: t.Void(), 500: t.Void(), 503: t.Void() },
    detail: {
      tags: ['Spaces'],
      summary: 'Get the participants of a space',
      description: 'Get the participants of a space\nOauthScopes: READ_SPACE',
      operationId: 'getSpaceParticipants',
      security: [{ oauth: ['ALL', 'READ_SPACE'] }],
    },
  })
  .get('/spaces/:spaceId/participants/pending', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: SpacesModel.getPendingParticipantsParams,
    query: SpacesModel.getPendingParticipantsQuery,
    response: { 200: 'ParticipantsSearchResult', 401: t.Void(), 500: t.Void(), 503: t.Void() },
    detail: {
      tags: ['Spaces'],
      summary: 'Get the pending participants of a space',
      description:
        'Get the pending participants of a space\nOauthScopes: WRITE_SPACE, MANAGE_SPACE',
      operationId: 'getPendingParticipants',
      security: [{ oauth: ['ALL', 'WRITE_SPACE', 'MANAGE_SPACE'] }],
    },
  })
  .get('/spaces/:spaceId/pinnedTopics', ({ params }) => { throw new Error('Not implemented') }, {
    params: SpacesModel.getPinnedTopicsParams,
    response: {
      200: SpacesModel.getPinnedTopicsResponse200,
      401: t.Void(),
      500: t.Void(),
      503: t.Void(),
    },
    detail: {
      tags: ['Spaces'],
      summary: 'Retrieve pinned topics',
      description: 'Retrieve pinned topics of a space\nOauthScopes: READ_SPACE',
      operationId: 'getPinnedTopics',
      security: [{ oauth: ['ALL', 'READ_SPACE'] }],
    },
  })
  .get('/spaces/:spaceId/searchParticipantsToAdd', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: SpacesModel.searchParticipantsToAddParams,
    query: SpacesModel.searchParticipantsToAddQuery,
    response: {
      200: SpacesModel.searchParticipantsToAddResponse200,
      401: t.Void(),
      500: t.Void(),
      503: t.Void(),
    },
    detail: {
      tags: ['Spaces'],
      summary: 'Finds participants to add to add to a space ',
      description:
        'Finds participants to add to a space \nOauthScopes: WRITE_SPACE, MANAGE_SPACE, ORGANIZE_SPACE',
      operationId: 'searchParticipantsToAdd',
      security: [{ oauth: ['ALL', 'WRITE_SPACE', 'MANAGE_SPACE', 'ORGANIZE_SPACE'] }],
    },
  })
  .get('/spaces/:spaceId/searchSpaceParticipants', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: SpacesModel.searchSpaceParticipantsParams,
    query: SpacesModel.searchSpaceParticipantsQuery,
    response: {
      200: SpacesModel.searchSpaceParticipantsResponse200,
      401: t.Void(),
      500: t.Void(),
      503: t.Void(),
    },
    detail: {
      tags: ['Spaces'],
      summary: 'Get the participants of a space',
      description: 'Get the participants of a space\nOauthScopes: READ_SPACE',
      operationId: 'searchSpaceParticipants',
      security: [{ oauth: ['ALL', 'READ_SPACE'] }],
    },
  })
  .put('/spaces/:spaceId/updateTimestamp', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: SpacesModel.updateReadTimestampParams,
    body: SpacesModel.updateReadTimestampBody,
    response: { 200: t.Void(), 401: t.Void(), 500: t.Void(), 503: t.Void() },
    detail: {
      tags: ['Spaces'],
      summary: 'Update read timestamp',
      description: 'Update read timestamp\nOauthScopes: READ_SPACE, WRITE_SPACE',
      operationId: 'updateReadTimestamp',
      security: [{ oauth: ['ALL', 'READ_SPACE', 'WRITE_SPACE'] }],
    },
  })
  .put('/spaces/:spaceId/participant', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: SpacesModel.updateParticipantInSpaceParams,
    body: SpacesModel.updateParticipantInSpaceBody,
    response: { 200: t.Void(), 401: t.Void(), 500: t.Void(), 503: t.Void() },
    detail: {
      tags: ['Spaces'],
      summary: 'Update participant',
      description:
        'Update participant in space\nOauthScopes: WRITE_SPACE, MANAGE_SPACE, ORGANIZE_SPACE',
      operationId: 'updateParticipantInSpace',
      security: [{ oauth: ['ALL', 'WRITE_SPACE', 'MANAGE_SPACE', 'ORGANIZE_SPACE'] }],
    },
  })
  .get('/spaces/:spaceId/participant/import', ({ params }) => { throw new Error('Not implemented') }, {
    params: SpacesModel.getParticipantsImportDataParams,
    response: { 200: 'ParticipantsImportDataResult', 401: t.Void(), 500: t.Void(), 503: t.Void() },
    detail: {
      tags: ['Spaces'],
      summary: 'missing documentation',
      description: 'missing documentation\nOauthScopes: READ_SPACE',
      operationId: 'getParticipantsImportData',
      security: [{ oauth: ['ALL', 'READ_SPACE'] }],
    },
  })
  .post('/spaces/:spaceId/participant/request', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: SpacesModel.requestSpaceAccesParams,
    body: SpacesModel.requestSpaceAccesBody,
    response: { 200: t.Void(), 400: t.Void(), 401: t.Void(), 500: t.Void(), 503: t.Void() },
    detail: {
      tags: ['Spaces'],
      summary: 'request access for a space',
      description: 'request access for a space\nOauthScopes: READ_SPACE',
      operationId: 'requestSpaceAcces',
      security: [{ oauth: ['ALL', 'READ_SPACE'] }],
    },
  })
  .post('/spaces/:spaceId/participant/:participantId/deny', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: SpacesModel.denySpaceAccesParams,
    body: SpacesModel.denySpaceAccesBody,
    response: { 200: t.Void(), 400: t.Void(), 401: t.Void(), 500: t.Void(), 503: t.Void() },
    detail: {
      tags: ['Spaces'],
      summary: 'Deny access for a space',
      description: 'Deny access for a space\nOauthScopes: WRITE_SPACE, MANAGE_SPACE',
      operationId: 'denySpaceAcces',
      security: [{ oauth: ['ALL', 'WRITE_SPACE', 'MANAGE_SPACE'] }],
    },
  })
  .post('/spaces/:spaceId/participant/:participantId/grant', ({ params }) => { throw new Error('Not implemented') }, {
    params: SpacesModel.grantSpaceAccesParams,
    response: { 200: t.Void(), 400: t.Void(), 401: t.Void(), 500: t.Void(), 503: t.Void() },
    detail: {
      tags: ['Spaces'],
      summary: 'grant access for a space',
      description: 'grant access for a space\nOauthScopes: WRITE_SPACE, MANAGE_SPACE',
      operationId: 'grantSpaceAcces',
      security: [{ oauth: ['ALL', 'WRITE_SPACE', 'MANAGE_SPACE'] }],
    },
  })
  .post('/spaces/:spaceId/topic', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: SpacesModel.createSpaceTopicParams,
    body: SpacesModel.createSpaceTopicBody,
    response: { 200: 'SpaceTopic', 400: t.Void(), 401: t.Void(), 500: t.Void(), 503: t.Void() },
    detail: {
      tags: ['Spaces'],
      summary: 'creates a new space topic',
      description:
        'creates a new space topic\nOauthScopes: WRITE_SPACE, MANAGE_SPACE, CREATE_SPACE_CONTENT',
      operationId: 'createSpaceTopic',
      security: [{ oauth: ['ALL', 'WRITE_SPACE', 'MANAGE_SPACE', 'CREATE_SPACE_CONTENT'] }],
    },
  })
  .get('/spaces/:spaceId/topic/:topicId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: SpacesModel.v2GetTopicWithRepliesParams,
    query: SpacesModel.v2GetTopicWithRepliesQuery,
    response: { 200: 'SpaceTopicWithReplies', 401: t.Void(), 500: t.Void(), 503: t.Void() },
    detail: {
      tags: ['Spaces'],
      summary: 'Gets space replies and a topic',
      description: 'Gets a number of Space replies with a matching topic\nOauthScopes: READ_SPACE',
      operationId: 'v2GetTopicWithReplies',
      security: [{ oauth: ['ALL', 'READ_SPACE'] }],
    },
  })
  .put('/spaces/:spaceId/topic/:topicId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: SpacesModel.updateSpaceTopicParams,
    body: SpacesModel.updateSpaceTopicBody,
    response: { 200: 'SpaceTopic', 400: t.Void(), 401: t.Void(), 500: t.Void(), 503: t.Void() },
    detail: {
      tags: ['Spaces'],
      summary: 'Updates a topic',
      description: 'Updates a topic\nOauthScopes: WRITE_SPACE, UPDATE_SPACE_CONTENT',
      operationId: 'updateSpaceTopic',
      security: [{ oauth: ['ALL', 'WRITE_SPACE', 'UPDATE_SPACE_CONTENT'] }],
    },
  })
  .get('/spaces/:spaceId/topic/:topicId/reply', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: SpacesModel.getSpaceRepliesParams,
    query: SpacesModel.getSpaceRepliesQuery,
    response: { 200: 'SpaceReply', 401: t.Void(), 500: t.Void(), 503: t.Void() },
    detail: {
      tags: ['Spaces'],
      summary: 'Gets space replies',
      description: 'Gets a number of Space replies\nOauthScopes: READ_SPACE',
      operationId: 'getSpaceReplies',
      security: [{ oauth: ['ALL', 'READ_SPACE'] }],
    },
  })
  .post('/spaces/:spaceId/topic/:topicId/reply', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: SpacesModel.createReplyParams,
    body: SpacesModel.createReplyBody,
    response: { 200: 'SpaceReply', 400: t.Void(), 401: t.Void(), 500: t.Void(), 503: t.Void() },
    detail: {
      tags: ['Spaces'],
      summary: 'creates a reply to a topic',
      description: 'creates a reply to a topic\nOauthScopes: WRITE_SPACE',
      operationId: 'createReply',
      security: [{ oauth: ['ALL', 'WRITE_SPACE'] }],
    },
  })
  .put('/spaces/:spaceId/topic/:topicId/reply/:replyId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: SpacesModel.updateSpaceReplyParams,
    body: SpacesModel.updateSpaceReplyBody,
    response: { 200: 'SpaceReply', 400: t.Void(), 401: t.Void(), 500: t.Void(), 503: t.Void() },
    detail: {
      tags: ['Spaces'],
      summary: 'Updates a space reply',
      description: 'Updates a space reply\nOauthScopes: WRITE_SPACE, UPDATE_SPACE_CONTENT',
      operationId: 'updateSpaceReply',
      security: [{ oauth: ['ALL', 'WRITE_SPACE', 'UPDATE_SPACE_CONTENT'] }],
    },
  })
  .get('/spaces/:spaceId/topics', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: SpacesModel.getSpaceTopicsParams,
    query: SpacesModel.getSpaceTopicsQuery,
    response: {
      200: SpacesModel.getSpaceTopicsResponse200,
      401: t.Void(),
      500: t.Void(),
      503: t.Void(),
    },
    detail: {
      tags: ['Spaces'],
      summary: 'Gets space topics',
      description: 'Gets a number of Space topics\nOauthScopes: READ_SPACE',
      operationId: 'getSpaceTopics',
      security: [{ oauth: ['ALL', 'READ_SPACE'] }],
    },
  })
  .put('/spaces/:spaceId/welcomebox/:content', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: SpacesModel.v2UpdateWelcomeBoxContentParams,
    body: SpacesModel.v2UpdateWelcomeBoxContentBody,
    response: { 200: t.Void(), 401: t.Void(), 500: t.Void(), 503: t.Void() },
    detail: {
      tags: ['Spaces'],
      summary: 'Update content of welcome box',
      description:
        'Update content of the welcome box of a space\nOauthScopes: MANAGE_SPACE, WRITE_SPACE',
      operationId: 'v2UpdateWelcomeBoxContent',
      security: [{ oauth: ['ALL', 'MANAGE_SPACE', 'WRITE_SPACE'] }],
    },
  })
  .put('/spaces/:spaceId/pin', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: SpacesModel.pinTopicParams,
    body: SpacesModel.pinTopicBody,
    response: { 200: t.Void(), 401: t.Void(), 500: t.Void(), 503: t.Void() },
    detail: {
      tags: ['Spaces'],
      summary: 'Pin a topic',
      description: 'Pin a topic\nOauthScopes: WRITE_SPACE, MANAGE_SPACE',
      operationId: 'pinTopic',
      security: [{ oauth: ['ALL', 'WRITE_SPACE', 'MANAGE_SPACE'] }],
    },
  })
  .put('/spaces/:spaceId/unpin', ({ params }) => { throw new Error('Not implemented') }, {
    params: SpacesModel.unpinTopicParams,
    response: { 200: t.Void(), 401: t.Void(), 500: t.Void(), 503: t.Void() },
    detail: {
      tags: ['Spaces'],
      summary: 'Unpin a topic',
      description: 'Unpin a topic\nOauthScopes: WRITE_SPACE, MANAGE_SPACE',
      operationId: 'unpinTopic',
      security: [{ oauth: ['ALL', 'WRITE_SPACE', 'MANAGE_SPACE'] }],
    },
  })
