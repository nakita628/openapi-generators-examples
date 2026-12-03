import { Elysia, t } from 'elysia'
import { ConversationsMessageSchema, ErrorModelSchema } from '../../components/schemas'
import { ConversationsModel } from './model'

export const conversations = new Elysia()
  .model({ ConversationsMessage: ConversationsMessageSchema, ErrorModel: ErrorModelSchema })
  .post('/conversations/agentOnlinePing', ({ body }) => { throw new Error('Not implemented') }, {
    body: ConversationsModel.postConversationsAgentOnlinePingBody,
    response: {
      201: t.Void(),
      400: ConversationsModel.postConversationsAgentOnlinePingResponse400,
    },
    detail: {
      tags: ['Conversations'],
      summary: "Sets agent's status to online for 2-3 minutes",
      description:
        "Sets the agent's status to online for 2-3 minutes. We recommend pinging this endpoint every minute for as long as the agent has to be considered online. You must provide either `agentId` alone, or all three of `agentEmail` + `agentName` + `receivedFrom`.",
      operationId: 'postConversationsAgentOnlinePing',
    },
  })
  .post('/conversations/messages', ({ body }) => { throw new Error('Not implemented') }, {
    body: ConversationsModel.postConversationsMessagesBody,
    response: {
      200: 'ConversationsMessage',
      400: ConversationsModel.postConversationsMessagesResponse400,
    },
    detail: {
      tags: ['Conversations'],
      summary: 'Send a message as an agent',
      description:
        "Send a message as an agent to an existing visitor's conversation. You must provide either `agentId` alone, or all three of `agentEmail` + `agentName` + `receivedFrom` to identify the agent.",
      operationId: 'postConversationsMessages',
    },
  })
  .get('/conversations/messages/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ConversationsModel.getConversationsMessagesByIdParams,
    response: {
      200: 'ConversationsMessage',
      400: ConversationsModel.getConversationsMessagesByIdResponse400,
      404: 'ErrorModel',
    },
    detail: {
      tags: ['Conversations'],
      summary: 'Get a message',
      description: 'Retrieve a single message by its ID.',
      operationId: 'getConversationsMessagesById',
    },
  })
  .put('/conversations/messages/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ConversationsModel.putConversationsMessagesByIdParams,
    body: ConversationsModel.putConversationsMessagesByIdBody,
    response: {
      200: 'ConversationsMessage',
      400: ConversationsModel.putConversationsMessagesByIdResponse400,
      404: 'ErrorModel',
    },
    detail: {
      tags: ['Conversations'],
      summary: 'Update a message sent by an agent',
      description:
        'Update the text of a message sent by an agent. Only messages of type `agent` can be edited. The `text` and `html` fields of the message will be updated.',
      operationId: 'putConversationsMessagesById',
    },
  })
  .delete('/conversations/messages/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ConversationsModel.deleteConversationsMessagesByIdParams,
    response: {
      204: t.Void(),
      400: ConversationsModel.deleteConversationsMessagesByIdResponse400,
      404: 'ErrorModel',
    },
    detail: {
      tags: ['Conversations'],
      summary: 'Delete a message sent by an agent',
      description:
        'Delete a message sent by an agent. Only messages of type `agent` can be deleted.',
      operationId: 'deleteConversationsMessagesById',
    },
  })
  .post('/conversations/pushedMessages', ({ body }) => { throw new Error('Not implemented') }, {
    body: ConversationsModel.postConversationsPushedMessagesBody,
    response: {
      200: 'ConversationsMessage',
      400: ConversationsModel.postConversationsPushedMessagesResponse400,
    },
    detail: {
      tags: ['Conversations'],
      summary: 'Send an automated message to a visitor',
      description:
        'Send an automated (pushed) message to a visitor on behalf of an agent. Example use cases: order status updates, announcing new features in your web app, etc.',
      operationId: 'postConversationsPushedMessages',
    },
  })
  .get('/conversations/pushedMessages/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ConversationsModel.getConversationsPushedMessagesByIdParams,
    response: {
      200: 'ConversationsMessage',
      400: ConversationsModel.getConversationsPushedMessagesByIdResponse400,
      404: 'ErrorModel',
    },
    detail: {
      tags: ['Conversations'],
      summary: 'Get an automated message',
      description: 'Retrieve a single automated (pushed) message by its ID.',
      operationId: 'getConversationsPushedMessagesById',
    },
  })
  .put('/conversations/pushedMessages/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ConversationsModel.putConversationsPushedMessagesByIdParams,
    body: ConversationsModel.putConversationsPushedMessagesByIdBody,
    response: {
      200: 'ConversationsMessage',
      400: ConversationsModel.putConversationsPushedMessagesByIdResponse400,
      404: 'ErrorModel',
    },
    detail: {
      tags: ['Conversations'],
      summary: 'Update an automated message',
      description:
        'Update the text of an automated (pushed) message. The `text` and `html` fields of the message will be updated.',
      operationId: 'putConversationsPushedMessagesById',
    },
  })
  .delete('/conversations/pushedMessages/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ConversationsModel.deleteConversationsPushedMessagesByIdParams,
    response: {
      204: t.Void(),
      400: ConversationsModel.deleteConversationsPushedMessagesByIdResponse400,
      404: 'ErrorModel',
    },
    detail: {
      tags: ['Conversations'],
      summary: 'Delete an automated message',
      description: 'Delete an automated (pushed) message by its ID.',
      operationId: 'deleteConversationsPushedMessagesById',
    },
  })
  .put('/conversations/visitorGroup', ({ body }) => { throw new Error('Not implemented') }, {
    body: ConversationsModel.putConversationsVisitorGroupBody,
    response: {
      200: ConversationsModel.putConversationsVisitorGroupResponse200,
      400: ConversationsModel.putConversationsVisitorGroupResponse400,
      404: 'ErrorModel',
    },
    detail: {
      tags: ['Conversations'],
      summary: 'Set visitor group assignment',
      description:
        'Assigns a visitor to a specific agent group or removes them from their current group.',
      operationId: 'putConversationsVisitorGroup',
    },
  })
