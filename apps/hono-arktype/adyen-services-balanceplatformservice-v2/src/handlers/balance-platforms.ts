import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import {
  BalanceWebhookSettingInfoSchema,
  BalanceWebhookSettingInfoUpdateSchema,
  CreateTransferLimitRequestSchema,
  LimitStatusSchema,
  ScopeSchema,
  TransferTypeSchema,
} from '../components'

export const balancePlatformsHandler = new Hono()
  .get('/balancePlatforms/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/balancePlatforms/:id/accountHolders',
    sValidator('param', type({ id: 'string' })),
    sValidator(
      'query',
      type({
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/balancePlatforms/:id/transactionRules',
    sValidator('param', type({ id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/balancePlatforms/:balancePlatformId/payoutSchedules',
    sValidator('param', type({ balancePlatformId: 'string' })),
    sValidator('query', type({ 'countryCode?': 'string', 'currency?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/balancePlatforms/:balancePlatformId/payoutSchedules/:id',
    sValidator('param', type({ balancePlatformId: 'string', id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/balancePlatforms/:balancePlatformId/webhooks/:webhookId/settings',
    sValidator('param', type({ balancePlatformId: 'string', webhookId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/balancePlatforms/:balancePlatformId/webhooks/:webhookId/settings',
    sValidator('param', type({ balancePlatformId: 'string', webhookId: 'string' })),
    sValidator('json', BalanceWebhookSettingInfoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/balancePlatforms/:balancePlatformId/webhooks/:webhookId/settings/:settingId',
    sValidator(
      'param',
      type({ balancePlatformId: 'string', webhookId: 'string', settingId: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/balancePlatforms/:balancePlatformId/webhooks/:webhookId/settings/:settingId',
    sValidator(
      'param',
      type({ balancePlatformId: 'string', webhookId: 'string', settingId: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/balancePlatforms/:balancePlatformId/webhooks/:webhookId/settings/:settingId',
    sValidator(
      'param',
      type({ balancePlatformId: 'string', webhookId: 'string', settingId: 'string' }),
    ),
    sValidator('json', BalanceWebhookSettingInfoUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/balancePlatforms/:id/transferLimits',
    sValidator('param', type({ id: 'string' })),
    sValidator(
      'query',
      type({
        'scope?': ScopeSchema,
        'transferType?': TransferTypeSchema,
        'status?': LimitStatusSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/balancePlatforms/:id/transferLimits',
    sValidator('param', type({ id: 'string' })),
    sValidator('json', CreateTransferLimitRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/balancePlatforms/:id/transferLimits/:transferLimitId',
    sValidator('param', type({ id: 'string', transferLimitId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/balancePlatforms/:id/transferLimits/:transferLimitId',
    sValidator('param', type({ id: 'string', transferLimitId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
