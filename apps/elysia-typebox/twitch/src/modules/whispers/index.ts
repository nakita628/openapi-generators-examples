import { Elysia, t } from 'elysia'
import { SendWhisperBodySchema } from '../../components/schemas'
import { WhispersModel } from './model'

export const whispers = new Elysia()
  .model({ SendWhisperBody: SendWhisperBodySchema })
  .post('/whispers', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: WhispersModel.sendWhisperQuery,
    body: 'SendWhisperBody',
    response: {
      204: t.Void(),
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['Whispers'],
      summary: 'Sends a whisper message to the specified user.',
      description:
        'Sends a whisper message to the specified user.\n\nNOTE: The user sending the whisper must have a verified phone number (see the **Phone Number** setting in your [Security and Privacy](https://www.twitch.tv/settings/security) settings).\n\nNOTE: The API may silently drop whispers that it suspects of violating Twitch policies. (The API does not indicate that it dropped the whisper; it returns a 204 status code as if it succeeded.)\n\n**Rate Limits**: You may whisper to a maximum of 40 unique recipients per day. Within the per day limit, you may whisper a maximum of 3 whispers per second and a maximum of 100 whispers per minute.\n\n__Authorization:__\n\nRequires a [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens) that includes the **user:manage:whispers** scope.',
      operationId: 'send-whisper',
      security: [{ twitch_auth: ['user:manage:whispers'] }],
    },
  })
