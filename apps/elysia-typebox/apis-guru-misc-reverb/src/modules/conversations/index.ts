import { Elysia, t } from 'elysia'
import { ConversationsModel } from './model'

export const conversations = new Elysia()
  .post('/conversations/:conversation_id/offer', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ConversationsModel.postConversationsByConversation_idOfferParams,
    body: ConversationsModel.postConversationsByConversation_idOfferBody,
    response: { default: t.Void() },
    detail: {
      tags: ['conversations'],
      summary: 'Make an offer to the other participant in the conversation',
      description: 'Make an offer to the other participant in the conversation',
      operationId: 'postConversationsByConversation_idOffer',
      security: [{ oauth2: ['write_offers'] }],
    },
  })
  .post('/conversations/:conversation_id/offer', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ConversationsModel.postConversationsByConversation_idOfferParams,
    body: ConversationsModel.postConversationsByConversation_idOfferBody,
    response: { default: t.Void() },
    detail: {
      tags: ['conversations'],
      summary: 'Make an offer to the other participant in the conversation',
      description: 'Make an offer to the other participant in the conversation',
      operationId: 'postConversationsByConversation_idOffer',
      security: [{ oauth2: ['write_offers'] }],
    },
  })
