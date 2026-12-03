import { Hono } from 'hono'
import {
  getGuestStarChannelSettingsHandler,
  putGuestStarChannelSettingsHandler,
  getGuestStarSessionHandler,
  postGuestStarSessionHandler,
  deleteGuestStarSessionHandler,
  getGuestStarInvitesHandler,
  postGuestStarInvitesHandler,
  deleteGuestStarInvitesHandler,
  postGuestStarSlotHandler,
  deleteGuestStarSlotHandler,
  patchGuestStarSlotHandler,
  patchGuestStarSlotSettingsHandler,
} from '../routes'

export const guestStarHandler = new Hono()
  .get(
    '/guest_star/channel_settings',
    getGuestStarChannelSettingsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/guest_star/channel_settings',
    putGuestStarChannelSettingsHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/guest_star/session',
    getGuestStarSessionHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/guest_star/session',
    postGuestStarSessionHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/guest_star/session',
    deleteGuestStarSessionHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/guest_star/invites',
    getGuestStarInvitesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/guest_star/invites',
    postGuestStarInvitesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/guest_star/invites',
    deleteGuestStarInvitesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/guest_star/slot',
    postGuestStarSlotHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/guest_star/slot',
    deleteGuestStarSlotHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/guest_star/slot',
    patchGuestStarSlotHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/guest_star/slot_settings',
    patchGuestStarSlotSettingsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
