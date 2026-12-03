import { Hono } from 'hono'
import {
  getBalancePlatformsIdHandler,
  getBalancePlatformsIdAccountHoldersHandler,
  getBalancePlatformsIdTransactionRulesHandler,
  getBalancePlatformsBalancePlatformIdPayoutSchedulesHandler,
  getBalancePlatformsBalancePlatformIdPayoutSchedulesIdHandler,
  getBalancePlatformsBalancePlatformIdWebhooksWebhookIdSettingsHandler,
  postBalancePlatformsBalancePlatformIdWebhooksWebhookIdSettingsHandler,
  getBalancePlatformsBalancePlatformIdWebhooksWebhookIdSettingsSettingIdHandler,
  deleteBalancePlatformsBalancePlatformIdWebhooksWebhookIdSettingsSettingIdHandler,
  patchBalancePlatformsBalancePlatformIdWebhooksWebhookIdSettingsSettingIdHandler,
  getBalancePlatformsIdTransferLimitsHandler,
  postBalancePlatformsIdTransferLimitsHandler,
  getBalancePlatformsIdTransferLimitsTransferLimitIdHandler,
  deleteBalancePlatformsIdTransferLimitsTransferLimitIdHandler,
} from '../routes'

export const balancePlatformsHandler = new Hono()
  .get(
    '/balancePlatforms/:id',
    getBalancePlatformsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/balancePlatforms/:id/accountHolders',
    getBalancePlatformsIdAccountHoldersHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/balancePlatforms/:id/transactionRules',
    getBalancePlatformsIdTransactionRulesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/balancePlatforms/:balancePlatformId/payoutSchedules',
    getBalancePlatformsBalancePlatformIdPayoutSchedulesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/balancePlatforms/:balancePlatformId/payoutSchedules/:id',
    getBalancePlatformsBalancePlatformIdPayoutSchedulesIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/balancePlatforms/:balancePlatformId/webhooks/:webhookId/settings',
    getBalancePlatformsBalancePlatformIdWebhooksWebhookIdSettingsHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/balancePlatforms/:balancePlatformId/webhooks/:webhookId/settings',
    postBalancePlatformsBalancePlatformIdWebhooksWebhookIdSettingsHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/balancePlatforms/:balancePlatformId/webhooks/:webhookId/settings/:settingId',
    getBalancePlatformsBalancePlatformIdWebhooksWebhookIdSettingsSettingIdHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/balancePlatforms/:balancePlatformId/webhooks/:webhookId/settings/:settingId',
    deleteBalancePlatformsBalancePlatformIdWebhooksWebhookIdSettingsSettingIdHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .patch(
    '/balancePlatforms/:balancePlatformId/webhooks/:webhookId/settings/:settingId',
    patchBalancePlatformsBalancePlatformIdWebhooksWebhookIdSettingsSettingIdHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/balancePlatforms/:id/transferLimits',
    getBalancePlatformsIdTransferLimitsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/balancePlatforms/:id/transferLimits',
    postBalancePlatformsIdTransferLimitsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/balancePlatforms/:id/transferLimits/:transferLimitId',
    getBalancePlatformsIdTransferLimitsTransferLimitIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/balancePlatforms/:id/transferLimits/:transferLimitId',
    deleteBalancePlatformsIdTransferLimitsTransferLimitIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
