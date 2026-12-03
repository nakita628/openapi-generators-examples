import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  CreateGuestStarSessionResponseSchema,
  EndGuestStarSessionResponseSchema,
  GetChannelGuestStarSettingsResponseSchema,
  GetGuestStarInvitesResponseSchema,
  GetGuestStarSessionResponseSchema,
} from '../components'

const t = initTRPC.create()

export const guestStarRouter = t.router({
  getGuestStarChannelSettings: t.procedure
    .input(type({ broadcaster_id: 'string', moderator_id: 'string' }))
    .output(GetChannelGuestStarSettingsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putGuestStarChannelSettings: t.procedure
    .input(
      type({
        broadcaster_id: 'string',
        'is_moderator_send_live_enabled?': type('boolean').describe(
          'Flag determining if Guest Star moderators have access to control whether a guest is live once assigned to a slot.',
        ),
        'slot_count?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).describe(
          'Number of slots the Guest Star call interface will allow the host to add to a call. Required to be between 1 and 6.',
        ),
        'is_browser_source_audio_enabled?': type('boolean').describe(
          'Flag determining if Browser Sources subscribed to sessions on this channel should output audio',
        ),
        'group_layout?': type(
          "'TILED_LAYOUT' | 'SCREENSHARE_LAYOUT' | 'HORIZONTAL_LAYOUT' | 'VERTICAL_LAYOUT'",
        ).describe(
          'This setting determines how the guests within a session should be laid out within the browser source. Can be one of the following values:   \n  \n* `TILED_LAYOUT`: All live guests are tiled within the browser source with the same size.\n* `SCREENSHARE_LAYOUT`: All live guests are tiled within the browser source with the same size. If there is an active screen share, it is sized larger than the other guests.\n* `HORIZONTAL_LAYOUT`: All live guests are arranged in a horizontal bar within the browser source\n* `VERTICAL_LAYOUT`: All live guests are arranged in a vertical bar within the browser source',
        ),
        'regenerate_browser_sources?': type('boolean').describe(
          'Flag determining if Guest Star should regenerate the auth token associated with the channel’s browser sources. Providing a true value for this will immediately invalidate all browser sources previously configured in your streaming software.',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGuestStarSession: t.procedure
    .input(type({ broadcaster_id: 'string', moderator_id: 'string' }))
    .output(GetGuestStarSessionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGuestStarSession: t.procedure
    .input(type({ broadcaster_id: 'string' }))
    .output(CreateGuestStarSessionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteGuestStarSession: t.procedure
    .input(type({ broadcaster_id: 'string', session_id: 'string' }))
    .output(EndGuestStarSessionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGuestStarInvites: t.procedure
    .input(type({ broadcaster_id: 'string', moderator_id: 'string', session_id: 'string' }))
    .output(GetGuestStarInvitesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGuestStarInvites: t.procedure
    .input(
      type({
        broadcaster_id: 'string',
        moderator_id: 'string',
        session_id: 'string',
        guest_id: 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteGuestStarInvites: t.procedure
    .input(
      type({
        broadcaster_id: 'string',
        moderator_id: 'string',
        session_id: 'string',
        guest_id: 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGuestStarSlot: t.procedure
    .input(
      type({
        broadcaster_id: 'string',
        moderator_id: 'string',
        session_id: 'string',
        guest_id: 'string',
        slot_id: 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteGuestStarSlot: t.procedure
    .input(
      type({
        broadcaster_id: 'string',
        moderator_id: 'string',
        session_id: 'string',
        guest_id: 'string',
        slot_id: 'string',
        'should_reinvite_guest?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchGuestStarSlot: t.procedure
    .input(
      type({
        broadcaster_id: 'string',
        moderator_id: 'string',
        session_id: 'string',
        source_slot_id: 'string',
        'destination_slot_id?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchGuestStarSlotSettings: t.procedure
    .input(
      type({
        broadcaster_id: 'string',
        moderator_id: 'string',
        session_id: 'string',
        slot_id: 'string',
        'is_audio_enabled?': 'boolean',
        'is_video_enabled?': 'boolean',
        'is_live?': 'boolean',
        'volume?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
