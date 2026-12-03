import { Elysia, t } from 'elysia'
import {
  AttachmentSchema,
  BridgeNumberSchema,
  ConversationSchema,
  ConversationDetailsSchema,
  ConversationItemSchema,
  ConversationParticipantSchema,
  ConversationParticipantsListSchema,
  ConversationSearchResultSchema,
  ConversationSearchResultItemSchema,
  ConversationTextItemSchema,
  ConversationsPageSchema,
  LabelSchema,
  PinnedTopicSchema,
  PreviewSchema,
  RtcEndedSchema,
  RtcItemSchema,
  RtcMovedSchema,
  RtcParticipantSchema,
  SystemItemSchema,
} from '../../components/schemas'
import { ConversationsModel } from './model'

export const conversations = new Elysia()
  .model({
    Attachment: AttachmentSchema,
    BridgeNumber: BridgeNumberSchema,
    Conversation: ConversationSchema,
    ConversationDetails: ConversationDetailsSchema,
    ConversationItem: ConversationItemSchema,
    ConversationParticipant: ConversationParticipantSchema,
    ConversationParticipantsList: ConversationParticipantsListSchema,
    ConversationSearchResult: ConversationSearchResultSchema,
    ConversationSearchResultItem: ConversationSearchResultItemSchema,
    ConversationTextItem: ConversationTextItemSchema,
    ConversationsPage: ConversationsPageSchema,
    Label: LabelSchema,
    PinnedTopic: PinnedTopicSchema,
    Preview: PreviewSchema,
    RtcEnded: RtcEndedSchema,
    RtcItem: RtcItemSchema,
    RtcMoved: RtcMovedSchema,
    RtcParticipant: RtcParticipantSchema,
    SystemItem: SystemItemSchema,
  })
  .get('/conversations', ({ query }) => { throw new Error('Not implemented') }, {
    query: ConversationsModel.getConversationsQuery,
    response: {
      200: ConversationsModel.getConversationsResponse200,
      400: t.Void(),
      401: t.Void(),
      500: t.Void(),
      503: t.Void(),
    },
    detail: {
      tags: ['Conversations'],
      summary: 'Gets a list of conversations',
      description:
        'Gets a list of conversations and communities the authenticated user participates in.\nOauthScopes: READ_CONVERSATIONS',
      operationId: 'getConversations',
      security: [{ oauth: ['ALL', 'READ_CONVERSATIONS'] }],
    },
  })
  .get('/conversations/byIds', ({ query }) => { throw new Error('Not implemented') }, {
    query: ConversationsModel.getConversationsByIdQuery,
    response: {
      200: ConversationsModel.getConversationsByIdResponse200,
      400: t.Void(),
      401: t.Void(),
      500: t.Void(),
      503: t.Void(),
    },
    detail: {
      tags: ['Conversations'],
      summary: 'Gets conversations',
      description: 'Gets conversation based on the given IDs.\nOauthScopes: READ_CONVERSATIONS',
      operationId: 'getConversationsById',
      security: [{ oauth: ['ALL', 'READ_CONVERSATIONS'] }],
    },
  })
  .get('/conversations/community', ({ query }) => { throw new Error('Not implemented') }, {
    query: ConversationsModel.getCommunityConversationsQuery,
    response: {
      200: ConversationsModel.getCommunityConversationsResponse200,
      400: t.Void(),
      401: t.Void(),
      500: t.Void(),
      503: t.Void(),
    },
    detail: {
      tags: ['Conversations'],
      summary: 'Gets a list of communities',
      description:
        'Gets a list of communities. This endpoint can be used to explore the communities the authenticated user could join.\nOauthScopes: READ_CONVERSATIONS',
      operationId: 'getCommunityConversations',
      security: [{ oauth: ['ALL', 'READ_CONVERSATIONS'] }],
    },
  })
  .post('/conversations/community', ({ body }) => { throw new Error('Not implemented') }, {
    body: ConversationsModel.createCommunityConversationBody,
    response: { 200: 'Conversation', 400: t.Void(), 401: t.Void(), 500: t.Void(), 503: t.Void() },
    detail: {
      tags: ['Conversations'],
      summary: 'Creates a community conversation',
      description:
        'Creates a community. Communities are open conversations that anyone in a Circuit domain (tenant) can join without having to be added by another user.\nOauthScopes: WRITE_CONVERSATIONS, MANAGE_CONVERSATIONS',
      operationId: 'createCommunityConversation',
      security: [{ oauth: ['ALL', 'WRITE_CONVERSATIONS', 'MANAGE_CONVERSATIONS'] }],
    },
  })
  .put('/conversations/community/:convId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ConversationsModel.updateConversationCommunityParams,
    body: ConversationsModel.updateConversationCommunityBody,
    response: { 200: 'Conversation', 400: t.Void(), 401: t.Void(), 500: t.Void(), 503: t.Void() },
    detail: {
      tags: ['Conversations'],
      summary: 'Updates the information of a community',
      description:
        'Updates the information of the given community.\nOauthScopes: WRITE_CONVERSATIONS, MANAGE_CONVERSATIONS',
      operationId: 'updateConversationCommunity',
      security: [{ oauth: ['ALL', 'WRITE_CONVERSATIONS', 'MANAGE_CONVERSATIONS'] }],
    },
  })
  .post('/conversations/community/:convId/join', ({ params }) => { throw new Error('Not implemented') }, {
    params: ConversationsModel.joinCommunityConversationParams,
    response: { 200: 'Conversation', 400: t.Void(), 401: t.Void(), 500: t.Void(), 503: t.Void() },
    detail: {
      tags: ['Conversations'],
      summary: 'Adds the authenticated user to a community',
      description:
        'Adds the authenticated user to the given community (i.e., allows the user to join this community). Contrary to the operation of adding a new participant, this operation can only be performed by a user who is not yet a member of the community.\nOauthScopes: WRITE_CONVERSATIONS, MANAGE_CONVERSATIONS',
      operationId: 'joinCommunityConversation',
      security: [{ oauth: ['ALL', 'WRITE_CONVERSATIONS', 'MANAGE_CONVERSATIONS'] }],
    },
  })
  .post('/conversations/community/:convId/participants', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ConversationsModel.addParticipantCommunityParams,
    body: ConversationsModel.addParticipantCommunityBody,
    response: { 200: 'Conversation', 400: t.Void(), 401: t.Void(), 500: t.Void(), 503: t.Void() },
    detail: {
      tags: ['Conversations'],
      summary: 'Adds participants to a community',
      description:
        'Adds one or more participants to the given community. This operation can only be performed by a user who is already a member of the community.\nOauthScopes: WRITE_CONVERSATIONS, MANAGE_CONVERSATIONS',
      operationId: 'addParticipantCommunity',
      security: [{ oauth: ['ALL', 'WRITE_CONVERSATIONS', 'MANAGE_CONVERSATIONS'] }],
    },
  })
  .delete('/conversations/community/:convId/participants', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ConversationsModel.removeParticipantCommunityParams,
    query: ConversationsModel.removeParticipantCommunityQuery,
    response: { 200: 'Conversation', 400: t.Void(), 401: t.Void(), 500: t.Void(), 503: t.Void() },
    detail: {
      tags: ['Conversations'],
      summary: 'Removes participants from a community',
      description:
        'Removes one or more participants from the given community. The last participant of a community cannot be removed. This operation can only be performed by a user who is already a member of the community.\nOauthScopes: WRITE_CONVERSATIONS, MANAGE_CONVERSATIONS',
      operationId: 'removeParticipantCommunity',
      security: [{ oauth: ['ALL', 'WRITE_CONVERSATIONS', 'MANAGE_CONVERSATIONS'] }],
    },
  })
  .get('/conversations/conversationdetails', ({ query }) => { throw new Error('Not implemented') }, {
    query: ConversationsModel.getJoinDetailsMultipleQuery,
    response: {
      200: ConversationsModel.getJoinDetailsMultipleResponse200,
      400: t.Void(),
      401: t.Void(),
      500: t.Void(),
      503: t.Void(),
    },
    detail: {
      tags: ['Conversations'],
      summary: 'Gets the conference details for multiple conversations',
      description:
        'Gets the conference details of the given conversations. Conference details include the URL, which is used to join the conference through a web or mobile application, as well as the dial-in phone numbers and conference PIN, which are used to join the conference by phone.\nOauthScopes: READ_CONVERSATIONS',
      operationId: 'getJoinDetailsMultiple',
      security: [{ oauth: ['ALL', 'READ_CONVERSATIONS'] }],
    },
  })
  .get('/conversations/direct', ({ query }) => { throw new Error('Not implemented') }, {
    query: ConversationsModel.getDirectConversationQuery,
    response: { 200: 'Conversation', 400: t.Void(), 401: t.Void(), 500: t.Void(), 503: t.Void() },
    detail: {
      tags: ['Conversations'],
      summary: 'Checks for a 1-to-1 conversation',
      description:
        'Checks if a 1-to-1 conversation between the authenticated user and the user with the provided userId exists.\nOauthScopes: READ_CONVERSATIONS',
      operationId: 'getDirectConversation',
      security: [{ oauth: ['ALL', 'READ_CONVERSATIONS'] }],
    },
  })
  .post('/conversations/direct', ({ body }) => { throw new Error('Not implemented') }, {
    body: ConversationsModel.createDirectConversationBody,
    response: {
      200: 'Conversation',
      400: t.Void(),
      401: t.Void(),
      409: 'Conversation',
      500: t.Void(),
      503: t.Void(),
    },
    detail: {
      tags: ['Conversations'],
      summary: 'Creates a 1-to-1 conversation',
      description:
        'Creates a 1-to-1 conversation between the authenticated user and the user with the provided userId. In case there is already an existing 1-to-1 conversation between these users, the endpoint returns the existing conversation.\nOauthScopes: WRITE_CONVERSATIONS, MANAGE_CONVERSATIONS',
      operationId: 'createDirectConversation',
      security: [{ oauth: ['ALL', 'WRITE_CONVERSATIONS', 'MANAGE_CONVERSATIONS'] }],
    },
  })
  .get('/conversations/favorite', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void(), 400: t.Void(), 401: t.Void(), 500: t.Void(), 503: t.Void() },
    detail: {
      tags: ['Conversations'],
      summary: 'Gets favorite conversations',
      description:
        'Gets the conversationIds which are marked as favorites.\nOauthScopes: READ_CONVERSATIONS',
      operationId: 'getFavoriteConversations',
      security: [{ oauth: ['ALL', 'READ_CONVERSATIONS'] }],
    },
  })
  .post('/conversations/group', ({ body }) => { throw new Error('Not implemented') }, {
    body: ConversationsModel.createGroupConversationBody,
    response: { 200: 'Conversation', 400: t.Void(), 401: t.Void(), 500: t.Void(), 503: t.Void() },
    detail: {
      tags: ['Conversations'],
      summary: 'Creates a group conversation',
      description:
        'Creates a group conversation between three or more users. The authenticated user is directly added to this conversation.\nOauthScopes: WRITE_CONVERSATIONS, MANAGE_CONVERSATIONS',
      operationId: 'createGroupConversation',
      security: [{ oauth: ['ALL', 'WRITE_CONVERSATIONS', 'MANAGE_CONVERSATIONS'] }],
    },
  })
  .put('/conversations/group/:convId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ConversationsModel.updateConversationGroupParams,
    body: ConversationsModel.updateConversationGroupBody,
    response: { 200: 'Conversation', 400: t.Void(), 401: t.Void(), 500: t.Void(), 503: t.Void() },
    detail: {
      tags: ['Conversations'],
      summary: 'Updates the information of a group conversation',
      description:
        'Updates the information of the given group conversation.\nOauthScopes: WRITE_CONVERSATIONS, MANAGE_CONVERSATIONS',
      operationId: 'updateConversationGroup',
      security: [{ oauth: ['ALL', 'WRITE_CONVERSATIONS', 'MANAGE_CONVERSATIONS'] }],
    },
  })
  .post('/conversations/group/:convId/participants', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ConversationsModel.addParticipantGroupParams,
    body: ConversationsModel.addParticipantGroupBody,
    response: { 200: 'Conversation', 400: t.Void(), 401: t.Void(), 500: t.Void(), 503: t.Void() },
    detail: {
      tags: ['Conversations'],
      summary: 'Adds participants to a group conversation',
      description:
        'Adds one or more participants to the given group conversation. This operation can only be performed by a user who is already a member of the conversation.\nOauthScopes: WRITE_CONVERSATIONS, MANAGE_CONVERSATIONS',
      operationId: 'addParticipantGroup',
      security: [{ oauth: ['ALL', 'WRITE_CONVERSATIONS', 'MANAGE_CONVERSATIONS'] }],
    },
  })
  .delete('/conversations/group/:convId/participants', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ConversationsModel.removeParticipantGroupParams,
    query: ConversationsModel.removeParticipantGroupQuery,
    response: { 200: 'Conversation', 400: t.Void(), 401: t.Void(), 500: t.Void(), 503: t.Void() },
    detail: {
      tags: ['Conversations'],
      summary: 'Removes participants from a group conversation',
      description:
        'Removes one or more participants from the given group conversation. The last participant of a group conversation cannot be removed. This operation can only be performed on behalf of a user who is already a member of the conversation.\nOauthScopes: WRITE_CONVERSATIONS, MANAGE_CONVERSATIONS',
      operationId: 'removeParticipantGroup',
      security: [{ oauth: ['ALL', 'WRITE_CONVERSATIONS', 'MANAGE_CONVERSATIONS'] }],
    },
  })
  .get('/conversations/label/:labelId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ConversationsModel.getConversationsByLabelParams,
    query: ConversationsModel.getConversationsByLabelQuery,
    response: {
      200: 'ConversationsPage',
      400: t.Void(),
      401: t.Void(),
      500: t.Void(),
      503: t.Void(),
    },
    detail: {
      tags: ['Conversations'],
      summary: 'Returns conversations with a certain label',
      description:
        'Returns conversations with matching labels and paginated \nOauthScopes: READ_CONVERSATIONS',
      operationId: 'getConversationsByLabel',
      security: [{ oauth: ['ALL', 'READ_CONVERSATIONS'] }],
    },
  })
  .get('/conversations/messages/flag', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void(), 401: t.Void(), 500: t.Void(), 503: t.Void() },
    detail: {
      tags: ['Conversations'],
      summary: 'Gets a list of the flagged messages',
      description:
        'Gets a list of all the messages the authenticated user has flagged. This endpoint should be used carefully in case where the authenticated user has a lot of flagged messages.\nOauthScopes: READ_CONVERSATIONS',
      operationId: 'getFlagItemConv',
      security: [{ oauth: ['ALL', 'READ_CONVERSATIONS'] }],
    },
  })
  .get('/conversations/messages/:itemId', ({ params }) => { throw new Error('Not implemented') }, {
    params: ConversationsModel.getSingleConversationtemParams,
    response: {
      200: 'ConversationItem',
      400: t.Void(),
      401: t.Void(),
      500: t.Void(),
      503: t.Void(),
    },
    detail: {
      tags: ['Conversations'],
      summary: 'Returns a text item',
      description: 'Returns a text item for a given item id\nOauthScopes: READ_CONVERSATIONS',
      operationId: 'getSingleConversationtem',
      security: [{ oauth: ['ALL', 'READ_CONVERSATIONS'] }],
    },
  })
  .post('/conversations/moderate/:convId', ({ params }) => { throw new Error('Not implemented') }, {
    params: ConversationsModel.moderateConversationParams,
    response: { 200: t.Void(), 401: t.Void(), 403: t.Void(), 500: t.Void(), 503: t.Void() },
    detail: {
      tags: ['Conversations'],
      summary: 'Set conversation moderated',
      description:
        'Set a conversation in moderatd mode. Moderators can be added and removed\nOauthScopes: WRITE_CONVERSATIONS, MODERATE_CONVERSATIONS',
      operationId: 'moderateConversation',
      security: [{ oauth: ['ALL', 'WRITE_CONVERSATIONS', 'MODERATE_CONVERSATIONS'] }],
    },
  })
  .get('/conversations/resolveinvitetoken', ({ query }) => { throw new Error('Not implemented') }, {
    query: ConversationsModel.resolveInvitationTokenQuery,
    response: {
      200: 'Conversation',
      400: t.Void(),
      401: t.Void(),
      404: t.Void(),
      500: t.Void(),
      503: t.Void(),
    },
    detail: {
      tags: ['Conversations'],
      summary: 'Resolves an invite token to a conversation',
      description: 'Resolves an invite token to a conversation\nOauthScopes: READ_CONVERSATIONS',
      operationId: 'resolveInvitationToken',
      security: [{ oauth: ['ALL', 'READ_CONVERSATIONS'] }],
    },
  })
  .get('/conversations/search', ({ query }) => { throw new Error('Not implemented') }, {
    query: ConversationsModel.searchConversationsQuery,
    response: {
      200: 'ConversationSearchResult',
      400: t.Void(),
      401: t.Void(),
      500: t.Void(),
      503: t.Void(),
    },
    detail: {
      tags: ['Conversations'],
      summary: 'Performs a conversation search',
      description:
        'Performs a search for conversation content. A maximum of 100 conversations is returned. If you hit this limit you should refine the search term.\nOauthScopes: READ_CONVERSATIONS',
      operationId: 'searchConversations',
      security: [{ oauth: ['ALL', 'READ_CONVERSATIONS'] }],
    },
  })
  .post('/conversations/unmoderate/:convId', ({ params }) => { throw new Error('Not implemented') }, {
    params: ConversationsModel.unmoderateConversationParams,
    response: { 200: t.Void(), 401: t.Void(), 403: t.Void(), 500: t.Void(), 503: t.Void() },
    detail: {
      tags: ['Conversations'],
      summary: 'Set conversation unmoderated',
      description:
        'Set a conversation to unmoderatd mode\nOauthScopes: WRITE_CONVERSATIONS, MODERATE_CONVERSATIONS',
      operationId: 'unmoderateConversation',
      security: [{ oauth: ['ALL', 'WRITE_CONVERSATIONS', 'MODERATE_CONVERSATIONS'] }],
    },
  })
  .get('/conversations/:convId', ({ params }) => { throw new Error('Not implemented') }, {
    params: ConversationsModel.getConversationbyIdParams,
    response: { 200: 'Conversation', 400: t.Void(), 401: t.Void(), 500: t.Void(), 503: t.Void() },
    detail: {
      tags: ['Conversations'],
      summary: 'Gets a conversation',
      description: 'Gets a conversation based on the given ID.\nOauthScopes: READ_CONVERSATIONS',
      operationId: 'getConversationbyId',
      security: [{ oauth: ['ALL', 'READ_CONVERSATIONS'] }],
    },
  })
  .post('/conversations/:convId/archive', ({ params }) => { throw new Error('Not implemented') }, {
    params: ConversationsModel.archiveConversationParams,
    response: { 200: t.Void(), 400: t.Void(), 401: t.Void(), 500: t.Void(), 503: t.Void() },
    detail: {
      tags: ['Conversations'],
      summary: 'Archives conversation',
      description: 'Archives a conversation by muting it\nOauthScopes: WRITE_CONVERSATIONS',
      operationId: 'archiveConversation',
      security: [{ oauth: ['ALL', 'WRITE_CONVERSATIONS'] }],
    },
  })
  .delete('/conversations/:convId/archive', ({ params }) => { throw new Error('Not implemented') }, {
    params: ConversationsModel.undoArchiveConversationParams,
    response: { 200: t.Void(), 400: t.Void(), 401: t.Void(), 500: t.Void(), 503: t.Void() },
    detail: {
      tags: ['Conversations'],
      summary: 'Unmute conversation',
      description:
        'The conversation will no longer be archived but active again\nOauthScopes: WRITE_CONVERSATIONS',
      operationId: 'undoArchiveConversation',
      security: [{ oauth: ['ALL', 'WRITE_CONVERSATIONS'] }],
    },
  })
  .get('/conversations/:convId/conversationdetails', ({ params }) => { throw new Error('Not implemented') }, {
    params: ConversationsModel.getJoinDetailsParams,
    response: {
      200: 'ConversationDetails',
      400: t.Void(),
      401: t.Void(),
      500: t.Void(),
      503: t.Void(),
    },
    detail: {
      tags: ['Conversations'],
      summary: 'Gets the conference details of a conversation',
      description:
        'Gets the conference details of the given conversation. Conference details include the URL, which is used to join the conference through a web or mobile application, as well as the dial-in phone numbers and conference PIN, which are used to join the conference by phone.\nOauthScopes: READ_CONVERSATIONS',
      operationId: 'getJoinDetails',
      security: [{ oauth: ['ALL', 'READ_CONVERSATIONS'] }],
    },
  })
  .post('/conversations/:convId/favorite', ({ params }) => { throw new Error('Not implemented') }, {
    params: ConversationsModel.addFavoriteParams,
    response: { 200: t.Void(), 400: t.Void(), 401: t.Void(), 500: t.Void(), 503: t.Void() },
    detail: {
      tags: ['Conversations'],
      summary: 'Adds a conversation to the favorites',
      description:
        'Adds a conversation to the favorites. Favorites can be displayed in a separate side tab inside of the Circuit client to have a better overview of important conversations.\nOauthScopes: WRITE_CONVERSATIONS',
      operationId: 'addFavorite',
      security: [{ oauth: ['ALL', 'WRITE_CONVERSATIONS'] }],
    },
  })
  .delete('/conversations/:convId/favorite', ({ params }) => { throw new Error('Not implemented') }, {
    params: ConversationsModel.deleteFavoriteParams,
    response: { 200: t.Void(), 400: t.Void(), 401: t.Void(), 500: t.Void(), 503: t.Void() },
    detail: {
      tags: ['Conversations'],
      summary: 'Removes a conversation from favorites',
      description:
        'Removes a conversation from favorites. Favorites can be displayed in a separate side tab inside of the Circuit client to have a better overview of important conversations.\nOauthScopes: WRITE_CONVERSATIONS',
      operationId: 'deleteFavorite',
      security: [{ oauth: ['ALL', 'WRITE_CONVERSATIONS'] }],
    },
  })
  .get('/conversations/:convId/items', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ConversationsModel.getConversationItemsParams,
    query: ConversationsModel.getConversationItemsQuery,
    response: {
      200: ConversationsModel.getConversationItemsResponse200,
      400: t.Void(),
      401: t.Void(),
      500: t.Void(),
      503: t.Void(),
    },
    detail: {
      tags: ['Conversations'],
      summary: 'Gets a list of conversation items',
      description: 'Gets a list of conversation items.\nOauthScopes: READ_CONVERSATIONS',
      operationId: 'getConversationItems',
      security: [{ oauth: ['ALL', 'READ_CONVERSATIONS'] }],
    },
  })
  .post('/conversations/:convId/label', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ConversationsModel.assignLabelParams,
    body: ConversationsModel.assignLabelBody,
    response: { 200: 'Label', 400: t.Void(), 401: t.Void(), 500: t.Void(), 503: t.Void() },
    detail: {
      tags: ['Conversations'],
      summary: 'Adds a label to a conversation',
      description:
        'Adds a label to a conversation, you can search and organize your conversations based on these labels\nOauthScopes: WRITE_CONVERSATIONS, ORGANIZE_CONVERSATIONS',
      operationId: 'assignLabel',
      security: [{ oauth: ['ALL', 'WRITE_CONVERSATIONS', 'ORGANIZE_CONVERSATIONS'] }],
    },
  })
  .delete('/conversations/:convId/label/:labelId', ({ params }) => { throw new Error('Not implemented') }, {
    params: ConversationsModel.unassignLabelParams,
    response: { 200: 'Label', 400: t.Void(), 401: t.Void(), 500: t.Void(), 503: t.Void() },
    detail: {
      tags: ['Conversations'],
      summary: 'Removes a label from a conversation',
      description:
        'Removes a label from a conversation, you can search and organize your conversations based on these labels\nOauthScopes: WRITE_CONVERSATIONS',
      operationId: 'unassignLabel',
      security: [{ oauth: ['ALL', 'WRITE_CONVERSATIONS'] }],
    },
  })
  .post('/conversations/:convId/messages', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ConversationsModel.addTextItemParams,
    body: ConversationsModel.addTextItemBody,
    response: {
      200: 'ConversationItem',
      400: t.Void(),
      401: t.Void(),
      500: t.Void(),
      503: t.Void(),
    },
    detail: {
      tags: ['Conversations'],
      summary: 'Adds a message to a conversation',
      description:
        'Adds a message to the given conversation. This operation can be only performed on behalf of a user who is already a member of the conversation.\nOauthScopes: WRITE_CONVERSATIONS, CREATE_CONVERSATIONS_CONTENT',
      operationId: 'addTextItem',
      security: [{ oauth: ['ALL', 'WRITE_CONVERSATIONS', 'CREATE_CONVERSATIONS_CONTENT'] }],
    },
  })
  .get('/conversations/:convId/messages/flag', ({ params }) => { throw new Error('Not implemented') }, {
    params: ConversationsModel.getFlagItemParams,
    response: {
      200: ConversationsModel.getFlagItemResponse200,
      400: t.Void(),
      401: t.Void(),
      500: t.Void(),
      503: t.Void(),
    },
    detail: {
      tags: ['Conversations'],
      summary: 'Gets a list of the flagged messages of a conversation',
      description:
        'Gets a list of all the flagged messages in the given conversation.\nOauthScopes: READ_CONVERSATIONS, ORGANIZE_CONVERSATIONS',
      operationId: 'getFlagItem',
      security: [{ oauth: ['ALL', 'READ_CONVERSATIONS', 'ORGANIZE_CONVERSATIONS'] }],
    },
  })
  .put('/conversations/:convId/messages/:itemId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ConversationsModel.updateTextItemParams,
    body: ConversationsModel.updateTextItemBody,
    response: {
      200: 'ConversationItem',
      400: t.Void(),
      401: t.Void(),
      500: t.Void(),
      503: t.Void(),
    },
    detail: {
      tags: ['Conversations'],
      summary: 'Updates a message',
      description:
        'Updates the content or subject of the existing message. Only the creator of the message is allowed to perform this operation.\nOauthScopes: WRITE_CONVERSATIONS, UPDATE_CONVERSATION_CONTENT',
      operationId: 'updateTextItem',
      security: [{ oauth: ['ALL', 'WRITE_CONVERSATIONS', 'UPDATE_CONVERSATION_CONTENT'] }],
    },
  })
  .post('/conversations/:convId/messages/:itemId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ConversationsModel.addTextItemWithParentParams,
    body: ConversationsModel.addTextItemWithParentBody,
    response: {
      200: 'ConversationItem',
      400: t.Void(),
      401: t.Void(),
      500: t.Void(),
      503: t.Void(),
    },
    detail: {
      tags: ['Conversations'],
      summary: 'Adds a message to an item',
      description:
        'Adds a message to the existing item. The added message will be a child item of the message with the given itemId.\nOauthScopes: WRITE_CONVERSATIONS',
      operationId: 'addTextItemWithParent',
      security: [{ oauth: ['ALL', 'WRITE_CONVERSATIONS'] }],
    },
  })
  .delete('/conversations/:convId/messages/:itemId', ({ params }) => { throw new Error('Not implemented') }, {
    params: ConversationsModel.deleteTextItemParams,
    response: {
      200: 'ConversationItem',
      400: t.Void(),
      401: t.Void(),
      500: t.Void(),
      503: t.Void(),
    },
    detail: {
      tags: ['Conversations'],
      summary: 'Deletes a message from a conversation',
      description:
        "Marks a message in the given conversation as deleted. Deleted messages are still part of the conversation, but their content is no more visible. This operation can only be performed on behalf of the message's creator.\nOauthScopes: WRITE_CONVERSATIONS, DELETE_CONVERSATIONS_CONTENT",
      operationId: 'deleteTextItem',
      security: [{ oauth: ['ALL', 'WRITE_CONVERSATIONS', 'DELETE_CONVERSATIONS_CONTENT'] }],
    },
  })
  .post('/conversations/:convId/messages/:itemId/flag', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ConversationsModel.flagItemParams,
    body: ConversationsModel.flagItemBody,
    response: { 200: t.Void(), 400: t.Void(), 401: t.Void(), 500: t.Void(), 503: t.Void() },
    detail: {
      tags: ['Conversations'],
      summary: 'Adds a flag to a message in a conversation',
      description:
        'Adds a flag to the given message in the given conversation.\nOauthScopes: WRITE_CONVERSATIONS, ORGANIZE_CONVERSATIONS',
      operationId: 'flagItem',
      security: [{ oauth: ['ALL', 'WRITE_CONVERSATIONS', 'ORGANIZE_CONVERSATIONS'] }],
    },
  })
  .delete('/conversations/:convId/messages/:itemId/flag', ({ params }) => { throw new Error('Not implemented') }, {
    params: ConversationsModel.unFlagItemParams,
    response: { 200: t.Void(), 400: t.Void(), 401: t.Void(), 500: t.Void(), 503: t.Void() },
    detail: {
      tags: ['Conversations'],
      summary: 'Removes the flag from a message',
      description:
        'Removes the flag from a given message that is posted to the given conversation.\nOauthScopes: WRITE_CONVERSATIONS, ORGANIZE_CONVERSATIONS',
      operationId: 'unFlagItem',
      security: [{ oauth: ['ALL', 'WRITE_CONVERSATIONS', 'ORGANIZE_CONVERSATIONS'] }],
    },
  })
  .post('/conversations/:convId/messages/:itemId/like', ({ params }) => { throw new Error('Not implemented') }, {
    params: ConversationsModel.likeItemParams,
    response: { 200: t.Void(), 400: t.Void(), 401: t.Void(), 500: t.Void(), 503: t.Void() },
    detail: {
      tags: ['Conversations'],
      summary: 'Adds a "like" to a message',
      description:
        'Adds a "like" to the given message in the given conversation\nOauthScopes: WRITE_CONVERSATIONS, UPDATE_CONVERSATION_CONTENT',
      operationId: 'likeItem',
      security: [{ oauth: ['ALL', 'WRITE_CONVERSATIONS', 'UPDATE_CONVERSATION_CONTENT'] }],
    },
  })
  .delete('/conversations/:convId/messages/:itemId/like', ({ params }) => { throw new Error('Not implemented') }, {
    params: ConversationsModel.unlikeItemParams,
    response: { 200: t.Void(), 400: t.Void(), 401: t.Void(), 500: t.Void(), 503: t.Void() },
    detail: {
      tags: ['Conversations'],
      summary: 'Removes a "like" from a message',
      description:
        'Removes a "like" from the given message in the given conversation\nOauthScopes: WRITE_CONVERSATIONS, UPDATE_CONVERSATION_CONTENT',
      operationId: 'unlikeItem',
      security: [{ oauth: ['ALL', 'WRITE_CONVERSATIONS', 'UPDATE_CONVERSATION_CONTENT'] }],
    },
  })
  .post('/conversations/:convId/moderators', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ConversationsModel.addModeratorsParams,
    body: ConversationsModel.addModeratorsBody,
    response: { 200: t.Void(), 400: t.Void(), 401: t.Void(), 500: t.Void(), 503: t.Void() },
    detail: {
      tags: ['Conversations'],
      summary: 'Add moderators',
      description:
        'Adds a list of moderators to a conversation\nOauthScopes: WRITE_CONVERSATIONS, MANAGE_CONVERSATIONS',
      operationId: 'addModerators',
      security: [{ oauth: ['ALL', 'WRITE_CONVERSATIONS', 'MANAGE_CONVERSATIONS'] }],
    },
  })
  .delete('/conversations/:convId/moderators', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ConversationsModel.removeModeratorsParams,
    body: ConversationsModel.removeModeratorsBody,
    response: { 200: t.Void(), 400: t.Void(), 401: t.Void(), 500: t.Void(), 503: t.Void() },
    detail: {
      tags: ['Conversations'],
      summary: 'Remove moderators',
      description:
        'Removes a list of moderators from a conversation\nOauthScopes: WRITE_CONVERSATIONS, MODERATE_CONVERSATIONS',
      operationId: 'removeModerators',
      security: [{ oauth: ['ALL', 'WRITE_CONVERSATIONS', 'MODERATE_CONVERSATIONS'] }],
    },
  })
  .get('/conversations/:convId/participants', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ConversationsModel.getParticipantsByConvIdParams,
    query: ConversationsModel.getParticipantsByConvIdQuery,
    response: {
      200: ConversationsModel.getParticipantsByConvIdResponse200,
      400: t.Void(),
      401: t.Void(),
      500: t.Void(),
      503: t.Void(),
    },
    detail: {
      tags: ['Conversations'],
      summary: 'Performs a list of participants',
      description:
        'Performs a search for participants. The max number of participants is configurable. If more participants are available a search pointer is returned for consecutive calls.\nOauthScopes: READ_CONVERSATIONS',
      operationId: 'getParticipantsByConvId',
      security: [{ oauth: ['ALL', 'READ_CONVERSATIONS'] }],
    },
  })
  .get('/conversations/:convId/pins', ({ params }) => { throw new Error('Not implemented') }, {
    params: ConversationsModel.getPinnedConversationsParams,
    response: {
      200: ConversationsModel.getPinnedConversationsResponse200,
      400: t.Void(),
      401: t.Void(),
      500: t.Void(),
      503: t.Void(),
    },
    detail: {
      tags: ['Conversations'],
      summary: 'Returns pinned topics of a conversation',
      description: 'Returns pinned topics of a conversation\nOauthScopes: READ_CONVERSATIONS',
      operationId: 'getPinnedConversations',
      security: [{ oauth: ['ALL', 'READ_CONVERSATIONS'] }],
    },
  })
  .post('/conversations/:convId/pins/:itemId', ({ params }) => { throw new Error('Not implemented') }, {
    params: ConversationsModel.pinAConversationParams,
    response: { 200: 'Conversation', 400: t.Void(), 401: t.Void(), 500: t.Void(), 503: t.Void() },
    detail: {
      tags: ['Conversations'],
      summary: 'Pins a topic of a conversation',
      description: 'Pins a topic of a conversation\nOauthScopes: READ_CONVERSATIONS',
      operationId: 'pinAConversation',
      security: [{ oauth: ['ALL', 'READ_CONVERSATIONS'] }],
    },
  })
  .delete('/conversations/:convId/pins/:itemId', ({ params }) => { throw new Error('Not implemented') }, {
    params: ConversationsModel.unPinAConversationParams,
    response: { 200: 'Conversation', 400: t.Void(), 401: t.Void(), 500: t.Void(), 503: t.Void() },
    detail: {
      tags: ['Conversations'],
      summary: 'Unpins a topic of a conversation',
      description: 'Unpins a topic of a conversation\nOauthScopes: READ_CONVERSATIONS',
      operationId: 'unPinAConversation',
      security: [{ oauth: ['ALL', 'READ_CONVERSATIONS'] }],
    },
  })
