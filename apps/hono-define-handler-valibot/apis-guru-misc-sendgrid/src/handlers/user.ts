import { Hono } from 'hono'
import {
  getUserAccountHandler,
  getUserCreditsHandler,
  getUserEmailHandler,
  putUserEmailHandler,
  putUserPasswordHandler,
  getUserProfileHandler,
  patchUserProfileHandler,
  getUserScheduledSendsHandler,
  postUserScheduledSendsHandler,
  getUserScheduledSendsBatchIdHandler,
  deleteUserScheduledSendsBatchIdHandler,
  patchUserScheduledSendsBatchIdHandler,
  getUserSettingsEnforcedTlsHandler,
  patchUserSettingsEnforcedTlsHandler,
  getUserUsernameHandler,
  putUserUsernameHandler,
  getUserWebhooksEventSettingsHandler,
  patchUserWebhooksEventSettingsHandler,
  getUserWebhooksEventSettingsSignedHandler,
  patchUserWebhooksEventSettingsSignedHandler,
  postUserWebhooksEventTestHandler,
  getUserWebhooksParseSettingsHandler,
  postUserWebhooksParseSettingsHandler,
  getUserWebhooksParseSettingsHostnameHandler,
  deleteUserWebhooksParseSettingsHostnameHandler,
  patchUserWebhooksParseSettingsHostnameHandler,
  getUserWebhooksParseStatsHandler,
} from '../routes'

export const userHandler = new Hono()
  .get(
    '/user/account',
    getUserAccountHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/user/credits',
    getUserCreditsHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/user/email',
    getUserEmailHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/user/email',
    putUserEmailHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/user/password',
    putUserPasswordHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/user/profile',
    getUserProfileHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/user/profile',
    patchUserProfileHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/user/scheduled_sends',
    getUserScheduledSendsHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/user/scheduled_sends',
    postUserScheduledSendsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/user/scheduled_sends/:batch_id',
    getUserScheduledSendsBatchIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/user/scheduled_sends/:batch_id',
    deleteUserScheduledSendsBatchIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/user/scheduled_sends/:batch_id',
    patchUserScheduledSendsBatchIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/user/settings/enforced_tls',
    getUserSettingsEnforcedTlsHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/user/settings/enforced_tls',
    patchUserSettingsEnforcedTlsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/user/username',
    getUserUsernameHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/user/username',
    putUserUsernameHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/user/webhooks/event/settings',
    getUserWebhooksEventSettingsHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/user/webhooks/event/settings',
    patchUserWebhooksEventSettingsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/user/webhooks/event/settings/signed',
    getUserWebhooksEventSettingsSignedHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/user/webhooks/event/settings/signed',
    patchUserWebhooksEventSettingsSignedHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/user/webhooks/event/test',
    postUserWebhooksEventTestHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/user/webhooks/parse/settings',
    getUserWebhooksParseSettingsHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/user/webhooks/parse/settings',
    postUserWebhooksParseSettingsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/user/webhooks/parse/settings/:hostname',
    getUserWebhooksParseSettingsHostnameHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/user/webhooks/parse/settings/:hostname',
    deleteUserWebhooksParseSettingsHostnameHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/user/webhooks/parse/settings/:hostname',
    patchUserWebhooksParseSettingsHostnameHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/user/webhooks/parse/stats',
    getUserWebhooksParseStatsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
