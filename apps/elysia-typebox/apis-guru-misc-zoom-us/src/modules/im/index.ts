import { Elysia, t } from 'elysia'
import { ImModel } from './model'

export const im = new Elysia()
  .post('/im/chat/messages', ({ body }) => { throw new Error('Not implemented') }, {
    body: ImModel.sendchatbotBody,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['Chatbot Messages'],
      summary: 'Send chatbot messages',
      description:
        'Send chatbot messages from your marketplace chatbot app.<br><br>\n**Scopes:** `imchat:bot`<br>\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Medium`<br>\n**Authorization Flow**: Client Credentials Flow<br><br>\nTo get authorized, make a POST request to `/oauth/token` endpoint with grant type as `client_credentials`. <br>Use `https://api.zoom.us/oauth/token?grant_type=client_credentials` as the endpoint for the request. \nYou will need to send your ClientID and Secret as a Basic base64 encoded AUthorization header. Ex. `Basic base64Encode({client_id}:{client_sceret})`<br><br> Next, use the token recieved (access_token) as a bearer token while making the POST /im/chat/messages request to send chatbot messages.<br><br>\nLearn more about how to authorize chatbots in the [Chatbot Authorization](https://marketplace.zoom.us/docs/guides/chatbots/authorization) guide.',
      operationId: 'sendchatbot',
      security: [{ Client_Credentials: [] }],
    },
  })
  .put('/im/chat/messages/:message_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ImModel.editChatbotMessageParams,
    body: ImModel.editChatbotMessageBody,
    response: { 200: ImModel.editChatbotMessageResponse200 },
    detail: {
      tags: ['Chatbot Messages'],
      summary: 'Edit a chatbot message',
      description:
        'Edit a message that was [sent](https://marketplace.zoom.us/docs/api-reference/zoom-api/im-chat/sendchatbot) by your Chatbot app.<br> After sending a message using the Send Chatbot Message API, you must store the messageId returned in the response so that you can make edits to the associated message using this API.\n\n**Scope:** `imchat:bot`<br>\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Medium`<br>\n**Authorization Flow**: Client Credentials Flow<br><br>\nTo get authorized, make a POST request to `/oauth/token` endpoint with grant type as `client_credentials`. <br>Use `https://api.zoom.us/oauth/token?grant_type=client_credentials` as the endpoint for the request. \nYou will need to send your ClientID and Secret as a Basic base64 encoded AUthorization header. Ex. `Basic base64Encode({client_id}:{client_sceret})`<br><br> Next, use the token received (access_token) as a bearer token while making the PUT /im/chat/messages/{message_id} request to edit a chatbot message.<br><br>\nLearn more about how to authotize chatbots in the [Chatbot Authorization](https://marketplace.zoom.us/docs/guides/chatbots/authorization) guide.',
      operationId: 'editChatbotMessage',
      security: [{ Client_Credentials: [] }],
    },
  })
  .delete('/im/chat/messages/:message_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ImModel.deleteAChatbotMessageParams,
    body: ImModel.deleteAChatbotMessageBody,
    response: { 200: ImModel.deleteAChatbotMessageResponse200 },
    detail: {
      tags: ['Chatbot Messages'],
      summary: 'Delete a chatbot message',
      description:
        'Delete a message that was sent by your chatbot app.<br><br> **Scopes:** `imchat:bot`<br> **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Medium`<br>**Authorization Flow**: Client Credentials Flow<br><br>To get authorized, make a POST request to `/oauth/token` endpoint with grant type as `client_credentials`. <br>Use `https://api.zoom.us/oauth/token?grant_type=client_credentials` as the endpoint for the request. \nYou will need to send your ClientID and Secret as a Basic base64 encoded AUthorization header. Ex. `Basic base64Encode({client_id}:{client_sceret})`<br><br> Next, use the token received (access_token) as a bearer token while making the DELETE /im/chat/messages/{message_id} request to delete a message.<br><br>\nLearn more about how to authotize chatbots in the [Chatbot Authorization](https://marketplace.zoom.us/docs/guides/chatbots/authorization) guide.',
      operationId: 'deleteAChatbotMessage',
      security: [{ Client_Credentials: [] }],
    },
  })
  .get('/im/chat/sessions', ({ query }) => { throw new Error('Not implemented') }, {
    query: ImModel.imChatSessionsQuery,
    response: { 200: ImModel.imChatSessionsResponse200, 300: t.Void() },
    detail: {
      tags: ['IM Chat'],
      summary: 'Get IM chat sessions',
      description:
        'Retrieve IM Chat sessions for a specified period of time. <aside>Note: This API only supports Oauth2.</aside><br>\n \n**Scopes:** `imchat:read, imchat:read:admin`<br>\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Heavy`\n \n Please see our [announcements page related to this deprecation](https://marketplace.zoom.us/docs/guides/stay-up-to-date/announcements#im-api-notice).',
      operationId: 'imChatSessions',
      security: [{ OAuth: [] }],
    },
  })
  .get('/im/chat/sessions/:sessionId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ImModel.imChatMessagesParams,
    query: ImModel.imChatMessagesQuery,
    response: { 200: ImModel.imChatMessagesResponse200, 300: t.Void() },
    detail: {
      tags: ['IM Chat'],
      summary: 'Get IM chat messages',
      description:
        'Retrieve IM chat messages for a specified period of time. <aside>Note: This API only supports oauth2.</aside><br><br>\n\n**Scopes:** `imchat:read`<br>\n\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Medium`<br>\n \nPlease see our [announcements page related to this deprecation](https://marketplace.zoom.us/docs/guides/stay-up-to-date/announcements#im-api-notice).\n \n\n',
      operationId: 'imChatMessages',
    },
  })
  .get('/im/groups', () => { throw new Error('Not implemented') }, {
    response: { 200: ImModel.imGroupsResponse200, 404: t.Void() },
    detail: {
      tags: ['IM Groups'],
      summary: 'List IM directory groups',
      description:
        'List [IM directory groups](https://support.zoom.us/hc/en-us/articles/203749815-IM-Management).<br><br>\n**Scopes**: `imgroup:read:admin`<br>\n \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Medium`',
      operationId: 'imGroups',
    },
  })
  .post('/im/groups', ({ body }) => { throw new Error('Not implemented') }, {
    body: ImModel.imGroupCreateBody,
    response: {
      200: t.Void(),
      201: ImModel.imGroupCreateResponse201,
      404: t.Void(),
      409: t.Void(),
    },
    detail: {
      tags: ['IM Groups'],
      summary: 'Create an IM directory group',
      description:
        'Create an [IM directory group](https://support.zoom.us/hc/en-us/articles/203749815-IM-Management) under your account.<br><br>\n**Scopes**: `imgroup:write:admin`<br>\n \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`',
      operationId: 'imGroupCreate',
    },
  })
  .get('/im/groups/:groupId', ({ params }) => { throw new Error('Not implemented') }, {
    params: ImModel.imGroupParams,
    response: { 200: ImModel.imGroupResponse200, 300: t.Void(), 404: t.Void() },
    detail: {
      tags: ['IM Groups'],
      summary: 'Retrieve an IM directory group',
      description:
        'Retrieve an [IM directory group](https://support.zoom.us/hc/en-us/articles/203749815-IM-Management) under your account.<br><br>\nScopes: `imgroup:read:admin`<br>\n\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light` ',
      operationId: 'imGroup',
    },
  })
  .delete('/im/groups/:groupId', ({ params }) => { throw new Error('Not implemented') }, {
    params: ImModel.imGroupDeleteParams,
    response: { 204: t.Void(), 300: t.Void(), 404: t.Void() },
    detail: {
      tags: ['IM Groups'],
      summary: 'Delete an IM directory group',
      description:
        'Delete an [IM directory group](https://support.zoom.us/hc/en-us/articles/203749815-IM-Management) under your account.<br><br>\nScopes: `imgroup:write:admin`<br>\n \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`',
      operationId: 'imGroupDelete',
    },
  })
  .patch('/im/groups/:groupId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ImModel.imGroupUpdateParams,
    body: ImModel.imGroupUpdateBody,
    response: { 204: t.Void(), 300: t.Void(), 404: t.Void() },
    detail: {
      tags: ['IM Groups'],
      summary: 'Update an IM directory group',
      description:
        'Update an [IM directory group](https://support.zoom.us/hc/en-us/articles/203749815-IM-Management) under your account.<br><br>\n**Scopes**: `imgroup:write:admin`<br>\n\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`',
      operationId: 'imGroupUpdate',
    },
  })
  .get('/im/groups/:groupId/members', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ImModel.imGroupMembersParams,
    query: ImModel.imGroupMembersQuery,
    response: { 200: ImModel.imGroupMembersResponse200, 300: t.Void(), 404: t.Void() },
    detail: {
      tags: ['IM Groups'],
      summary: 'List IM directory group members',
      description:
        'List the members of an [IM directory group](https://support.zoom.us/hc/en-us/articles/203749815-IM-Management).<br><br>\n**Scope:** `imgroup:read:admin`<br>\n\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Medium`',
      operationId: 'imGroupMembers',
      security: [{ OAuth: [] }],
    },
  })
  .post('/im/groups/:groupId/members', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ImModel.imGroupMembersCreateParams,
    body: ImModel.imGroupMembersCreateBody,
    response: {
      200: t.Void(),
      201: ImModel.imGroupMembersCreateResponse201,
      300: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['IM Groups'],
      summary: 'Add IM directory group members',
      description:
        'Add members to an [IM directory group](https://support.zoom.us/hc/en-us/articles/203749815-IM-Management) under an account.<br><br>\n**Scope:** `imgroup:write:admin`<br>\n\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Medium`',
      operationId: 'imGroupMembersCreate',
      security: [{ OAuth: [] }],
    },
  })
  .delete('/im/groups/:groupId/members/:memberId', ({ params }) => { throw new Error('Not implemented') }, {
    params: ImModel.imGroupMembersDeleteParams,
    response: { 200: t.Void(), 204: t.Void(), 300: t.Void(), 404: t.Void() },
    detail: {
      tags: ['IM Groups'],
      summary: 'Delete an IM directory group member',
      description:
        'Delete a member from an [IM directory group](https://support.zoom.us/hc/en-us/articles/203749815-IM-Management) under an account.<br><br>\nScopes: `imgroup:write:admin`<br>\n \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`',
      operationId: 'imGroupMembersDelete',
      security: [{ OAuth: [] }],
    },
  })
  .post('/im/users/me/chat/messages', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: ImModel.sendimmessagesQuery,
    body: ImModel.sendimmessagesBody,
    response: { 201: ImModel.sendimmessagesResponse201 },
    detail: {
      tags: ['IM Chat'],
      summary: 'Send IM messages',
      description:
        'Send chat message to a user. <aside>Note: This API only supports OAuth 2.0.</aside><br><br>**Scope:** `imchat:write`\n \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Medium` ',
      operationId: 'sendimmessages',
      security: [{ OAuth: [] }],
    },
  })
  .get('/im/users/:userId/chat/messages', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ImModel.listimmessagesParams,
    query: ImModel.listimmessagesQuery,
    response: { 200: ImModel.listimmessagesResponse200 },
    detail: {
      tags: ['IM Chat'],
      summary: 'Get user’s IM messages',
      description:
        'Get IM Chat messages for a specified period of time. <aside>Note: This API only supports Oauth2.</aside><br><br>\n**Scopes:** `imchat:read`<br>\n**[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Medium`<br>\n\nPlease see the [announcements page related to this deprecation.](https://marketplace.zoom.us/docs/guides/stay-up-to-date/announcements#im-api-notice)',
      operationId: 'listimmessages',
      security: [{ OAuth: [] }],
    },
  })
