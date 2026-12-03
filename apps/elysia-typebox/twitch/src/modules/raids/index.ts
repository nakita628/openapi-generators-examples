import { Elysia, t } from 'elysia'
import { StartARaidResponseSchema } from '../../components/schemas'
import { RaidsModel } from './model'

export const raids = new Elysia()
  .model({ StartARaidResponse: StartARaidResponseSchema })
  .post('/raids', ({ query }) => { throw new Error('Not implemented') }, {
    query: RaidsModel.startARaidQuery,
    response: {
      200: 'StartARaidResponse',
      400: t.Void(),
      401: t.Void(),
      404: t.Void(),
      409: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['Raids'],
      summary: 'Raid another channel by sending the broadcaster’s viewers to the targeted channel.',
      description:
        'Raid another channel by sending the broadcaster’s viewers to the targeted channel.\n\nWhen you call the API from a chat bot or extension, the Twitch UX pops up a window at the top of the chat room that identifies the number of viewers in the raid. The raid occurs when the broadcaster clicks **Raid Now** or after the 90-second countdown expires.\n\nTo determine whether the raid successfully occurred, you must subscribe to the [Channel Raid](https://dev.twitch.tv/docs/eventsub/eventsub-subscription-types#channelraid) event. For more information, see [Get notified when a raid begins](https://dev.twitch.tv/docs/api/raids#get-notified-when-a-raid-begins).\n\nTo cancel a pending raid, use the [Cancel a raid](https://dev.twitch.tv/docs/api/reference#cancel-a-raid) endpoint.\n\n**Rate Limit**: The limit is 10 requests within a 10-minute window.\n\n__Authorization:__\n\nRequires a [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens) that includes the **channel:manage:raids** scope.',
      operationId: 'start-a-raid',
      security: [{ twitch_auth: ['channel:manage:raids'] }],
    },
  })
  .delete('/raids', ({ query }) => { throw new Error('Not implemented') }, {
    query: RaidsModel.cancelARaidQuery,
    response: { 204: t.Void(), 400: t.Void(), 401: t.Void(), 404: t.Void(), 429: t.Void() },
    detail: {
      tags: ['Raids'],
      summary: 'Cancel a pending raid.',
      description:
        'Cancel a pending raid.\n\nYou can cancel a raid at any point up until the broadcaster clicks **Raid Now** in the Twitch UX or the 90-second countdown expires.\n\n**Rate Limit**: The limit is 10 requests within a 10-minute window.\n\n__Authorization:__\n\nRequires a [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens) that includes the **channel:manage:raids** scope.',
      operationId: 'cancel-a-raid',
      security: [{ twitch_auth: ['channel:manage:raids'] }],
    },
  })
