import { Elysia, t } from 'elysia'
import {
  CreateGuestStarSessionResponseSchema,
  EndGuestStarSessionResponseSchema,
  GetChannelGuestStarSettingsResponseSchema,
  GetGuestStarInvitesResponseSchema,
  GetGuestStarSessionResponseSchema,
  GuestSchema,
  GuestStarInviteSchema,
  GuestStarSessionSchema,
  UpdateChannelGuestStarSettingsBodySchema,
} from '../../components/schemas'
import { GuestStarModel } from './model'

export const guestStar = new Elysia()
  .model({
    CreateGuestStarSessionResponse: CreateGuestStarSessionResponseSchema,
    EndGuestStarSessionResponse: EndGuestStarSessionResponseSchema,
    GetChannelGuestStarSettingsResponse: GetChannelGuestStarSettingsResponseSchema,
    GetGuestStarInvitesResponse: GetGuestStarInvitesResponseSchema,
    GetGuestStarSessionResponse: GetGuestStarSessionResponseSchema,
    Guest: GuestSchema,
    GuestStarInvite: GuestStarInviteSchema,
    GuestStarSession: GuestStarSessionSchema,
    UpdateChannelGuestStarSettingsBody: UpdateChannelGuestStarSettingsBodySchema,
  })
  .get('/guest_star/channel_settings', ({ query }) => { throw new Error('Not implemented') }, {
    query: GuestStarModel.getChannelGuestStarSettingsQuery,
    response: { 200: 'GetChannelGuestStarSettingsResponse', 400: t.Void(), 403: t.Void() },
    detail: {
      tags: ['Guest Star'],
      summary:
        'BETA Gets the channel settings for configuration of the Guest Star feature for a particular host.',
      description:
        'BETA Gets the channel settings for configuration of the Guest Star feature for a particular host.\n\n__Authorization:__\n\n* Query parameter `moderator_id` must match the `user_id` in the [User-Access token](https://dev.twitch.tv/docs/authentication#user-access-tokens)\n* Requires OAuth Scope: `channel:read:guest_star`, `channel:manage:guest_star`, `moderator:read:guest_star` or `moderator:manage:guest_star`',
      operationId: 'get-channel-guest-star-settings',
    },
  })
  .put('/guest_star/channel_settings', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: GuestStarModel.updateChannelGuestStarSettingsQuery,
    body: 'UpdateChannelGuestStarSettingsBody',
    response: { 204: t.Void(), 400: t.Void() },
    detail: {
      tags: ['Guest Star'],
      summary:
        'BETA Mutates the channel settings for configuration of the Guest Star feature for a particular host.',
      description:
        'BETA Mutates the channel settings for configuration of the Guest Star feature for a particular host.\n\n__Authorization:__\n\n* Query parameter `broadcaster_id` must match the `user_id` in the [User-Access token](https://dev.twitch.tv/docs/authentication#user-access-tokens)\n* Requires OAuth Scope: `channel:manage:guest_star`',
      operationId: 'update-channel-guest-star-settings',
    },
  })
  .get('/guest_star/session', ({ query }) => { throw new Error('Not implemented') }, {
    query: GuestStarModel.getGuestStarSessionQuery,
    response: { 200: 'GetGuestStarSessionResponse', 400: t.Void(), 401: t.Void() },
    detail: {
      tags: ['Guest Star'],
      summary:
        'BETA Gets information about an ongoing Guest Star session for a particular channel.',
      description:
        'BETA Gets information about an ongoing Guest Star session for a particular channel.\n\n__Authorization:__\n\n* Requires OAuth Scope: `channel:read:guest_star`, `channel:manage:guest_star`, `moderator:read:guest_star` or `moderator:manage:guest_star`\n* Guests must be either invited or assigned a slot within the session',
      operationId: 'get-guest-star-session',
    },
  })
  .post('/guest_star/session', ({ query }) => { throw new Error('Not implemented') }, {
    query: GuestStarModel.createGuestStarSessionQuery,
    response: {
      200: 'CreateGuestStarSessionResponse',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      409: t.Void(),
    },
    detail: {
      tags: ['Guest Star'],
      summary: 'BETA Programmatically creates a Guest Star session on behalf of the broadcaster.',
      description:
        'BETA Programmatically creates a Guest Star session on behalf of the broadcaster. Requires the broadcaster to be present in the call interface, or the call will be ended automatically.\n\n__Authorization:__\n\n* Query parameter `broadcaster_id` must match the `user_id` in the [User-Access token](https://dev.twitch.tv/docs/authentication#user-access-tokens)\n* Requires OAuth Scope: `channel:manage:guest_star`',
      operationId: 'create-guest-star-session',
    },
  })
  .delete('/guest_star/session', ({ query }) => { throw new Error('Not implemented') }, {
    query: GuestStarModel.endGuestStarSessionQuery,
    response: { 200: 'EndGuestStarSessionResponse', 400: t.Void(), 403: t.Void() },
    detail: {
      tags: ['Guest Star'],
      summary: 'BETA Programmatically ends a Guest Star session on behalf of the broadcaster.',
      description:
        'BETA Programmatically ends a Guest Star session on behalf of the broadcaster. Performs the same action as if the host clicked the “End Call” button in the Guest Star UI.\n\n__Authorization:__\n\n* Query parameter `broadcaster_id` must match the `user_id` in the [User-Access token](https://dev.twitch.tv/docs/authentication#user-access-tokens)\n* Requires OAuth Scope: `channel:manage:guest_star`',
      operationId: 'end-guest-star-session',
    },
  })
  .get('/guest_star/invites', ({ query }) => { throw new Error('Not implemented') }, {
    query: GuestStarModel.getGuestStarInvitesQuery,
    response: { 200: 'GetGuestStarInvitesResponse', 400: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Guest Star'],
      summary: 'BETA Provides the caller with a list of pending invites to a Guest Star session.',
      description:
        'BETA Provides the caller with a list of pending invites to a Guest Star session, including the invitee’s ready status while joining the waiting room.\n\n__Authorization:__\n\n* Query parameter `broadcaster_id` must match the `user_id` in the [User-Access token](https://dev.twitch.tv/docs/authentication#user-access-tokens)\n* Requires OAuth Scope: `channel:read:guest_star`, `channel:manage:guest_star`, `moderator:read:guest_star` or `moderator:manage:guest_star`',
      operationId: 'get-guest-star-invites',
    },
  })
  .post('/guest_star/invites', ({ query }) => { throw new Error('Not implemented') }, {
    query: GuestStarModel.sendGuestStarInviteQuery,
    response: { 204: t.Void(), 400: t.Void(), 403: t.Void() },
    detail: {
      tags: ['Guest Star'],
      summary:
        'BETA Sends an invite to a specified guest on behalf of the broadcaster for a Guest Star session in progress.',
      description:
        'BETA Sends an invite to a specified guest on behalf of the broadcaster for a Guest Star session in progress.\n\n__Authorization:__\n\n* Query parameter `moderator_id` must match the `user_id` in the [User-Access token](https://dev.twitch.tv/docs/authentication#user-access-tokens)\n* Requires OAuth Scope: `channel:manage:guest_star` or `moderator:manage:guest_star`',
      operationId: 'send-guest-star-invite',
    },
  })
  .delete('/guest_star/invites', ({ query }) => { throw new Error('Not implemented') }, {
    query: GuestStarModel.deleteGuestStarInviteQuery,
    response: { 204: t.Void(), 400: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Guest Star'],
      summary: 'BETA Revokes a previously sent invite for a Guest Star session.',
      description:
        'BETA Revokes a previously sent invite for a Guest Star session.\n\n__Authorization:__\n\n* Query parameter `moderator_id` must match the `user_id` in the [User-Access token](https://dev.twitch.tv/docs/authentication#user-access-tokens)\n* Requires OAuth Scope: `channel:manage:guest_star` or `moderator:manage:guest_star`',
      operationId: 'delete-guest-star-invite',
    },
  })
  .post('/guest_star/slot', ({ query }) => { throw new Error('Not implemented') }, {
    query: GuestStarModel.assignGuestStarSlotQuery,
    response: { 204: t.Void(), 400: t.Void(), 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['Guest Star'],
      summary:
        'BETA Allows a previously invited user to be assigned a slot within the active Guest Star session.',
      description:
        'BETA Allows a previously invited user to be assigned a slot within the active Guest Star session, once that guest has indicated they are ready to join.\n\n__Authorization:__\n\n* Query parameter `moderator_id` must match the `user_id` in the [User-Access token](https://dev.twitch.tv/docs/authentication#user-access-tokens)\n* Requires OAuth Scope: `channel:manage:guest_star` or `moderator:manage:guest_star`',
      operationId: 'assign-guest-star-slot',
    },
  })
  .delete('/guest_star/slot', ({ query }) => { throw new Error('Not implemented') }, {
    query: GuestStarModel.deleteGuestStarSlotQuery,
    response: { 204: t.Void(), 400: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Guest Star'],
      summary:
        'BETA Allows a caller to remove a slot assignment from a user participating in an active Guest Star session.',
      description:
        'BETA Allows a caller to remove a slot assignment from a user participating in an active Guest Star session. This revokes their access to the session immediately and disables their access to publish or subscribe to media within the session.\n\n__Authorization:__\n\n* Query parameter `moderator_id` must match the `user_id` in the [User-Access token](https://dev.twitch.tv/docs/authentication#user-access-tokens)\n* Requires OAuth Scope: `channel:manage:guest_star` or `moderator:manage:guest_star`',
      operationId: 'delete-guest-star-slot',
    },
  })
  .patch('/guest_star/slot', ({ query }) => { throw new Error('Not implemented') }, {
    query: GuestStarModel.updateGuestStarSlotQuery,
    response: { 204: t.Void(), 400: t.Void() },
    detail: {
      tags: ['Guest Star'],
      summary:
        'BETA Allows a user to update the assigned slot for a particular user within the active Guest Star session.',
      description:
        'BETA Allows a user to update the assigned slot for a particular user within the active Guest Star session.\n\n__Authorization:__\n\n* Query parameter `moderator_id` must match the `user_id` in the [User-Access token](https://dev.twitch.tv/docs/authentication#user-access-tokens)\n* Requires OAuth Scope: `channel:manage:guest_star` or `moderator:manage:guest_star`',
      operationId: 'update-guest-star-slot',
    },
  })
  .patch('/guest_star/slot_settings', ({ query }) => { throw new Error('Not implemented') }, {
    query: GuestStarModel.updateGuestStarSlotSettingsQuery,
    response: { 204: t.Void(), 400: t.Void(), 403: t.Void() },
    detail: {
      tags: ['Guest Star'],
      summary:
        'BETA Allows a user to update slot settings for a particular guest within a Guest Star session.',
      description:
        'BETA Allows a user to update slot settings for a particular guest within a Guest Star session, such as allowing the user to share audio or video within the call as a host. These settings will be broadcasted to all subscribers which control their view of the guest in that slot. One or more of the optional parameters to this API can be specified at any time.\n\n__Authorization:__\n\n* Query parameter `moderator_id` must match the `user_id` in the [User-Access token](https://dev.twitch.tv/docs/authentication#user-access-tokens)\n* Requires OAuth Scope: `channel:manage:guest_star` or `moderator:manage:guest_star`',
      operationId: 'update-guest-star-slot-settings',
    },
  })
