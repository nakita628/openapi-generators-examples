import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  GetPredictionsResponseSchema,
  CreatePredictionBodySchema,
  CreatePredictionResponseSchema,
  EndPredictionBodySchema,
  EndPredictionResponseSchema,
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

export const predictionsHandler = new Hono()
  .get(
    '/predictions',
    describeRoute({
      summary: 'Gets a list of Channel Points Predictions that the broadcaster created.',
      description:
        'Gets a list of Channel Points Predictions that the broadcaster created.\n\n__Authorization:__\n\nRequires a [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens) that includes the **channel:read:predictions** or **channel:manage:predictions** scope.',
      tags: ['Predictions'],
      externalDocs: {
        description: 'Get Predictions',
        url: 'https://dev.twitch.tv/docs/api/reference#get-predictions',
      },
      operationId: 'get-predictions',
      responses: {
        '200': {
          description: 'Successfully retrieved the list of predictions.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GetPredictionsResponseSchema)),
              examples: {
                Example: {
                  description:
                    "_Request:_\n\nGets the specified broadcaster’s list of predictions.\n\n```bash\ncurl -X GET 'https://api.twitch.tv/helix/predictions?broadcaster_id=55696719&id=d6676d5c-c86e-44d2-bfc4-100fb48f0656' \\\n-H 'Authorization: Bearer cfabdegwdoklmawdzdo98xt2fo512y' \\\n-H 'Client-Id: uo6dggojyb8d6soh92zknwmi5ej1q2'\n```",
                  value: {
                    data: [
                      {
                        id: 'd6676d5c-c86e-44d2-bfc4-100fb48f0656',
                        broadcaster_id: '55696719',
                        broadcaster_name: 'TwitchDev',
                        broadcaster_login: 'twitchdev',
                        title: 'Will there be any leaks today?',
                        winning_outcome_id: null,
                        outcomes: [
                          {
                            id: '021e9234-5893-49b4-982e-cfe9a0aaddd9',
                            title: 'Yes',
                            users: 0,
                            channel_points: 0,
                            top_predictors: null,
                            color: 'BLUE',
                          },
                          {
                            id: 'ded84c26-13cb-4b48-8cb5-5bae3ec3a66e',
                            title: 'No',
                            users: 0,
                            channel_points: 0,
                            top_predictors: null,
                            color: 'PINK',
                          },
                        ],
                        prediction_window: 600,
                        status: 'ACTIVE',
                        created_at: '2021-04-28T16:03:06.320848689Z',
                        ended_at: null,
                        locked_at: null,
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
            '* The ID in _broadcaster\\_id_ must match the user ID in the access token.\n* The Authorization header is required and must contain a user access token.\n* The user access token must include the **channel:read:predictions** scope.\n* The access token is not valid.\n* The client ID specified in the Client-Id header does not match the client ID specified in the access token.',
        },
      },
      security: [{ twitch_auth: ['channel:read:predictions', 'channel:manage:predictions'] }],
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
    '/predictions',
    describeRoute({
      summary: 'Create a Channel Points Prediction.',
      description:
        'Creates a Channel Points Prediction.\n\nWith a Channel Points Prediction, the broadcaster poses a question and viewers try to predict the outcome. The prediction runs as soon as it’s created. The broadcaster may run only one prediction at a time.\n\n__Authorization:__\n\nRequires a [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens) that includes the **channel:manage:predictions** scope.',
      tags: ['Predictions'],
      externalDocs: {
        description: 'Create Prediction',
        url: 'https://dev.twitch.tv/docs/api/reference#create-prediction',
      },
      operationId: 'create-prediction',
      responses: {
        '200': {
          description: 'Successfully created the Channel Points Prediction.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(CreatePredictionResponseSchema)),
              examples: {
                Example: {
                  description:
                    '_Request:_\n\nCreates a Channel Points Prediction for the specified broadcaster.\n\n```bash\ncurl -X POST \'https://api.twitch.tv/helix/predictions\' \\\n-H \'Authorization: Bearer cfabdegwdoklmawdzdo98xt2fo512y\' \\\n-H \'Client-Id: uo6dggojyb8d6soh92zknwmi5ej1q2\' \\\n-H \'Content-Type: application/json\' \\\n-d \'{\n  "broadcaster_id": "141981764",\n  "title": "Any leeks in the stream?",\n  "outcomes": [\n    {\n      "title": "Yes, give it time."\n    },\n    {\n      "title": "Definitely not."\n    }\n  ],\n  "prediction_window": 120\n}\'\n```',
                  value: {
                    data: [
                      {
                        id: 'bc637af0-7766-4525-9308-4112f4cbf178',
                        broadcaster_id: '141981764',
                        broadcaster_name: 'TwitchDev',
                        broadcaster_login: 'twitchdev',
                        title: 'Any leeks in the stream?',
                        winning_outcome_id: null,
                        outcomes: [
                          {
                            id: '73085848-a94d-4040-9d21-2cb7a89374b7',
                            title: 'Yes, give it time.',
                            users: 0,
                            channel_points: 0,
                            top_predictors: null,
                            color: 'BLUE',
                          },
                          {
                            id: '906b70ba-1f12-47ea-9e95-e5f93d20e9cc',
                            title: 'Definitely not.',
                            users: 0,
                            channel_points: 0,
                            top_predictors: null,
                            color: 'PINK',
                          },
                        ],
                        prediction_window: 120,
                        status: 'ACTIVE',
                        created_at: '2021-04-28T17:11:22.595914172Z',
                        ended_at: null,
                        locked_at: null,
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
            "* The `broadcaster_id` field is required.\n* The `title` field is required.\n* The `outcomes` field is required.\n* The `prediction_window` field is required.\n* The value in `prediction_window` is outside the allowed range of values.\n* The prediction's `title` is too long.\n* The outcome's `title` is too long.\n* The outcome's `title` failed AutoMod checks.\n* There must be 2 outcomes in the prediction.\n* The broadcaster already has a prediction that's running; you may not create another prediction until the current prediction is resolved or canceled.",
        },
        '401': {
          description:
            '* The ID in `broadcaster_id` must match the user ID in the access token.\n* The Authorization header is required and must contain a user access token.\n* The user access token must include the **channel:manage:predictions** scope.\n* The access token is not valid.\n* The client ID specified in the Client-Id header does not match the client ID specified in the access token.',
        },
        '429': { description: '' },
      },
      security: [{ twitch_auth: ['channel:manage:predictions'] }],
    }),
    validator('json', toStandardSchemaV1(CreatePredictionBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/predictions',
    describeRoute({
      summary: 'Locks, resolves, or cancels a Channel Points Prediction.',
      description:
        'Locks, resolves, or cancels a Channel Points Prediction.\n\n__Authorization:__\n\nRequires a [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens) that includes the **channel:manage:predictions** scope.',
      tags: ['Predictions'],
      externalDocs: {
        description: 'End Prediction',
        url: 'https://dev.twitch.tv/docs/api/reference#end-prediction',
      },
      operationId: 'end-prediction',
      responses: {
        '200': {
          description: 'Successfully ended the prediction.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(EndPredictionResponseSchema)),
              examples: {
                Example: {
                  description:
                    '_Request:_\n\nResolves the specified Channel Points Prediction.\n\n```bash\ncurl -X PATCH \'https://api.twitch.tv/helix/predictions\' \\\n-H \'Authorization: Bearer cfabdegwdoklmawdzdo98xt2fo512y\' \\\n-H \'Client-Id: uo6dggojyb8d6soh92zknwmi5ej1q2\' \\\n-H \'Content-Type: application/json\' \\\n-d  \'{\n  "broadcaster_id": "141981764",\n  "id": "bc637af0-7766-4525-9308-4112f4cbf178",\n  "status": "RESOLVED",\n  "winning_outcome_id": "73085848-a94d-4040-9d21-2cb7a89374b7"\n}\'\n```',
                  value: {
                    data: [
                      {
                        id: 'bc637af0-7766-4525-9308-4112f4cbf178',
                        broadcaster_id: '141981764',
                        broadcaster_name: 'TwitchDev',
                        broadcaster_login: 'twitchdev',
                        title: 'Will we win all the games?',
                        winning_outcome_id: '73085848-a94d-4040-9d21-2cb7a89374b7',
                        outcomes: [
                          {
                            id: '73085848-a94d-4040-9d21-2cb7a89374b7',
                            title: 'yes',
                            users: 0,
                            channel_points: 0,
                            top_predictors: null,
                            color: 'BLUE',
                          },
                          {
                            id: '86010b2e-9764-4136-9359-fd1c9c5a8033',
                            title: 'no',
                            users: 0,
                            channel_points: 0,
                            top_predictors: null,
                            color: 'PINK',
                          },
                        ],
                        prediction_window: 120,
                        status: 'RESOLVED',
                        created_at: '2021-04-28T21:48:19.480371331Z',
                        ended_at: '2021-04-28T21:54:24.026833954Z',
                        locked_at: '2021-04-28T21:48:34.636685705Z',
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
            "* The `broadcaster_id` field is required.\n* The `id` field is required.\n* The `status` field is required.\n* The `winning_outcome_id` field is required if `status` is RESOLVED.\n* The value in the `status` field is not valid.\n* To update the prediction's status to RESOLVED or CANCELED, its current status must be ACTIVE or LOCKED.\n* To update the prediction's status to LOCKED, its current status must be ACTIVE.",
        },
        '401': {
          description:
            '* The ID in `broadcaster_id` must match the user ID in the OAuth token.\n* The Authorization header is required and must contain a user access token.\n* The user access token must include the **channel:manage:predictions** scope.\n* The access token is not valid.\n* The client ID specified in the Client-Id header does not match the client ID specified in the access token.',
        },
        '404': {
          description:
            '* The prediction in the `id` field was not found.\n* The outcome in the `winning_outcome_id` field was not found.',
        },
      },
      security: [{ twitch_auth: ['channel:manage:predictions'] }],
    }),
    validator('json', toStandardSchemaV1(EndPredictionBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
