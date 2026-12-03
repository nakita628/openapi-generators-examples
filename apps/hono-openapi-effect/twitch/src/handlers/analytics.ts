import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import { GetExtensionAnalyticsResponseSchema, GetGameAnalyticsResponseSchema } from '../components'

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
              schema: resolver(Schema.toStandardSchemaV1(GetExtensionAnalyticsResponseSchema)),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          extension_id: Schema.optionalKey(Schema.String),
          type: Schema.optionalKey(Schema.Literal('overview_v2')),
          started_at: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          ended_at: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          first: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
          after: Schema.optionalKey(Schema.String),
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
              schema: resolver(Schema.toStandardSchemaV1(GetGameAnalyticsResponseSchema)),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          game_id: Schema.optionalKey(Schema.String),
          type: Schema.optionalKey(Schema.Literal('overview_v2')),
          started_at: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          ended_at: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          first: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
          after: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
