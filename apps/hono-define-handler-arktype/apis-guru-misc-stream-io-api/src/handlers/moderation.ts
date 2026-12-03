import { Hono } from 'hono'
import {
  postModerationBanHandler,
  deleteModerationBanHandler,
  postModerationFlagHandler,
  getModerationFlagsMessageHandler,
  postModerationMuteHandler,
  postModerationMuteChannelHandler,
  postModerationUnflagHandler,
  postModerationUnmuteHandler,
  postModerationUnmuteChannelHandler,
} from '../routes'

export const moderationHandler = new Hono()
  .post(
    '/moderation/ban',
    postModerationBanHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/moderation/ban',
    deleteModerationBanHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/moderation/flag',
    postModerationFlagHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/moderation/flags/message',
    getModerationFlagsMessageHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/moderation/mute',
    postModerationMuteHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/moderation/mute/channel',
    postModerationMuteChannelHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/moderation/unflag',
    postModerationUnflagHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/moderation/unmute',
    postModerationUnmuteHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/moderation/unmute/channel',
    postModerationUnmuteChannelHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
