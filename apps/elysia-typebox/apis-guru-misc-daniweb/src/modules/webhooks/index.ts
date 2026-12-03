import { Elysia } from 'elysia'
import {
  AppSchema,
  EndpointDeleteWebhooksIDSchema,
  EndpointGetWebhooksSchema,
  EndpointPostWebhooksSchema,
  MemberSchema,
  UserSchema,
  WebhookSchema,
} from '../../components/schemas'
import { WebhooksModel } from './model'

export const webhooks = new Elysia()
  .model({
    App: AppSchema,
    EndpointDeleteWebhooksID: EndpointDeleteWebhooksIDSchema,
    EndpointGetWebhooks: EndpointGetWebhooksSchema,
    EndpointPostWebhooks: EndpointPostWebhooksSchema,
    Member: MemberSchema,
    User: UserSchema,
    Webhook: WebhookSchema,
  })
  .get('/webhooks', () => { throw new Error('Not implemented') }, {
    response: { 200: 'EndpointGetWebhooks' },
    detail: {
      tags: ['webhooks'],
      description: 'Fetch a listing of all webhooks owned by the current user/bubble combination.',
      operationId: 'getWebhooks',
      security: [{ explicit_flow: ['basic'] }, { implicit_flow: ['basic'] }],
    },
  })
  .post('/webhooks', ({ body }) => { throw new Error('Not implemented') }, {
    body: WebhooksModel.postWebhooksBody,
    response: { 200: 'EndpointPostWebhooks' },
    detail: {
      tags: ['webhooks'],
      description:
        "Register a new webhook for the current user/bubble combination. Specify an object_id to only be notified on an event related to that specific Conversation ID, Group ID, or User ID. Your access token must have access to the user being tracked, user you are in the conversation with, or user who created the group. You must be connected with a user in order to keep track of their online status. Alternatively, do not specify an object_id to be notified on all events that are related to conversations you're in, groups you're a member of, or users you are in conversations with. You may only have one webhook for each object_id/event. The webhook URI must reside on your own server. Webhooks do not expire when the access token used to create them expires. However, they will temporarily cease to function if the user who created them deauthorizes access to the application (effectively no longer existing within the bubble), unless/until the user reauthorizes the application using OAuth.",
      operationId: 'postWebhooks',
      security: [{ explicit_flow: ['basic'] }, { implicit_flow: ['basic'] }],
    },
  })
  .delete('/webhooks/:ID', ({ params }) => { throw new Error('Not implemented') }, {
    params: WebhooksModel.deleteWebhooksByIDParams,
    response: { 200: 'EndpointDeleteWebhooksID' },
    detail: {
      tags: ['webhooks'],
      description:
        'Delete a webhook that was previously registered by the current user/bubble combination.',
      operationId: 'deleteWebhooksByID',
      security: [{ explicit_flow: ['basic'] }, { implicit_flow: ['basic'] }],
    },
  })
