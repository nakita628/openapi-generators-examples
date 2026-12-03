import { Elysia } from 'elysia'
import { EmojiBaseSchema, EmojiReactionSchema, MessagesBaseSchema } from '../../components/schemas'
import { ZulipOutgoingWebhookModel } from './model'

export const zulipOutgoingWebhook = new Elysia()
  .model({
    EmojiBase: EmojiBaseSchema,
    EmojiReaction: EmojiReactionSchema,
    MessagesBase: MessagesBaseSchema,
  })
  .post('/zulip-outgoing-webhook', () => { throw new Error('Not implemented') }, {
    response: { 200: ZulipOutgoingWebhookModel.zulipOutgoingWebhooksResponse200 },
    detail: {
      tags: ['webhooks'],
      summary: 'Outgoing webhooks',
      description:
        'Outgoing webhooks allow you to build or set up Zulip integrations which are\nnotified when certain types of messages are sent in Zulip.\n',
      operationId: 'zulip-outgoing-webhooks',
    },
  })
