import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  GetPollsResponseSchema,
  CreatePollBodySchema,
  CreatePollResponseSchema,
  EndPollBodySchema,
  EndPollResponseSchema,
} from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const pollsHandler = new Hono()
  .get(
    '/polls',
    describeRoute({
      summary: 'Gets a list of polls that the broadcaster created.',
      description:
        'Gets a list of polls that the broadcaster created.\n\nPolls are available for 90 days after they’re created.\n\n__Authorization:__\n\nRequires a [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens) that includes the **channel:read:polls** or **channel:manage:polls** scope.',
      tags: ['Polls'],
      externalDocs: {
        description: 'Get Polls',
        url: 'https://dev.twitch.tv/docs/api/reference#get-polls',
      },
      operationId: 'get-polls',
      responses: {
        '200': {
          description: "Successfully retrieved the broadcaster's polls.",
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GetPollsResponseSchema)),
              examples: {
                Example: {
                  description:
                    "_Request:_\n\nGets the specified broadcaster’s list of polls.\n\n```bash\ncurl -X GET 'https://api.twitch.tv/helix/polls?broadcaster_id=141981764&id=ed961efd-8a3f-4cf5-a9d0-e616c590cd2a' \\\n-H 'Authorization: Bearer cfabdegwdoklmawdzdo98xt2fo512y' \\\n-H 'Client-Id: uo6dggojyb8d6soh92zknwmi5ej1q2'\n```",
                  value: {
                    data: [
                      {
                        id: 'ed961efd-8a3f-4cf5-a9d0-e616c590cd2a',
                        broadcaster_id: '55696719',
                        broadcaster_name: 'TwitchDev',
                        broadcaster_login: 'twitchdev',
                        title: 'Heads or Tails?',
                        choices: [
                          {
                            id: '4c123012-1351-4f33-84b7-43856e7a0f47',
                            title: 'Heads',
                            votes: 0,
                            channel_points_votes: 0,
                            bits_votes: 0,
                          },
                          {
                            id: '279087e3-54a7-467e-bcd0-c1393fcea4f0',
                            title: 'Tails',
                            votes: 0,
                            channel_points_votes: 0,
                            bits_votes: 0,
                          },
                        ],
                        bits_voting_enabled: false,
                        bits_per_vote: 0,
                        channel_points_voting_enabled: false,
                        channel_points_per_vote: 0,
                        status: 'ACTIVE',
                        duration: 1800,
                        started_at: '2021-03-19T06:08:33.871278372Z',
                      },
                    ],
                    pagination: {},
                  },
                },
              },
            },
          },
        },
        '400': { description: '* The _broadcaster\\_id_ query parameter is required.' },
        '401': {
          description:
            '* The ID in _broadcaster\\_id_ must match the user ID in the access token.\n* The Authorization header is required and must contain a user access token.\n* The user access token is missing the **channel:read:polls** scope.\n* The access token is not valid.\n* The client ID specified in the Client-Id header must match the client ID specified in the access token.',
        },
        '404': { description: '* None of the IDs in the _id_ query parameters were found.' },
      },
      security: [{ twitch_auth: ['channel:read:polls', 'channel:manage:polls'] }],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          broadcaster_id: Type.String(),
          id: Type.Optional(Type.Array(Type.String())),
          first: Type.Optional(Type.String()),
          after: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/polls',
    describeRoute({
      summary: 'Creates a poll that viewers in the broadcaster’s channel can vote on.',
      description:
        'Creates a poll that viewers in the broadcaster’s channel can vote on.\n\nThe poll begins as soon as it’s created. You may run only one poll at a time.\n\n__Authorization:__\n\nRequires a [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens) that includes the **channel:manage:polls** scope.',
      tags: ['Polls'],
      externalDocs: {
        description: 'Create Poll',
        url: 'https://dev.twitch.tv/docs/api/reference#create-poll',
      },
      operationId: 'create-poll',
      responses: {
        '200': {
          description: 'Successfully created the poll.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(CreatePollResponseSchema)),
              examples: {
                Example: {
                  description:
                    '_Request:_\n\nCreates a poll for the specified broadcaster.\n\n```bash\ncurl -X POST \'https://api.twitch.tv/helix/polls\' \\\n-H \'Authorization: Bearer cfabdegwdoklmawdzdo98xt2fo512y\' \\\n-H \'Client-Id: uo6dggojyb8d6soh92zknwmi5ej1q2\' \\\n-H \'Content-Type: application/json\' \\\n-d \'{\n  "broadcaster_id":"141981764",\n  "title":"Heads or Tails?",\n  "choices":[{\n    "title":"Heads"\n  },\n  {\n    "title":"Tails"\n  }],\n  "channel_points_voting_enabled":true,\n  "channel_points_per_vote":100,\n  "duration":1800\n}\'\n```',
                  value: {
                    data: [
                      {
                        id: 'ed961efd-8a3f-4cf5-a9d0-e616c590cd2a',
                        broadcaster_id: '141981764',
                        broadcaster_name: 'TwitchDev',
                        broadcaster_login: 'twitchdev',
                        title: 'Heads or Tails?',
                        choices: [
                          {
                            id: '4c123012-1351-4f33-84b7-43856e7a0f47',
                            title: 'Heads',
                            votes: 0,
                            channel_points_votes: 0,
                            bits_votes: 0,
                          },
                          {
                            id: '279087e3-54a7-467e-bcd0-c1393fcea4f0',
                            title: 'Tails',
                            votes: 0,
                            channel_points_votes: 0,
                            bits_votes: 0,
                          },
                        ],
                        bits_voting_enabled: false,
                        bits_per_vote: 0,
                        channel_points_voting_enabled: true,
                        channel_points_per_vote: 100,
                        status: 'ACTIVE',
                        duration: 1800,
                        started_at: '2021-03-19T06:08:33.871278372Z',
                      },
                    ],
                  },
                },
              },
            },
          },
        },
        '400': {
          description:
            "* The `broadcaster_id` field is required.\n* The `title` field is required.\n* The `choices` field is required.\n* The `duration` field is required.\n* The value in `duration` is outside the allowed range of values.\n* The value in `channel_points_per_vote` is outside the allowed range of values.\n* The value in `bits_per_vote` is outside the allowed range of values.\n* The poll's `title` is too long.\n* The choice's `title` is too long.\n* The choice's `title` failed AutoMod checks.\n* The number of choices in the poll may not be less than 2 or greater that 5.\n* The broadcaster already has a poll that's running; you may not create another poll until the current poll completes.",
        },
        '401': {
          description:
            '* The ID in `broadcaster_id` must match the user ID in the access token.\n* The Authorization header is required and must contain a user access token.\n* The user access token is missing the **channel:manage:polls** scope.\n* The access token is not valid.\n* The client ID specified in the Client-Id header does not match the client ID specified in the access token.',
        },
      },
      security: [{ twitch_auth: ['channel:manage:polls'] }],
    }),
    validator('json', toStandardSchemaV1(CreatePollBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/polls',
    describeRoute({
      summary: 'End an active poll.',
      description:
        'Ends an active poll. You have the option to end it or end it and archive it.\n\n__Authorization:__\n\nRequires a [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens) that includes the **channel:manage:polls** scope.',
      tags: ['Polls'],
      externalDocs: {
        description: 'End Poll',
        url: 'https://dev.twitch.tv/docs/api/reference#end-poll',
      },
      operationId: 'end-poll',
      responses: {
        '200': {
          description: 'Successfully ended the poll.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(EndPollResponseSchema)),
              examples: {
                Example: {
                  description:
                    '_Request:_\n\nEnds the specific poll, but allows the results to be visible for viewers.\n\n```bash\ncurl -X PATCH \'https://api.twitch.tv/helix/polls\' \\\n-H \'Authorization: Bearer cfabdegwdoklmawdzdo98xt2fo512y\' \\\n-H \'Client-Id: uo6dggojyb8d6soh92zknwmi5ej1q2\' \\\n-H \'Content-Type: application/json\' \\\n-d \'{\n  "broadcaster_id":"141981764",\n  "id":"ed961efd-8a3f-4cf5-a9d0-e616c590cd2a",\n  "status":"TERMINATED"\n}\'\n```',
                  value: {
                    data: [
                      {
                        id: 'ed961efd-8a3f-4cf5-a9d0-e616c590cd2a',
                        broadcaster_id: '141981764',
                        broadcaster_name: 'TwitchDev',
                        broadcaster_login: 'twitchdev',
                        title: 'Heads or Tails?',
                        choices: [
                          {
                            id: '4c123012-1351-4f33-84b7-43856e7a0f47',
                            title: 'Heads',
                            votes: 0,
                            channel_points_votes: 0,
                            bits_votes: 0,
                          },
                          {
                            id: '279087e3-54a7-467e-bcd0-c1393fcea4f0',
                            title: 'Tails',
                            votes: 0,
                            channel_points_votes: 0,
                            bits_votes: 0,
                          },
                        ],
                        bits_voting_enabled: false,
                        bits_per_vote: 0,
                        channel_points_voting_enabled: true,
                        channel_points_per_vote: 100,
                        status: 'TERMINATED',
                        duration: 1800,
                        started_at: '2021-03-19T06:08:33.871278372Z',
                        ended_at: '2021-03-19T06:11:26.746889614Z',
                      },
                    ],
                  },
                },
              },
            },
          },
        },
        '400': {
          description:
            '* The `broadcaster_id` field is required.\n* The `id` field is required.\n* The `status` field is required.\n* The value in the `status` field is not valid.\n* The poll must be active to terminate or archive it.',
        },
        '401': {
          description:
            '* The ID in `broadcaster_id` must match the user ID in the user access token.\n* The Authorization header is required and must contain a user access token.\n* The user access token must include the **channel:manage:polls** scope.\n* The access token is not valid.\n* The client ID specified in the Client-Id header must match the client ID specified in the access token.',
        },
      },
      security: [{ twitch_auth: ['channel:manage:polls'] }],
    }),
    validator('json', toStandardSchemaV1(EndPollBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
