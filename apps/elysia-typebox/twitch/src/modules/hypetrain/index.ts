import { Elysia, t } from 'elysia'
import { GetHypeTrainStatusResponseSchema } from '../../components/schemas'
import { HypetrainModel } from './model'

export const hypetrain = new Elysia()
  .model({ GetHypeTrainStatusResponse: GetHypeTrainStatusResponseSchema })
  .get('/hypetrain/status', ({ query }) => { throw new Error('Not implemented') }, {
    query: HypetrainModel.getHypeTrainStatusQuery,
    response: { 200: 'GetHypeTrainStatusResponse', 400: t.Void(), 401: t.Void(), 500: t.Void() },
    detail: {
      tags: ['Hype Train'],
      summary: 'Gets the status of a Hype Train for the specified broadcaster.',
      description:
        'Get the status of a Hype Train for the specified broadcaster.\n\n__Authorization:__\n\n* Requires an [user access token](https://dev.twitch.tv/docs/authentication/#user-access-tokens).\n* Requires OAuth Scope: `channel:read:hype_train`.\n* Requires that `broadcaster_id` and `user_id` match in the User-Access token.',
      operationId: 'get-hype-train-status',
      security: [{ twitch_auth: ['channel:read:hype_train'] }],
    },
  })
