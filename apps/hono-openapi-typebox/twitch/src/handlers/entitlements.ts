import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  GetDropsEntitlementsResponseSchema,
  UpdateDropsEntitlementsBodySchema,
  UpdateDropsEntitlementsResponseSchema,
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

export const entitlementsHandler = new Hono()
  .get(
    '/entitlements/drops',
    describeRoute({
      summary:
        'Gets an organization’s list of entitlements that have been granted to a game, a user, or both.',
      description:
        'Gets an organization’s list of entitlements that have been granted to a game, a user, or both.\n\n**NOTE:** Entitlements returned in the response body data are not guaranteed to be sorted by any field returned by the API. To retrieve **CLAIMED** or **FULFILLED** entitlements, use the `fulfillment_status` query parameter to filter results. To retrieve entitlements for a specific game, use the `game_id` query parameter to filter results.\n\nThe following table identifies the request parameters that you may specify based on the type of access token used.\n\n| Access token type | Parameter | Description |\n| - | - | - |\n| App | None | If you don’t specify request parameters, the request returns all entitlements that your organization owns. |\n| App | user_id | The request returns all entitlements for any game that the organization granted to the specified user. |\n| App | user_id, game_id | The request returns all entitlements that the specified game granted to the specified user. |\n| App | game_id | The request returns all entitlements that the specified game granted to all entitled users. |\n| User | None | If you don’t specify request parameters, the request returns all entitlements for any game that the organization granted to the user identified in the access token. |\n| User | user_id | Invalid. |\n| User | user_id, game_id | Invalid. |\n| User | game_id | The request returns all entitlements that the specified game granted to the user identified in the access token. |\n\n\n__Authorization:__\n\nRequires an [app access token](https://dev.twitch.tv/docs/authentication#app-access-tokens) or [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens). The Client ID associated with the access token must be owned by a user who is a member of the [organization](https://dev.twitch.tv/docs/docs/companies/) that holds ownership of the game.',
      tags: ['Entitlements'],
      externalDocs: {
        description: 'Get Drops Entitlements',
        url: 'https://dev.twitch.tv/docs/api/reference#get-drops-entitlements',
      },
      operationId: 'get-drops-entitlements',
      responses: {
        '200': {
          description: 'Successfully retrieved the entitlements.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GetDropsEntitlementsResponseSchema)),
              examples: {
                Example: {
                  description:
                    "_Request:_\n\n```bash\ncurl -X GET 'https://api.twitch.tv/helix/entitlements/drops?user_id=25009227&game_id=33214' \\\n-H 'Authorization: Bearer cfabdegwdoklmawdzdo98xt2fo512y' \\\n-H 'Client-Id: uo6dggojyb8d6soh92zknwmi5ej1q2'\n```",
                  value: {
                    data: [
                      {
                        id: 'fb78259e-fb81-4d1b-8333-34a06ffc24c0',
                        benefit_id: '74c52265-e214-48a6-91b9-23b6014e8041',
                        timestamp: '2019-01-28T04:17:53.325Z',
                        user_id: '25009227',
                        game_id: '33214',
                        fulfillment_status: 'CLAIMED',
                        last_updated: '2019-01-28T04:17:53.325Z',
                      },
                      {
                        id: '862750a5-265e-4ab6-9f0a-c64df3d54dd0',
                        benefit_id: '74c52265-e214-48a6-91b9-23b6014e8041',
                        timestamp: '2019-01-28T04:16:53.325Z',
                        user_id: '25009227',
                        game_id: '33214',
                        fulfillment_status: 'CLAIMED',
                        last_updated: '2021-06-15T04:16:53.325Z',
                      },
                      {
                        id: 'd8879baa-3966-4d10-8856-15fdd62cce02',
                        benefit_id: 'cdfdc5c3-65a2-43bc-8767-fde06eb4ab2c',
                        timestamp: '2019-01-28T04:15:53.325Z',
                        user_id: '25009227',
                        game_id: '33214',
                        fulfillment_status: 'FULFILLED',
                        last_updated: '2019-01-28T04:17:53.325Z',
                      },
                    ],
                    pagination: { cursor: 'eyJiIjpudW...' },
                  },
                },
              },
            },
          },
        },
        '400': {
          description:
            '* The value in the _fulfillment\\_status_ query parameter is not valid.\n* The ID in the _user\\_id_ query parameter must match the user ID in the user access token.\n* The client in the access token is not associated with a known organization.\n* The owner of the client in the access token is not a member of the organization.',
        },
        '401': {
          description:
            '* The ID in the Client-Id header must match the Client ID in the access token.\n* The Authorization header is required and must specify an app access token or user access token.\n* The access token is not valid.',
        },
        '403': {
          description:
            '* The organization associated with the client in the access token must own the game specified in the _game\\_id_ query parameter.\n* The organization associated with the client in the access token must own the entitlements specified in the _id_ query parameter.',
        },
        '500': {
          description:
            'An internal server error occurred. Please report this issue on [our issue tracker](https://github.com/twitchdev/issues/).',
        },
      },
      security: [{ twitch_auth: [] }],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          id: Type.Optional(Type.Array(Type.String())),
          user_id: Type.Optional(Type.String()),
          game_id: Type.Optional(Type.String()),
          fulfillment_status: Type.Optional(
            Type.Union([Type.Literal('CLAIMED'), Type.Literal('FULFILLED')]),
          ),
          after: Type.Optional(Type.String()),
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/entitlements/drops',
    describeRoute({
      summary: 'Updates the Drop entitlement’s fulfillment status.',
      description:
        'Updates the Drop entitlement’s fulfillment status.\n\nThe following table identifies which entitlements are updated based on the type of access token used.\n\n| Access token type | Data that’s updated |\n| - | - |\n| App | Updates all entitlements with benefits owned by the organization in the access token. |\n| User | Updates all entitlements owned by the user in the access token and where the benefits are owned by the organization in the access token. |\n\n\n__Authorization:__\n\nRequires an [app access token](https://dev.twitch.tv/docs/authentication#app-access-tokens) or [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens). The Client ID associated with the access token must be owned by a user who is a member of the [organization](https://dev.twitch.tv/docs/docs/companies/) that holds ownership of the game.',
      tags: ['Entitlements'],
      externalDocs: {
        description: 'Update Drops Entitlements',
        url: 'https://dev.twitch.tv/docs/api/reference#update-drops-entitlements',
      },
      operationId: 'update-drops-entitlements',
      responses: {
        '200': {
          description:
            'Successfully requested the updates. Check the response to determine which updates succeeded.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UpdateDropsEntitlementsResponseSchema)),
              examples: {
                Example: {
                  description:
                    '_Request:_\n\n```bash\ncurl -X PATCH \'https://api.twitch.tv/helix/entitlements/drops\' \\\n-H \'Authorization: Bearer cfabdegwdoklmawdzdo98xt2fo512y\' \\\n-H \'Client-Id: uo6dggojyb8d6soh92zknwmi5ej1q2\' \\\n-H \'Content-Type: application/json\' \\\n-d \'{\n  "fulfillment_status": "FULFILLED",\n  "entitlement_ids": [\n    "fb78259e-fb81-4d1b-8333-34a06ffc24c0",\n    "862750a5-265e-4ab6-9f0a-c64df3d54dd0",\n    "d8879baa-3966-4d10-8856-15fdd62cce02",\n    "9a290126-7e3b-4f66-a9ae-551537893b65"\n  ]\n}\'\n```',
                  value: {
                    data: [
                      {
                        status: 'SUCCESS',
                        ids: [
                          'fb78259e-fb81-4d1b-8333-34a06ffc24c0',
                          '862750a5-265e-4ab6-9f0a-c64df3d54dd0',
                        ],
                      },
                      { status: 'UNAUTHORIZED', ids: ['d8879baa-3966-4d10-8856-15fdd62cce02'] },
                      { status: 'UPDATE_FAILED', ids: ['9a290126-7e3b-4f66-a9ae-551537893b65'] },
                    ],
                  },
                },
              },
            },
          },
        },
        '400': {
          description:
            '* The value in the `fulfillment_status` field is not valid.\n* The client in the access token is not associated with a known organization.\n* The owner of the client in the access token is not a member of the organization.',
        },
        '401': {
          description:
            '* The Authorization header is required and must specify an app access token or user access token.\n* The access token is not valid.\n* The ID in the Client-Id header must match the Client ID in the access token.',
        },
        '500': {
          description:
            'An internal server error occurred. Please report this issue on [our issue tracker](https://github.com/twitchdev/issues/).',
        },
      },
      security: [{ twitch_auth: [] }],
    }),
    validator('json', toStandardSchemaV1(UpdateDropsEntitlementsBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
