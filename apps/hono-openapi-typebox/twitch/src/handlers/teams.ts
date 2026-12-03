import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { GetChannelTeamsResponseSchema, GetTeamsResponseSchema } from '../components'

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

export const teamsHandler = new Hono()
  .get(
    '/teams/channel',
    describeRoute({
      summary: 'Gets the list of Twitch teams that the broadcaster is a member of.',
      description:
        'Gets the list of Twitch teams that the broadcaster is a member of.\n\n__Authorization:__\n\nRequires an [app access token](https://dev.twitch.tv/docs/authentication#app-access-tokens) or [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens).',
      tags: ['Teams'],
      externalDocs: {
        description: 'Get Channel Teams',
        url: 'https://dev.twitch.tv/docs/api/reference#get-channel-teams',
      },
      operationId: 'get-channel-teams',
      responses: {
        '200': {
          description: 'Successfully retrieved the list of teams.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GetChannelTeamsResponseSchema)),
              examples: {
                Example: {
                  description:
                    "_Request:_\n\nGets a list of Twitch Teams that the specified broadcaster is a member of.\n\n```bash\ncurl -X GET 'https://api.twitch.tv/helix/teams/channel?broadcaster_id=96909659' \\\n-H 'Authorization: Bearer 2gbdx6oar67tqtcmt49t3wpcgycthx' \\\n-H 'Client-Id: wbmytr93xzw8zbg0p1izqyzzc5mbiz'\n```",
                  value: {
                    data: [
                      {
                        broadcaster_id: '96909659',
                        broadcaster_name: 'CSharpFritz',
                        broadcaster_login: 'csharpfritz',
                        background_image_url: null,
                        banner: null,
                        created_at: '2019-02-11T12:09:22Z',
                        updated_at: '2020-11-18T15:56:41Z',
                        info: '<p>An outgoing and enthusiastic group of friendly channels that write code, teach about technology, and promote the technical community.</p>',
                        thumbnail_url:
                          'https://static-cdn.jtvnw.net/jtv_user_pictures/team-livecoders-team_logo_image-bf1d9a87ca81432687de60e24ad9593d-600x600.png',
                        team_name: 'livecoders',
                        team_display_name: 'Live Coders',
                        id: '6358',
                      },
                    ],
                  },
                },
              },
            },
          },
        },
        '400': { description: '* The _broadcaster\\_id_ query parameter is missing or invalid.' },
        '401': {
          description:
            '* The Authorization header must contain an app access token or user access token.\n* The access token is not valid.\n* The ID specified in the Client-Id header does not match the client ID specified in the access token.',
        },
        '404': { description: '* The broadcaster was not found.' },
      },
      security: [{ twitch_auth: [] }],
    }),
    validator('query', toStandardSchemaV1(Type.Object({ broadcaster_id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/teams',
    describeRoute({
      summary: 'Gets information about the specified Twitch team.',
      description:
        'Gets information about the specified Twitch team. [Read More](https://help.twitch.tv/s/article/twitch-teams)\n\n__Authorization:__\n\nRequires an [app access token](https://dev.twitch.tv/docs/authentication#app-access-tokens) or [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens).',
      tags: ['Teams'],
      externalDocs: {
        description: 'Get Teams',
        url: 'https://dev.twitch.tv/docs/api/reference#get-teams',
      },
      operationId: 'get-teams',
      responses: {
        '200': {
          description: "Successfully retrieved the team's information.",
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GetTeamsResponseSchema)),
              examples: {
                Example: {
                  description:
                    "_Request:_\n\nGets information about the specified team.\n\n```bash\ncurl -X GET 'https://api.twitch.tv/helix/teams?id=6358' \\\n-H 'Authorization: Bearer 2gbdx6oar67tqtcmt49t3wpcgycthx' \\\n-H 'Client-Id: wbmytr93xzw8zbg0p1izqyzzc5mbiz'\n```",
                  value: {
                    data: [
                      {
                        users: [
                          {
                            user_id: '278217731',
                            user_name: 'mastermndio',
                            user_login: 'mastermndio',
                          },
                          {
                            user_id: '41284990',
                            user_name: 'jenninexus',
                            user_login: 'jenninexus',
                          },
                        ],
                        background_image_url: null,
                        banner: null,
                        created_at: '2019-02-11T12:09:22Z',
                        updated_at: '2020-11-18T15:56:41Z',
                        info: '<p>An outgoing and enthusiastic group of friendly channels that write code, teach about technology, and promote the technical community.</p>',
                        thumbnail_url:
                          'https://static-cdn.jtvnw.net/jtv_user_pictures/team-livecoders-team_logo_image-bf1d9a87ca81432687de60e24ad9593d-600x600.png',
                        team_name: 'livecoders',
                        team_display_name: 'Live Coders',
                        id: '6358',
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
            '* The _name_ or _id_ query parameter is required.\n* Specify either the _name_ or _id_ query parameter but not both.\n* The ID in the _id_ query parameter is not valid.',
        },
        '401': {
          description:
            '* The Authorization header must contain an app access token or user access token.\n* The access token is not valid.\n* The ID specified in the Client-Id header does not match the client ID specified in the access token.',
        },
        '404': { description: '* The specified team was not found.' },
      },
      security: [{ twitch_auth: [] }],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({ name: Type.Optional(Type.String()), id: Type.Optional(Type.String()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
