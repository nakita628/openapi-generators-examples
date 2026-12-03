import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import {
  AccessTokenValidationRequestSchema,
  CreatePayorLinkRequestSchema,
  CreateWebhookRequestSchema,
  PayorCreateApiKeyRequestSchema,
  PayorCreateApplicationRequestSchema,
  PayorEmailOptOutRequestSchema,
  PayorLogoRequestSchema,
  ResetPasswordRequestSchema,
  SetNotificationsRequestSchema,
  UpdateWebhookRequestSchema,
  WithdrawPaymentRequestSchema,
} from '../components'

export const v1Handler = new Hono()
  .post(
    '/v1/authenticate',
    tbValidator(
      'query',
      Type.Object({ grant_type: Type.Optional(Type.String({ default: 'client_credentials' })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/deltas/fundings',
    tbValidator(
      'query',
      Type.Object({
        payorId: Type.String({ format: 'uuid' }),
        updatedSince: Type.String({ format: 'date-time' }),
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '25' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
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
    '/v1/deltas/payments',
    tbValidator(
      'query',
      Type.Object({
        payorId: Type.String({ format: 'uuid' }),
        updatedSince: Type.String({ format: 'date-time' }),
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 1000,
              () => 'must be <= 1000',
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
    '/v1/fundings/:fundingId',
    tbValidator('param', Type.Object({ fundingId: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/logout', (c) => { throw new Error('Not implemented') })
  .post('/v1/password/reset', tbValidator('json', ResetPasswordRequestSchema), (c) => { throw new Error('Not implemented') })
  .get('/v1/paymentChannelRules', (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/paymentaudit/fundings',
    tbValidator(
      'query',
      Type.Object({
        payorId: Type.String({ format: 'uuid' }),
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '25' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        sort: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/paymentaudit/payoutStatistics',
    tbValidator('query', Type.Object({ payorId: Type.Optional(Type.String({ format: 'uuid' })) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/payments/:paymentId/withdraw',
    tbValidator('param', Type.Object({ paymentId: Type.String({ format: 'uuid' }) })),
    tbValidator('json', WithdrawPaymentRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/payorLinks',
    tbValidator(
      'query',
      Type.Object({
        descendantsOfPayor: Type.Optional(Type.String({ format: 'uuid' })),
        parentOfPayor: Type.Optional(Type.String({ format: 'uuid' })),
        fields: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/payorLinks', tbValidator('json', CreatePayorLinkRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/payors/:payorId',
    tbValidator('param', Type.Object({ payorId: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/payors/:payorId/applications',
    tbValidator('param', Type.Object({ payorId: Type.String({ format: 'uuid' }) })),
    tbValidator('json', PayorCreateApplicationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/payors/:payorId/applications/:applicationId/keys',
    tbValidator(
      'param',
      Type.Object({
        payorId: Type.String({ format: 'uuid' }),
        applicationId: Type.String({ format: 'uuid' }),
      }),
    ),
    tbValidator('json', PayorCreateApiKeyRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/payors/:payorId/branding',
    tbValidator('param', Type.Object({ payorId: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/payors/:payorId/branding/logos',
    tbValidator('param', Type.Object({ payorId: Type.String({ format: 'uuid' }) })),
    tbValidator('form', PayorLogoRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/payors/:payorId/reminderEmailsUpdate',
    tbValidator('param', Type.Object({ payorId: Type.String({ format: 'uuid' }) })),
    tbValidator('json', PayorEmailOptOutRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/sourceAccounts/:sourceAccountId/notifications',
    tbValidator('param', Type.Object({ sourceAccountId: Type.String({ format: 'uuid' }) })),
    tbValidator('json', SetNotificationsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/supportedCountries', (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/validate',
    tbValidator('header', Type.Object({ authorization: Type.Optional(Type.String()) })),
    tbValidator('json', AccessTokenValidationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/webhooks',
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '25' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        payorId: Type.String({ format: 'uuid' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/webhooks', tbValidator('json', CreateWebhookRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/webhooks/:webhookId',
    tbValidator('param', Type.Object({ webhookId: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/webhooks/:webhookId',
    tbValidator('param', Type.Object({ webhookId: Type.String({ format: 'uuid' }) })),
    tbValidator('json', UpdateWebhookRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/webhooks/:webhookId/ping',
    tbValidator('param', Type.Object({ webhookId: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
