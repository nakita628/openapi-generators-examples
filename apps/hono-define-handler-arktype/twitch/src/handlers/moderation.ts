import { Hono } from 'hono'
import {
  postModerationEnforcementsStatusHandler,
  postModerationAutomodMessageHandler,
  getModerationAutomodSettingsHandler,
  putModerationAutomodSettingsHandler,
  getModerationBannedHandler,
  postModerationBansHandler,
  deleteModerationBansHandler,
  getModerationUnbanRequestsHandler,
  patchModerationUnbanRequestsHandler,
  getModerationBlockedTermsHandler,
  postModerationBlockedTermsHandler,
  deleteModerationBlockedTermsHandler,
  deleteModerationChatHandler,
  getModerationChannelsHandler,
  getModerationModeratorsHandler,
  postModerationModeratorsHandler,
  deleteModerationModeratorsHandler,
  getModerationShieldModeHandler,
  putModerationShieldModeHandler,
  postModerationWarningsHandler,
  postModerationSuspiciousUsersHandler,
  deleteModerationSuspiciousUsersHandler,
} from '../routes'

export const moderationHandler = new Hono()
  .post(
    '/moderation/enforcements/status',
    postModerationEnforcementsStatusHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/moderation/automod/message',
    postModerationAutomodMessageHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/moderation/automod/settings',
    getModerationAutomodSettingsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/moderation/automod/settings',
    putModerationAutomodSettingsHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/moderation/banned',
    getModerationBannedHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/moderation/bans',
    postModerationBansHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/moderation/bans',
    deleteModerationBansHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/moderation/unban_requests',
    getModerationUnbanRequestsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/moderation/unban_requests',
    patchModerationUnbanRequestsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/moderation/blocked_terms',
    getModerationBlockedTermsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/moderation/blocked_terms',
    postModerationBlockedTermsHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/moderation/blocked_terms',
    deleteModerationBlockedTermsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/moderation/chat',
    deleteModerationChatHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/moderation/channels',
    getModerationChannelsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/moderation/moderators',
    getModerationModeratorsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/moderation/moderators',
    postModerationModeratorsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/moderation/moderators',
    deleteModerationModeratorsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/moderation/shield_mode',
    getModerationShieldModeHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/moderation/shield_mode',
    putModerationShieldModeHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/moderation/warnings',
    postModerationWarningsHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/moderation/suspicious_users',
    postModerationSuspiciousUsersHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/moderation/suspicious_users',
    deleteModerationSuspiciousUsersHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
