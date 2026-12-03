import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import {
  BalanceWebhookSettingInfoSchema,
  BalanceWebhookSettingInfoUpdateSchema,
  CreateTransferLimitRequestSchema,
  LimitStatusSchema,
  ScopeSchema,
  TransferTypeSchema,
} from '../components'

export const balancePlatformsHandler = new Hono()
  .get('/balancePlatforms/:id', tbValidator('param', Type.Object({ id: Type.String() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/balancePlatforms/:id/accountHolders',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/balancePlatforms/:id/transactionRules',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/balancePlatforms/:balancePlatformId/payoutSchedules',
    tbValidator('param', Type.Object({ balancePlatformId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        countryCode: Type.Optional(Type.String()),
        currency: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/balancePlatforms/:balancePlatformId/payoutSchedules/:id',
    tbValidator('param', Type.Object({ balancePlatformId: Type.String(), id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/balancePlatforms/:balancePlatformId/webhooks/:webhookId/settings',
    tbValidator(
      'param',
      Type.Object({ balancePlatformId: Type.String(), webhookId: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/balancePlatforms/:balancePlatformId/webhooks/:webhookId/settings',
    tbValidator(
      'param',
      Type.Object({ balancePlatformId: Type.String(), webhookId: Type.String() }),
    ),
    tbValidator('json', BalanceWebhookSettingInfoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/balancePlatforms/:balancePlatformId/webhooks/:webhookId/settings/:settingId',
    tbValidator(
      'param',
      Type.Object({
        balancePlatformId: Type.String(),
        webhookId: Type.String(),
        settingId: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/balancePlatforms/:balancePlatformId/webhooks/:webhookId/settings/:settingId',
    tbValidator(
      'param',
      Type.Object({
        balancePlatformId: Type.String(),
        webhookId: Type.String(),
        settingId: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/balancePlatforms/:balancePlatformId/webhooks/:webhookId/settings/:settingId',
    tbValidator(
      'param',
      Type.Object({
        balancePlatformId: Type.String(),
        webhookId: Type.String(),
        settingId: Type.String(),
      }),
    ),
    tbValidator('json', BalanceWebhookSettingInfoUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/balancePlatforms/:id/transferLimits',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        scope: Type.Optional(ScopeSchema),
        transferType: Type.Optional(TransferTypeSchema),
        status: Type.Optional(LimitStatusSchema),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/balancePlatforms/:id/transferLimits',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('json', CreateTransferLimitRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/balancePlatforms/:id/transferLimits/:transferLimitId',
    tbValidator('param', Type.Object({ id: Type.String(), transferLimitId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/balancePlatforms/:id/transferLimits/:transferLimitId',
    tbValidator('param', Type.Object({ id: Type.String(), transferLimitId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
