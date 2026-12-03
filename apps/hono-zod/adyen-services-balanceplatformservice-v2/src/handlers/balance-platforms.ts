import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  BalanceWebhookSettingInfoSchema,
  BalanceWebhookSettingInfoUpdateSchema,
  CreateTransferLimitRequestSchema,
  LimitStatusSchema,
  ScopeSchema,
  TransferTypeSchema,
} from '../components'

export const balancePlatformsHandler = new Hono()
  .get('/balancePlatforms/:id', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/balancePlatforms/:id/accountHolders',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/balancePlatforms/:id/transactionRules',
    sValidator('param', z.object({ id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/balancePlatforms/:balancePlatformId/payoutSchedules',
    sValidator('param', z.object({ balancePlatformId: z.string() })),
    sValidator(
      'query',
      z.object({ countryCode: z.string().exactOptional(), currency: z.string().exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/balancePlatforms/:balancePlatformId/payoutSchedules/:id',
    sValidator('param', z.object({ balancePlatformId: z.string(), id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/balancePlatforms/:balancePlatformId/webhooks/:webhookId/settings',
    sValidator('param', z.object({ balancePlatformId: z.string(), webhookId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/balancePlatforms/:balancePlatformId/webhooks/:webhookId/settings',
    sValidator('param', z.object({ balancePlatformId: z.string(), webhookId: z.string() })),
    sValidator('json', BalanceWebhookSettingInfoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/balancePlatforms/:balancePlatformId/webhooks/:webhookId/settings/:settingId',
    sValidator(
      'param',
      z.object({ balancePlatformId: z.string(), webhookId: z.string(), settingId: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/balancePlatforms/:balancePlatformId/webhooks/:webhookId/settings/:settingId',
    sValidator(
      'param',
      z.object({ balancePlatformId: z.string(), webhookId: z.string(), settingId: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/balancePlatforms/:balancePlatformId/webhooks/:webhookId/settings/:settingId',
    sValidator(
      'param',
      z.object({ balancePlatformId: z.string(), webhookId: z.string(), settingId: z.string() }),
    ),
    sValidator('json', BalanceWebhookSettingInfoUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/balancePlatforms/:id/transferLimits',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        scope: ScopeSchema.exactOptional(),
        transferType: TransferTypeSchema.exactOptional(),
        status: LimitStatusSchema.exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/balancePlatforms/:id/transferLimits',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('json', CreateTransferLimitRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/balancePlatforms/:id/transferLimits/:transferLimitId',
    sValidator('param', z.object({ id: z.string(), transferLimitId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/balancePlatforms/:id/transferLimits/:transferLimitId',
    sValidator('param', z.object({ id: z.string(), transferLimitId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
