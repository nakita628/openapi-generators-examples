import { t, type UnwrapSchema } from 'elysia'
import { IncomingWebhookSchema } from '../../components/schemas'

export const WebhooksModel = {
  addWebHookBody: t.Object({
    filter: t.ArrayQuery(
      t.UnionEnum(
        [
          'CONVERSATION.CREATE',
          'CONVERSATION.UPDATE',
          'CONVERSATION.ADD_ITEM',
          'CONVERSATION.UPDATE_ITEM',
          'USER.INCOMING_CALL',
          'USER.USER_UPDATED',
          'USER.USER_SETTING_UPDATED',
          'USER.SUBMIT_FORM_DATA',
        ],
        { default: undefined },
      ),
      {
        description:
          'A filter for WebHooks that checks for a list of configured events. This filter will use a regular expression to determine if it is interested in the events or not. The event itself is converted into a string of format AREA.EVENT. Examples: CONVERSATION.CREATE / USER.UPDATE',
      },
    ),
    url: t.String({ maxLength: 2048, description: 'WebHook callback URL' }),
  }),
  createIncomingWebhookParams: t.Object({ conversationId: t.String({ maxLength: 2048 }) }),
  createIncomingWebhookQuery: t.Object({
    name: t.Optional(t.String({ maxLength: 2048 })),
    userId: t.Optional(t.String({ maxLength: 2048 })),
    description: t.Optional(t.String({ maxLength: 2048 })),
  }),
  getIncomingWebhookByUserParams: t.Object({ userId: t.String({ maxLength: 2048 }) }),
  getIncomingWebhookByUserQuery: t.Object({
    pagesize: t.Optional(t.Number({ format: 'int32', minimum: 1, maximum: 100, default: 25 })),
    searchpointer: t.Optional(t.String({ maxLength: 2048 })),
  }),
  getIncomingWebhookByUserResponse200: t.Array(IncomingWebhookSchema),
  postWebhookAsSlackMessageParams: t.Object({ webhookId: t.String({ maxLength: 2048 }) }),
  postWebhookAsSlackMessageBody: t.Object({
    fileURL: t.Optional(t.String({ description: 'missing documentation' })),
    filename: t.Optional(t.String({ description: 'missing documentation' })),
    markdown: t.Optional(t.BooleanString({ description: 'missing documentation' })),
    subject: t.Optional(t.String({ description: 'missing documentation' })),
    text: t.Optional(
      t.String({
        description:
          'The text which will occur in the conversation. May contain formats like *bold* or _italic_',
      }),
    ),
  }),
  deleteIncomingWebhookParams: t.Object({ webhookId: t.String({ maxLength: 2048 }) }),
  addPresenceWebHookBody: t.Object({
    url: t.String({ maxLength: 2048, description: 'WebHook callback URL' }),
    userIds: t.ArrayQuery(t.String({ maxLength: 6500 }), {
      description: 'The IDs of the users to subscribe for their presence',
    }),
  }),
  updatePresenceWebHookParams: t.Object({ id: t.String({ maxLength: 2048 }) }),
  updatePresenceWebHookBody: t.Object({
    url: t.Optional(t.String({ maxLength: 2048, description: 'WebHook callback URL' })),
    userIds: t.Optional(
      t.ArrayQuery(t.String({ maxLength: 6500 }), {
        description: 'The IDs of the users to subscribe for their presence',
      }),
    ),
  }),
  getWebHookByIdParams: t.Object({ id: t.String({ maxLength: 2048 }) }),
  updateWebHookParams: t.Object({ id: t.String({ maxLength: 2048 }) }),
  updateWebHookBody: t.Object({
    filter: t.Optional(
      t.ArrayQuery(
        t.UnionEnum(
          [
            'CONVERSATION.CREATE',
            'CONVERSATION.UPDATE',
            'CONVERSATION.ADD_ITEM',
            'CONVERSATION.UPDATE_ITEM',
            'USER.INCOMING_CALL',
            'USER.USER_UPDATED',
            'USER.USER_SETTING_UPDATED',
            'USER.SUBMIT_FORM_DATA',
          ],
          { default: undefined },
        ),
        {
          description:
            'A filter for WebHooks that checks for a list of configured events. This filter will use a regular expression to determine if it is interested in the events or not. The event itself is converted into a string of format AREA.EVENT. Examples: CONVERSATION.CREATE / USER.UPDATE',
        },
      ),
    ),
    url: t.Optional(t.String({ maxLength: 2048, description: 'WebHook callback URL' })),
  }),
  removeWebHookParams: t.Object({ id: t.String({ maxLength: 2048 }) }),
} as const

export type WebhooksModel = {
  [k in keyof typeof WebhooksModel]: UnwrapSchema<(typeof WebhooksModel)[k]>
}
