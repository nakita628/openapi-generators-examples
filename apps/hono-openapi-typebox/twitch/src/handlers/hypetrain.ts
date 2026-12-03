import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { GetHypeTrainStatusResponseSchema } from '../components'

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

export const hypetrainHandler = new Hono().get(
  '/hypetrain/status',
  describeRoute({
    summary: 'Gets the status of a Hype Train for the specified broadcaster.',
    description:
      'Get the status of a Hype Train for the specified broadcaster.\n\n__Authorization:__\n\n* Requires an [user access token](https://dev.twitch.tv/docs/authentication/#user-access-tokens).\n* Requires OAuth Scope: `channel:read:hype_train`.\n* Requires that `broadcaster_id` and `user_id` match in the User-Access token.',
    tags: ['Hype Train'],
    externalDocs: {
      description: 'Get Hype Train Status',
      url: 'https://dev.twitch.tv/docs/api/reference#get-hype-train-status',
    },
    operationId: 'get-hype-train-status',
    responses: {
      '200': {
        description: 'Successfully retrieved the status object.',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(GetHypeTrainStatusResponseSchema)),
            examples: {
              Example: {
                description:
                  "_Request:_\n\n```bash\ncurl -X GET\n'https://api.twitch.tv/helix/hypetrain/status?broadcaster_id=123' \\\n-H 'Authorization: Bearer cfabdegwdoklmawdzdo98xt2fo512y' \\\n-H 'Client-Id: uo6dggojyb8d6soh92zknwmi5ej1q2'\n```",
                value: {
                  data: [
                    {
                      current: {
                        id: '1b0AsbInCHZW2SQFQkCzqN07Ib2',
                        broadcaster_user_id: '1337',
                        broadcaster_user_login: 'cool_user',
                        broadcaster_user_name: 'Cool_User',
                        level: 2,
                        total: 700,
                        progress: 200,
                        goal: 1000,
                        top_contributions: [
                          {
                            user_id: '123',
                            user_login: 'pogchamp',
                            user_name: 'PogChamp',
                            type: 'bits',
                            total: 50,
                          },
                          {
                            user_id: '456',
                            user_login: 'kappa',
                            user_name: 'Kappa',
                            type: 'subscription',
                            total: 45,
                          },
                        ],
                        shared_train_participants: [
                          {
                            broadcaster_user_id: '456',
                            broadcaster_user_login: 'pogchamp',
                            broadcaster_user_name: 'PogChamp',
                          },
                          {
                            broadcaster_user_id: '321',
                            broadcaster_user_login: 'pogchamp',
                            broadcaster_user_name: 'PogChamp',
                          },
                        ],
                        started_at: '2020-07-15T17:16:03.17106713Z',
                        expires_at: '2020-07-15T17:16:11.17106713Z',
                        type: 'golden_kappa',
                        is_shared_train: true,
                      },
                      all_time_high: {
                        level: 6,
                        total: 2850,
                        achieved_at: '2020-04-24T20:12:21.003802269Z',
                      },
                      shared_all_time_high: {
                        level: 16,
                        total: 23850,
                        achieved_at: '2020-04-27T20:12:21.003802269Z',
                      },
                    },
                  ],
                },
              },
            },
          },
        },
      },
      '400': { description: 'The ID in the `broadcaster_id` query parameter is not valid.' },
      '401': {
        description:
          '* The OAuth token is not valid.\n* The Authorization header is required and must contain a user access token.',
      },
      '500': { description: 'Internal Server Error.' },
    },
    security: [{ twitch_auth: ['channel:read:hype_train'] }],
  }),
  validator('query', toStandardSchemaV1(Type.Object({ broadcaster_id: Type.String() }))),
  (c) => { throw new Error('Not implemented') },
)
