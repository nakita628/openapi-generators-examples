import { Elysia, t } from 'elysia'
import {
  CreatePollBodySchema,
  CreatePollResponseSchema,
  EndPollBodySchema,
  EndPollResponseSchema,
  GetPollsResponseSchema,
  PollSchema,
} from '../../components/schemas'
import { PollsModel } from './model'

export const polls = new Elysia()
  .model({
    CreatePollBody: CreatePollBodySchema,
    CreatePollResponse: CreatePollResponseSchema,
    EndPollBody: EndPollBodySchema,
    EndPollResponse: EndPollResponseSchema,
    GetPollsResponse: GetPollsResponseSchema,
    Poll: PollSchema,
  })
  .get('/polls', ({ query }) => { throw new Error('Not implemented') }, {
    query: PollsModel.getPollsQuery,
    response: { 200: 'GetPollsResponse', 400: t.Void(), 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Polls'],
      summary: 'Gets a list of polls that the broadcaster created.',
      description:
        'Gets a list of polls that the broadcaster created.\n\nPolls are available for 90 days after they’re created.\n\n__Authorization:__\n\nRequires a [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens) that includes the **channel:read:polls** or **channel:manage:polls** scope.',
      operationId: 'get-polls',
      security: [{ twitch_auth: ['channel:read:polls', 'channel:manage:polls'] }],
    },
  })
  .post('/polls', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CreatePollBody',
    response: { 200: 'CreatePollResponse', 400: t.Void(), 401: t.Void() },
    detail: {
      tags: ['Polls'],
      summary: 'Creates a poll that viewers in the broadcaster’s channel can vote on.',
      description:
        'Creates a poll that viewers in the broadcaster’s channel can vote on.\n\nThe poll begins as soon as it’s created. You may run only one poll at a time.\n\n__Authorization:__\n\nRequires a [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens) that includes the **channel:manage:polls** scope.',
      operationId: 'create-poll',
      security: [{ twitch_auth: ['channel:manage:polls'] }],
    },
  })
  .patch('/polls', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'EndPollBody',
    response: { 200: 'EndPollResponse', 400: t.Void(), 401: t.Void() },
    detail: {
      tags: ['Polls'],
      summary: 'End an active poll.',
      description:
        'Ends an active poll. You have the option to end it or end it and archive it.\n\n__Authorization:__\n\nRequires a [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens) that includes the **channel:manage:polls** scope.',
      operationId: 'end-poll',
      security: [{ twitch_auth: ['channel:manage:polls'] }],
    },
  })
