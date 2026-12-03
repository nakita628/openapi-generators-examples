import { t, type UnwrapSchema } from 'elysia'

export const GuestStarModel = {
  getChannelGuestStarSettingsQuery: t.Object({
    broadcaster_id: t.String(),
    moderator_id: t.String(),
  }),
  updateChannelGuestStarSettingsQuery: t.Object({ broadcaster_id: t.String() }),
  getGuestStarSessionQuery: t.Object({ broadcaster_id: t.String(), moderator_id: t.String() }),
  createGuestStarSessionQuery: t.Object({ broadcaster_id: t.String() }),
  endGuestStarSessionQuery: t.Object({ broadcaster_id: t.String(), session_id: t.String() }),
  getGuestStarInvitesQuery: t.Object({
    broadcaster_id: t.String(),
    moderator_id: t.String(),
    session_id: t.String(),
  }),
  sendGuestStarInviteQuery: t.Object({
    broadcaster_id: t.String(),
    moderator_id: t.String(),
    session_id: t.String(),
    guest_id: t.String(),
  }),
  deleteGuestStarInviteQuery: t.Object({
    broadcaster_id: t.String(),
    moderator_id: t.String(),
    session_id: t.String(),
    guest_id: t.String(),
  }),
  assignGuestStarSlotQuery: t.Object({
    broadcaster_id: t.String(),
    moderator_id: t.String(),
    session_id: t.String(),
    guest_id: t.String(),
    slot_id: t.String(),
  }),
  deleteGuestStarSlotQuery: t.Object({
    broadcaster_id: t.String(),
    moderator_id: t.String(),
    session_id: t.String(),
    guest_id: t.String(),
    slot_id: t.String(),
    should_reinvite_guest: t.Optional(t.String()),
  }),
  updateGuestStarSlotQuery: t.Object({
    broadcaster_id: t.String(),
    moderator_id: t.String(),
    session_id: t.String(),
    source_slot_id: t.String(),
    destination_slot_id: t.Optional(t.String()),
  }),
  updateGuestStarSlotSettingsQuery: t.Object({
    broadcaster_id: t.String(),
    moderator_id: t.String(),
    session_id: t.String(),
    slot_id: t.String(),
    is_audio_enabled: t.Optional(t.Boolean()),
    is_video_enabled: t.Optional(t.Boolean()),
    is_live: t.Optional(t.Boolean()),
    volume: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  }),
} as const

export type GuestStarModel = {
  [k in keyof typeof GuestStarModel]: UnwrapSchema<(typeof GuestStarModel)[k]>
}
