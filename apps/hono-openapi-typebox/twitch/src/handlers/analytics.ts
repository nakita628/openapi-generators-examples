import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { GetExtensionAnalyticsResponseSchema, GetGameAnalyticsResponseSchema } from '../components'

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

export const analyticsHandler = new Hono()
  .get(
    '/analytics/extensions',
    describeRoute({
      summary: 'Gets an analytics report for one or more extensions.',
      description:
        'Gets an analytics report for one or more extensions. The response contains the URLs used to download the reports (CSV files). [Learn More](https://dev.twitch.tv/docs/insights)\n\n__Authorization:__\n\nRequires a [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens) that includes the **analytics:read:extensions** scope.',
      tags: ['Analytics'],
      externalDocs: {
        description: 'Get Extension Analytics',
        url: 'https://dev.twitch.tv/docs/api/reference#get-extension-analytics',
      },
      operationId: 'get-extension-analytics',
      responses: {
        '200': {
          description: "Successfully retrieved the broadcaster's analytics reports.",
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GetExtensionAnalyticsResponseSchema)),
              examples: {
                Example: {
                  description:
                    "_Request:_\n\nGets the URLs for all reports for all extensions of the authenticated client. The request was issued on June 1, 2018.\n\n```bash\ncurl -X GET 'https://api.twitch.tv/helix/analytics/extensions' \\\n-H 'Authorization: Bearer cfabdegwdoklmawdzdo98xt2fo512y' \\\n-H 'Client-Id: uo6dggojyb8d6soh92zknwmi5ej1q2'\n```",
                  value: {
                    data: [
                      {
                        extension_id: 'efgh',
                        URL: 'https://twitch-piper-reports.s3-us-west-2.amazonaws.com/dynamic/LoL%20ADC...',
                        type: 'overview_v2',
                        date_range: {
                          started_at: '2018-03-01T00:00:00Z',
                          ended_at: '2018-06-01T00:00:00Z',
                        },
                      },
                    ],
                    pagination: { cursor: 'eyJiIjpudWxsLCJhIjp7Ik9mZnNldCI6NX19' },
                  },
                },
              },
            },
          },
        },
        '400': {
          description:
            '* The start and end dates are optional but if you specify one, you must specify the other.\n* The end date must be equal to or later than the start date.\n* The cursor specified in the _after_ query parameter is not valid.\n* The resource supports only forward pagination (use the _after_ query parameter).\n* The _first_ query parameter is outside the allowed range of values.',
        },
        '401': {
          description:
            '* The Authorization header is required and must contain a user access token.\n* The user access token must include the **analytics:read:extensions** scope.\n* The OAuth token is not valid.\n* The Client-Id header is required.\n* The client ID specified in the Client-Id header does not match the client ID specified in the OAuth token.',
        },
        '404': {
          description:
            '* The extension specified in the _extension\\_id_ query parameter was not found.',
        },
      },
      security: [{ twitch_auth: ['analytics:read:extensions'] }],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          extension_id: Type.Optional(Type.String()),
          type: Type.Optional(Type.Literal('overview_v2')),
          started_at: Type.Optional(Type.String({ format: 'date-time' })),
          ended_at: Type.Optional(Type.String({ format: 'date-time' })),
          first: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          after: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/analytics/games',
    describeRoute({
      summary: 'Gets an analytics report for one or more games.',
      description:
        'Gets an analytics report for one or more games. The response contains the URLs used to download the reports (CSV files). [Learn more](https://dev.twitch.tv/docs/insights)\n\n__Authorization:__\n\nRequires a [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens) that includes the **analytics:read:games** scope.',
      tags: ['Analytics'],
      externalDocs: {
        description: 'Get Game Analytics',
        url: 'https://dev.twitch.tv/docs/api/reference#get-game-analytics',
      },
      operationId: 'get-game-analytics',
      responses: {
        '200': {
          description: 'Successfully retrieved the broadcaster’s analytics reports.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GetGameAnalyticsResponseSchema)),
              examples: {
                'Example 1': {
                  description:
                    "_Request:_\n\nGets the URL for a downloadable CSV report for game ID 493057, covering the period January 1, 2018 through March 1, 2018.\n\n```bash\ncurl -X GET 'https://api.twitch.tv/helix/analytics/games?game_id=493057&started_at=2018-01-01T00:00:00Z&ended_at=2018-03-01T00:00:00Z' \\\n-H 'Authorization: Bearer cfabdegwdoklmawdzdo98xt2fo512y' \\\n-H 'Client-Id: uo6dggojyb8d6soh92zknwmi5ej1q2'\n```",
                  value: {
                    data: [
                      {
                        game_id: '493057',
                        URL: 'https://twitch-piper-reports.s3-us-west-2.amazonaws.com/games/66170/overview/15183...',
                        type: 'overview_v2',
                        date_range: {
                          started_at: '2018-01-01T00:00:00Z',
                          ended_at: '2018-03-01T00:00:00Z',
                        },
                      },
                    ],
                  },
                },
                'Example 2': {
                  description:
                    "_Request:_\n\nGets the first 5 URLs for all reports for all games of the authenticated client. The request was issued on June 14, 2018.\n\n```bash\ncurl -X GET 'https://api.twitch.tv/helix/analytics/games?first=5' \\\n-H 'Authorization: Bearer cfabdegwdoklmawdzdo98xt2fo512y' \\\n-H 'Client-Id: uo6dggojyb8d6soh92zknwmi5ej1q2'\n```",
                  value: {
                    data: [
                      {
                        game_id: '9821',
                        URL: 'https://twitch-piper-reports.s3-us-west-2.amazonaws.com/games/9821/overview/152642...',
                        type: 'overview_v2',
                        date_range: {
                          started_at: '2018-03-13T00:00:00Z',
                          ended_at: '2018-06-13T00:00:00Z',
                        },
                      },
                    ],
                    pagination: { cursor: 'eyJiIjpudWxsLJxhIjoiIn0gf5' },
                  },
                },
              },
            },
          },
        },
        '400': {
          description:
            '* The start and end dates are optional but if you specify one, you must specify the other.\n* The end date must be equal to or later than the start date.\n* The cursor specified in the _after_ query parameter is not valid.\n* The resource supports only forward pagination (use the _after_ query parameter).\n* The _first_ query parameter is outside the allowed range of values.',
        },
        '401': {
          description:
            '* The Authorization header is required and must contain a user access token.\n* The user access token must include the **analytics:read:games** scope.\n* The OAuth token is not valid.\n* The Client-Id header is required.\n* The client ID specified in the Client-Id header does not match the client ID specified in the OAuth token.',
        },
        '404': {
          description: '* The game specified in the _game\\_id_ query parameter was not found.',
        },
      },
      security: [{ twitch_auth: ['analytics:read:games'] }],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          game_id: Type.Optional(Type.String()),
          type: Type.Optional(Type.Literal('overview_v2')),
          started_at: Type.Optional(Type.String({ format: 'date-time' })),
          ended_at: Type.Optional(Type.String({ format: 'date-time' })),
          first: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          after: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
