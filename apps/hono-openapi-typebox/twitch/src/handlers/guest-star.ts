import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  GetChannelGuestStarSettingsResponseSchema,
  UpdateChannelGuestStarSettingsBodySchema,
  GetGuestStarSessionResponseSchema,
  CreateGuestStarSessionResponseSchema,
  EndGuestStarSessionResponseSchema,
  GetGuestStarInvitesResponseSchema,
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

export const guestStarHandler = new Hono()
  .get(
    '/guest_star/channel_settings',
    describeRoute({
      summary:
        'BETA Gets the channel settings for configuration of the Guest Star feature for a particular host.',
      description:
        'BETA Gets the channel settings for configuration of the Guest Star feature for a particular host.\n\n__Authorization:__\n\n* Query parameter `moderator_id` must match the `user_id` in the [User-Access token](https://dev.twitch.tv/docs/authentication#user-access-tokens)\n* Requires OAuth Scope: `channel:read:guest_star`, `channel:manage:guest_star`, `moderator:read:guest_star` or `moderator:manage:guest_star`',
      tags: ['Guest Star'],
      externalDocs: {
        description: 'Get Channel Guest Star Settings',
        url: 'https://dev.twitch.tv/docs/api/reference#get-channel-guest-star-settings',
      },
      operationId: 'get-channel-guest-star-settings',
      responses: {
        '200': {
          description: 'Successfully retrieved the Guest Star settings.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GetChannelGuestStarSettingsResponseSchema)),
              examples: {
                Example: {
                  description:
                    "_Request:_\n\n```bash\ncurl -X GET `https://api.twitch.tv/helix/guest_star/channel_settings?broadcaster_id=9321049&moderator_id=9321049` \\\n\n-H 'Authorization: Bearer cfabdegwdoklmawdzdo98xt2fo512y' \\\n\n-H 'Client-Id: uo6dggojyb8d6soh92zknwmi5ej1q2'\n```",
                  value: {
                    data: [
                      {
                        is_moderator_send_live_enabled: true,
                        slot_count: 4,
                        is_browser_source_audio_enabled: true,
                        layout: 'TILED_LAYOUT',
                        browser_source_token: 'eihq8rew7q3hgierufhi3q',
                      },
                    ],
                  },
                },
              },
            },
          },
        },
        '400': { description: '* Missing _broadcaster\\_id_\n* Missing _moderator\\_id_' },
        '403': {
          description: 'Insufficient authorization for viewing channel’s Guest Star settings',
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({ broadcaster_id: Type.String(), moderator_id: Type.String() }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/guest_star/channel_settings',
    describeRoute({
      summary:
        'BETA Mutates the channel settings for configuration of the Guest Star feature for a particular host.',
      description:
        'BETA Mutates the channel settings for configuration of the Guest Star feature for a particular host.\n\n__Authorization:__\n\n* Query parameter `broadcaster_id` must match the `user_id` in the [User-Access token](https://dev.twitch.tv/docs/authentication#user-access-tokens)\n* Requires OAuth Scope: `channel:manage:guest_star`',
      tags: ['Guest Star'],
      externalDocs: {
        description: 'Update Channel Guest Star Settings',
        url: 'https://dev.twitch.tv/docs/api/reference#update-channel-guest-star-settings',
      },
      operationId: 'update-channel-guest-star-settings',
      responses: {
        '204': {
          description:
            "Successfully updated channel settings\n\n__Examples__\n\n_Request:_\n\nUpdate browser source layout settings\n\n```bash\ncurl -X PUT `https://api.twitch.tv/helix/guest_star/channel_settings?broadcaster_id=9321049&group_layout=TILED_LAYOUT` \\\n-H 'Authorization: Bearer cfabdegwdoklmawdzdo98xt2fo512y' \\\n-H 'Client-Id: uo6dggojyb8d6soh92zknwmi5ej1q2'\n```\n\n_Request:_\n\nDisable moderator control of slot live setting\n\n```bash\ncurl -X PUT `https://api.twitch.tv/helix/guest_star/channel_settings?broadcaster_id=9321049&is_moderator_send_live_enabled=false` \\\n-H 'Authorization: Bearer cfabdegwdoklmawdzdo98xt2fo512y' \\\n-H 'Client-Id: uo6dggojyb8d6soh92zknwmi5ej1q2'\n```\n\n_Request:_\n\nUpdate max slot count\n\n```bash\ncurl -X PUT `https://api.twitch.tv/helix/guest_star/channel_settings?broadcaster_id=9321049&slot_count=6` \\\n-H 'Authorization: Bearer cfabdegwdoklmawdzdo98xt2fo512y' \\\n-H 'Client-Id: uo6dggojyb8d6soh92zknwmi5ej1q2'\n```\n\n_Request:_\n\nRegenerate browser sources\n\n```bash\ncurl -X PUT `https://api.twitch.tv/helix/guest_star/channel_settings?broadcaster_id=9321049&regenerate_browser_sources=true` \\\n-H 'Authorization: Bearer cfabdegwdoklmawdzdo98xt2fo512y' \\\n-H 'Client-Id: uo6dggojyb8d6soh92zknwmi5ej1q2'\n```",
        },
        '400': {
          description:
            '* Missing _broadcaster\\_id_\n* Invalid _slot\\_count_\n* Invalid _group\\_layout_',
        },
      },
    }),
    validator('query', toStandardSchemaV1(Type.Object({ broadcaster_id: Type.String() }))),
    validator('json', toStandardSchemaV1(UpdateChannelGuestStarSettingsBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/guest_star/session',
    describeRoute({
      summary:
        'BETA Gets information about an ongoing Guest Star session for a particular channel.',
      description:
        'BETA Gets information about an ongoing Guest Star session for a particular channel.\n\n__Authorization:__\n\n* Requires OAuth Scope: `channel:read:guest_star`, `channel:manage:guest_star`, `moderator:read:guest_star` or `moderator:manage:guest_star`\n* Guests must be either invited or assigned a slot within the session',
      tags: ['Guest Star'],
      externalDocs: {
        description: 'Get Guest Star Session',
        url: 'https://dev.twitch.tv/docs/api/reference#get-guest-star-session',
      },
      operationId: 'get-guest-star-session',
      responses: {
        '200': {
          description: 'Successfully retrieved the Guest Star session.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GetGuestStarSessionResponseSchema)),
              examples: {
                Example: {
                  description:
                    "_Request:_\n\nGet session for host channel\n\n```bash\ncurl -X GET `https://api.twitch.tv/helix/guest_star/session?broadcaster_id=9321049&moderator_id=9321049` \\\n-H 'Authorization: Bearer cfabdegwdoklmawdzdo98xt2fo512y' \\\n-H 'Client-Id: uo6dggojyb8d6soh92zknwmi5ej1q2'\n```",
                  value: {
                    data: [
                      {
                        id: '2KFRQbFtpmfyD3IevNRnCzOPRJI',
                        guests: [
                          {
                            slot_id: '0',
                            user_id: '9321049',
                            user_display_name: 'Cool_User',
                            user_login: 'cool_user',
                            is_live: true,
                            volume: 100,
                            assigned_at: '2023-01-02T04:16:53.325Z',
                            audio_settings: {
                              is_available: true,
                              is_host_enabled: true,
                              is_guest_enabled: true,
                            },
                            video_settings: {
                              is_available: true,
                              is_host_enabled: true,
                              is_guest_enabled: true,
                            },
                          },
                          {
                            slot_id: '1',
                            user_id: '144601104',
                            user_display_name: 'Cool_Guest',
                            user_login: 'cool_guest',
                            is_live: true,
                            volume: 100,
                            assigned_at: '2023-01-02T04:20:59.325Z',
                            audio_settings: {
                              is_available: true,
                              is_host_enabled: true,
                              is_guest_enabled: true,
                            },
                            video_settings: {
                              is_available: true,
                              is_host_enabled: true,
                              is_guest_enabled: true,
                            },
                          },
                        ],
                      },
                    ],
                  },
                },
              },
            },
          },
        },
        '400': { description: '* Missing _broadcaster\\_id_\n* Missing _moderator\\_id_' },
        '401': { description: '_moderator\\_id_ and user token do not match' },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({ broadcaster_id: Type.String(), moderator_id: Type.String() }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/guest_star/session',
    describeRoute({
      summary: 'BETA Programmatically creates a Guest Star session on behalf of the broadcaster.',
      description:
        'BETA Programmatically creates a Guest Star session on behalf of the broadcaster. Requires the broadcaster to be present in the call interface, or the call will be ended automatically.\n\n__Authorization:__\n\n* Query parameter `broadcaster_id` must match the `user_id` in the [User-Access token](https://dev.twitch.tv/docs/authentication#user-access-tokens)\n* Requires OAuth Scope: `channel:manage:guest_star`',
      tags: ['Guest Star'],
      externalDocs: {
        description: 'Create Guest Star Session',
        url: 'https://dev.twitch.tv/docs/api/reference#create-guest-star-session',
      },
      operationId: 'create-guest-star-session',
      responses: {
        '200': {
          description: 'Successfully started the Guest Star session.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(CreateGuestStarSessionResponseSchema)),
              examples: {
                Example: {
                  description:
                    "_Request:_\n\nStart Guest Star session\n\n```bash\ncurl -X POST `https://api.twitch.tv/helix/guest_star/session?broadcaster_id=9321049` \\\n-H 'Authorization: Bearer cfabdegwdoklmawdzdo98xt2fo512y' \\\n-H 'Client-Id: uo6dggojyb8d6soh92zknwmi5ej1q2'\n```",
                  value: {
                    data: [
                      {
                        id: '2KFRQbFtpmfyD3IevNRnCzOPRJI',
                        guests: [
                          {
                            id: '0',
                            user_id: '9321049',
                            user_display_name: 'Cool_User',
                            user_login: 'cool_user',
                            is_live: true,
                            volume: 100,
                            assigned_at: '2023-01-02T04:16:53.325Z',
                            audio_settings: {
                              is_available: true,
                              is_host_enabled: true,
                              is_guest_enabled: true,
                            },
                            video_settings: {
                              is_available: true,
                              is_host_enabled: true,
                              is_guest_enabled: true,
                            },
                          },
                        ],
                      },
                    ],
                  },
                },
              },
            },
          },
        },
        '400': {
          description: '* Missing _broadcaster\\_id_\n* Session limit reached (1 active call)',
        },
        '401': { description: 'Phone verification missing' },
        '403': { description: 'Insufficient authorization for creating session' },
        '409': { description: 'Broadcaster is already in another session' },
      },
    }),
    validator('query', toStandardSchemaV1(Type.Object({ broadcaster_id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/guest_star/session',
    describeRoute({
      summary: 'BETA Programmatically ends a Guest Star session on behalf of the broadcaster.',
      description:
        'BETA Programmatically ends a Guest Star session on behalf of the broadcaster. Performs the same action as if the host clicked the “End Call” button in the Guest Star UI.\n\n__Authorization:__\n\n* Query parameter `broadcaster_id` must match the `user_id` in the [User-Access token](https://dev.twitch.tv/docs/authentication#user-access-tokens)\n* Requires OAuth Scope: `channel:manage:guest_star`',
      tags: ['Guest Star'],
      externalDocs: {
        description: 'End Guest Star Session',
        url: 'https://dev.twitch.tv/docs/api/reference#end-guest-star-session',
      },
      operationId: 'end-guest-star-session',
      responses: {
        '200': {
          description: 'Successfully ended the Guest Star session.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(EndGuestStarSessionResponseSchema)),
              examples: {
                Example: {
                  description:
                    "_Request:_\n\nEnd Guest Star session\n\n```bash\ncurl -X DELETE `https://api.twitch.tv/helix/guest_star/session?broadcaster_id=9321049&session_id=2KFRQbFtpmfyD3IevNRnCzOPRJI` \\\n-H 'Authorization: Bearer cfabdegwdoklmawdzdo98xt2fo512y' \\\n-H 'Client-Id: uo6dggojyb8d6soh92zknwmi5ej1q2'\n```",
                  value: {
                    data: [
                      {
                        id: '2KFRQbFtpmfyD3IevNRnCzOPRJI',
                        guests: [
                          {
                            id: '0',
                            user_id: '9321049',
                            user_display_name: 'Cool_User',
                            user_login: 'cool_user',
                            is_live: true,
                            volume: 100,
                            assigned_at: '2023-01-02T04:16:53.325Z',
                            audio_settings: {
                              is_available: true,
                              is_host_enabled: true,
                              is_guest_enabled: true,
                            },
                            video_settings: {
                              is_available: true,
                              is_host_enabled: true,
                              is_guest_enabled: true,
                            },
                          },
                        ],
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
            '* Missing or invalid _broadcaster\\_id_\n* Missing or invalid _session\\_id_\n* Session has already been ended',
        },
        '403': { description: 'Insufficient authorization for ending session' },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ broadcaster_id: Type.String(), session_id: Type.String() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/guest_star/invites',
    describeRoute({
      summary: 'BETA Provides the caller with a list of pending invites to a Guest Star session.',
      description:
        'BETA Provides the caller with a list of pending invites to a Guest Star session, including the invitee’s ready status while joining the waiting room.\n\n__Authorization:__\n\n* Query parameter `broadcaster_id` must match the `user_id` in the [User-Access token](https://dev.twitch.tv/docs/authentication#user-access-tokens)\n* Requires OAuth Scope: `channel:read:guest_star`, `channel:manage:guest_star`, `moderator:read:guest_star` or `moderator:manage:guest_star`',
      tags: ['Guest Star'],
      externalDocs: {
        description: 'Get Guest Star Invites',
        url: 'https://dev.twitch.tv/docs/api/reference#get-guest-star-invites',
      },
      operationId: 'get-guest-star-invites',
      responses: {
        '200': {
          description: 'Successfully retrieved the broadcaster’s Guest Star invites.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GetGuestStarInvitesResponseSchema)),
              examples: {
                'Example 1': {
                  description:
                    "_Request:_\n\nGet session invites\n\n```bash\ncurl -X GET `https://api.twitch.tv/helix/guest_star/invites?broadcaster_id=9321049&moderator_id=9321049&session_id=2KFRQbFtpmfyD3IevNRnCzOPRJI` \\\n-H 'Authorization: Bearer cfabdegwdoklmawdzdo98xt2fo512y' \\\n-H 'Client-Id: uo6dggojyb8d6soh92zknwmi5ej1q2'\n```",
                },
                'Example 2': {
                  description:
                    "_Request:_\n\nGet session for host channel\n\n```bash\ncurl -X GET `https://api.twitch.tv/helix/guest_star/session?broadcaster_id=9321049` \\ -H 'Authorization: Bearer cfabdegwdoklmawdzdo98xt2fo512y' \\ -H 'Client-Id: uo6dggojyb8d6soh92zknwmi5ej1q2'\n```",
                  value: {
                    data: [
                      {
                        user_id: '144601104',
                        invited_at: '2023-01-02T04:16:53.325Z',
                        status: 'INVITED',
                        is_audio_enabled: false,
                        is_video_enabled: true,
                        is_audio_available: true,
                        is_video_available: true,
                      },
                    ],
                  },
                },
              },
            },
          },
        },
        '400': { description: '* Missing _broadcaster\\_id_\n* Missing _session\\_id_' },
        '403': {
          description:
            'The user specified in the `moderator_id` is not permitted to view the broadcaster’s invites.',
        },
        '404': { description: 'Invalid `session_id`' },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          broadcaster_id: Type.String(),
          moderator_id: Type.String(),
          session_id: Type.String(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/guest_star/invites',
    describeRoute({
      summary:
        'BETA Sends an invite to a specified guest on behalf of the broadcaster for a Guest Star session in progress.',
      description:
        'BETA Sends an invite to a specified guest on behalf of the broadcaster for a Guest Star session in progress.\n\n__Authorization:__\n\n* Query parameter `moderator_id` must match the `user_id` in the [User-Access token](https://dev.twitch.tv/docs/authentication#user-access-tokens)\n* Requires OAuth Scope: `channel:manage:guest_star` or `moderator:manage:guest_star`',
      tags: ['Guest Star'],
      externalDocs: {
        description: 'Send Guest Star Invite',
        url: 'https://dev.twitch.tv/docs/api/reference#send-guest-star-invite',
      },
      operationId: 'send-guest-star-invite',
      responses: {
        '204': {
          description:
            "Successfully sent the Guest Star invite\n\n__Examples__\n\n_Request:_\n\nInvite user to Guest Star session\n\n```bash\ncurl -X POST `https://api.twitch.tv/helix/guest_star/invites?broadcaster_id=9321049&moderator_id=9321049&session_id=2KFRQbFtpmfyD3IevNRnCzOPRJI&guest_id=144601104` \\\n-H 'Authorization: Bearer cfabdegwdoklmawdzdo98xt2fo512y' \\\n-H 'Client-Id: uo6dggojyb8d6soh92zknwmi5ej1q2'\n```",
        },
        '400': {
          description:
            '* Missing _broadcaster\\_id_\n* Missing _moderator\\_id_\n* Missing _session\\_id_\n* Missing _guest\\_id_\n* Invalid _session\\_id_',
        },
        '403': { description: '* Unauthorized guest invited\n* Guest already invited' },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          broadcaster_id: Type.String(),
          moderator_id: Type.String(),
          session_id: Type.String(),
          guest_id: Type.String(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/guest_star/invites',
    describeRoute({
      summary: 'BETA Revokes a previously sent invite for a Guest Star session.',
      description:
        'BETA Revokes a previously sent invite for a Guest Star session.\n\n__Authorization:__\n\n* Query parameter `moderator_id` must match the `user_id` in the [User-Access token](https://dev.twitch.tv/docs/authentication#user-access-tokens)\n* Requires OAuth Scope: `channel:manage:guest_star` or `moderator:manage:guest_star`',
      tags: ['Guest Star'],
      externalDocs: {
        description: 'Delete Guest Star Invite',
        url: 'https://dev.twitch.tv/docs/api/reference#delete-guest-star-invite',
      },
      operationId: 'delete-guest-star-invite',
      responses: {
        '204': {
          description:
            "Successfully deleted the Guest Star invite\n\n__Examples__\n\n_Request:_\n\nRemove invite to session\n\n```bash\ncurl -X DELETE `https://api.twitch.tv/helix/guest_star/invites?broadcaster_id=9321049&moderator_id=9321049&session_id=2KFRQbFtpmfyD3IevNRnCzOPRJI&guest_id=144601104` \\\n-H 'Authorization: Bearer cfabdegwdoklmawdzdo98xt2fo512y' \\\n-H 'Client-Id: uo6dggojyb8d6soh92zknwmi5ej1q2'\n```",
        },
        '400': {
          description:
            '* Missing _broadcaster\\_id_\n* Missing _session\\_id_\n* Missing _guest\\_id_\n* Invalid _session\\_id_',
        },
        '403': {
          description:
            'The user specified in `moderator_id` is not permitted to delete invites for the broadcaster.',
        },
        '404': { description: 'No invite exists for specified _guest\\_id_' },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          broadcaster_id: Type.String(),
          moderator_id: Type.String(),
          session_id: Type.String(),
          guest_id: Type.String(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/guest_star/slot',
    describeRoute({
      summary:
        'BETA Allows a previously invited user to be assigned a slot within the active Guest Star session.',
      description:
        'BETA Allows a previously invited user to be assigned a slot within the active Guest Star session, once that guest has indicated they are ready to join.\n\n__Authorization:__\n\n* Query parameter `moderator_id` must match the `user_id` in the [User-Access token](https://dev.twitch.tv/docs/authentication#user-access-tokens)\n* Requires OAuth Scope: `channel:manage:guest_star` or `moderator:manage:guest_star`',
      tags: ['Guest Star'],
      externalDocs: {
        description: 'Assign Guest Star Slot',
        url: 'https://dev.twitch.tv/docs/api/reference#assign-guest-star-slot',
      },
      operationId: 'assign-guest-star-slot',
      responses: {
        '204': {
          description:
            "Successfuly assigned guest to slot\n\n__Examples__\n\n_Request:_\n\nAssign invited user to slot\n\n```bash\ncurl -X POST `https://api.twitch.tv/helix/guest_star/slot?broadcaster_id=9321049&moderator_id=9321049&session_id=2KFRQbFtpmfyD3IevNRnCzOPRJI&guest_id=144601104&slot_id=1` \\\n-H 'Authorization: Bearer cfabdegwdoklmawdzdo98xt2fo512y' \\\n-H 'Client-Id: uo6dggojyb8d6soh92zknwmi5ej1q2'\n```",
        },
        '400': {
          description:
            '* Missing _broadcaster\\_id_\n* Missing _moderator\\_id_\n* Missing _guest\\_id_\n* Missing or invalid _session\\_id_\n* Missing or invalid _slot\\_id_',
        },
        '401': { description: '_moderator\\_id_ is not a guest star moderator' },
        '403': {
          description:
            '* Cannot assign host slot\n* Guest not invited to session\n* Guest already assigned to slot\n* Guest is not ready to join',
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          broadcaster_id: Type.String(),
          moderator_id: Type.String(),
          session_id: Type.String(),
          guest_id: Type.String(),
          slot_id: Type.String(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/guest_star/slot',
    describeRoute({
      summary:
        'BETA Allows a caller to remove a slot assignment from a user participating in an active Guest Star session.',
      description:
        'BETA Allows a caller to remove a slot assignment from a user participating in an active Guest Star session. This revokes their access to the session immediately and disables their access to publish or subscribe to media within the session.\n\n__Authorization:__\n\n* Query parameter `moderator_id` must match the `user_id` in the [User-Access token](https://dev.twitch.tv/docs/authentication#user-access-tokens)\n* Requires OAuth Scope: `channel:manage:guest_star` or `moderator:manage:guest_star`',
      tags: ['Guest Star'],
      externalDocs: {
        description: 'Delete Guest Star Slot',
        url: 'https://dev.twitch.tv/docs/api/reference#delete-guest-star-slot',
      },
      operationId: 'delete-guest-star-slot',
      responses: {
        '204': {
          description:
            "Successfuly removed user from slot\n\n__Examples__\n\n_Request:_\n\nRemove user from slot\n\n```bash\ncurl -X DELETE `https://api.twitch.tv/helix/guest_star/slot?broadcaster_id=9321049&moderator_id=9321049&session_id=2KFRQbFtpmfyD3IevNRnCzOPRJI&session_id=2KFRQbFtpmfyD3IevNRnCzOPRJI&guest_id=144601104&slot_id=1` \\\n-H 'Authorization: Bearer cfabdegwdoklmawdzdo98xt2fo512y' \\\n-H 'Client-Id: uo6dggojyb8d6soh92zknwmi5ej1q2'\n```",
        },
        '400': {
          description:
            '* Missing _broadcaster\\_id_\n* Missing _moderator\\_id_\n* Missing or invalid _session\\_id_\n* Missing or invalid _slot\\_id_',
        },
        '403': {
          description:
            '* _moderator\\_id_ is not a Guest Star moderator\n* The request is attempting to modify a restricted slot',
        },
        '404': { description: '_guest\\_id_ or _slot\\_id_ not found' },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          broadcaster_id: Type.String(),
          moderator_id: Type.String(),
          session_id: Type.String(),
          guest_id: Type.String(),
          slot_id: Type.String(),
          should_reinvite_guest: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/guest_star/slot',
    describeRoute({
      summary:
        'BETA Allows a user to update the assigned slot for a particular user within the active Guest Star session.',
      description:
        'BETA Allows a user to update the assigned slot for a particular user within the active Guest Star session.\n\n__Authorization:__\n\n* Query parameter `moderator_id` must match the `user_id` in the [User-Access token](https://dev.twitch.tv/docs/authentication#user-access-tokens)\n* Requires OAuth Scope: `channel:manage:guest_star` or `moderator:manage:guest_star`',
      tags: ['Guest Star'],
      externalDocs: {
        description: 'Update Guest Star Slot',
        url: 'https://dev.twitch.tv/docs/api/reference#update-guest-star-slot',
      },
      operationId: 'update-guest-star-slot',
      responses: {
        '204': {
          description:
            "Successfuly updated slot(s)\n\n__Examples__\n\n_Request:_\n\nMove slot assignment to a new slot ID\n\n```bash\ncurl -X PATCH `https://api.twitch.tv/helix/guest_star/slot?broadcaster_id=9321049&moderator_id=9321049&session_id=2KFRQbFtpmfyD3IevNRnCzOPRJI&source_slot_id=1&destination_slot_id=2` \\\n-H 'Authorization: Bearer cfabdegwdoklmawdzdo98xt2fo512y' \\\n-H 'Client-Id: uo6dggojyb8d6soh92zknwmi5ej1q2'\n```",
        },
        '400': {
          description:
            '* Missing _broadcaster\\_id_\n* Missing or invalid _session\\_id_\n* Missing or invalid _slot\\_id_',
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          broadcaster_id: Type.String(),
          moderator_id: Type.String(),
          session_id: Type.String(),
          source_slot_id: Type.String(),
          destination_slot_id: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/guest_star/slot_settings',
    describeRoute({
      summary:
        'BETA Allows a user to update slot settings for a particular guest within a Guest Star session.',
      description:
        'BETA Allows a user to update slot settings for a particular guest within a Guest Star session, such as allowing the user to share audio or video within the call as a host. These settings will be broadcasted to all subscribers which control their view of the guest in that slot. One or more of the optional parameters to this API can be specified at any time.\n\n__Authorization:__\n\n* Query parameter `moderator_id` must match the `user_id` in the [User-Access token](https://dev.twitch.tv/docs/authentication#user-access-tokens)\n* Requires OAuth Scope: `channel:manage:guest_star` or `moderator:manage:guest_star`',
      tags: ['Guest Star'],
      externalDocs: {
        description: 'Update Guest Star Slot Settings',
        url: 'https://dev.twitch.tv/docs/api/reference#update-guest-star-slot-settings',
      },
      operationId: 'update-guest-star-slot-settings',
      responses: {
        '204': {
          description:
            "Successfuly updated slot settings\n\n__Examples__\n\n_Request:_\n\nUpdate slot settings to enable slot in broadcasting software\n\n```bash\ncurl -X PATCH `https://api.twitch.tv/helix/guest_star/slot_settings?broadcaster_id=9321049&moderator_id=9321049&session_id=2KFRQbFtpmfyD3IevNRnCzOPRJI&slot_id=1&is_audio_enabled=false` \\\n-H 'Authorization: Bearer cfabdegwdoklmawdzdo98xt2fo512y' \\\n-H 'Client-Id: uo6dggojyb8d6soh92zknwmi5ej1q2'\n```\n\n_Request:_\n\nMute a slot’s audio for a guest\n\n```bash\ncurl -X PATCH `https://api.twitch.tv/helix/guest_star/slot_settings?broadcaster_id=9321049&moderator_id=9321049&session_id=2KFRQbFtpmfyD3IevNRnCzOPRJI&slot_id=1&is_live=true` \\\n-H 'Authorization: Bearer cfabdegwdoklmawdzdo98xt2fo512y' \\\n-H 'Client-Id: uo6dggojyb8d6soh92zknwmi5ej1q2'\n```\n\n_Request:_\n\nAllow slot audio to be unmuted by a guest. **NOTE**: This operation does not immediately unmute the guest. The guest will be notified they can unmute themselves when ready.\n\n```bash\ncurl -X PATCH `https://api.twitch.tv/helix/guest_star/slot_settings?broadcaster_id=9321049&moderator_id=9321049&session_id=2KFRQbFtpmfyD3IevNRnCzOPRJI&slot_id=1&is_audio_enabled=true` \\\n-H 'Authorization: Bearer cfabdegwdoklmawdzdo98xt2fo512y' \\\n-H 'Client-Id: uo6dggojyb8d6soh92zknwmi5ej1q2'\n```",
        },
        '400': {
          description:
            '* Missing _broadcaster\\_id_\n* Missing _moderator\\_id_\n* Missing or invalid _session\\_id_\n* Missing or invalid _slot\\_id_',
        },
        '403': {
          description:
            '* _moderator\\_id_ is not a Guest Star moderator\n* The request is attempting to modify a restricted slot',
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          broadcaster_id: Type.String(),
          moderator_id: Type.String(),
          session_id: Type.String(),
          slot_id: Type.String(),
          is_audio_enabled: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          is_video_enabled: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          is_live: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          volume: Type.Optional(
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
