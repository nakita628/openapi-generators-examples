import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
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
    sValidator(
      'query',
      z.object({ grant_type: z.string().default('client_credentials').exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/deltas/fundings',
    sValidator(
      'query',
      z.object({
        payorId: z.uuid(),
        updatedSince: z.iso.datetime({ offset: true }),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1).max(100),
          )
          .default(25)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/deltas/payments',
    sValidator(
      'query',
      z.object({
        payorId: z.uuid(),
        updatedSince: z.iso.datetime({ offset: true }),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1).max(1000),
          )
          .default(100)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/fundings/:fundingId', sValidator('param', z.object({ fundingId: z.uuid() })), (c) => { throw new Error('Not implemented') })
  .post('/v1/logout', (c) => { throw new Error('Not implemented') })
  .post('/v1/password/reset', sValidator('json', ResetPasswordRequestSchema), (c) => { throw new Error('Not implemented') })
  .get('/v1/paymentChannelRules', (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/paymentaudit/fundings',
    sValidator(
      'query',
      z.object({
        payorId: z.uuid(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1).max(100),
          )
          .default(25)
          .exactOptional(),
        sort: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/paymentaudit/payoutStatistics',
    sValidator('query', z.object({ payorId: z.uuid().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/payments/:paymentId/withdraw',
    sValidator('param', z.object({ paymentId: z.uuid() })),
    sValidator('json', WithdrawPaymentRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/payorLinks',
    sValidator(
      'query',
      z.object({
        descendantsOfPayor: z.uuid().exactOptional(),
        parentOfPayor: z.uuid().exactOptional(),
        fields: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/payorLinks', sValidator('json', CreatePayorLinkRequestSchema), (c) => { throw new Error('Not implemented') })
  .get('/v1/payors/:payorId', sValidator('param', z.object({ payorId: z.uuid() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/payors/:payorId/applications',
    sValidator('param', z.object({ payorId: z.uuid() })),
    sValidator('json', PayorCreateApplicationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/payors/:payorId/applications/:applicationId/keys',
    sValidator('param', z.object({ payorId: z.uuid(), applicationId: z.uuid() })),
    sValidator('json', PayorCreateApiKeyRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/payors/:payorId/branding',
    sValidator('param', z.object({ payorId: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/payors/:payorId/branding/logos',
    sValidator('param', z.object({ payorId: z.uuid() })),
    sValidator('form', PayorLogoRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/payors/:payorId/reminderEmailsUpdate',
    sValidator('param', z.object({ payorId: z.uuid() })),
    sValidator('json', PayorEmailOptOutRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/sourceAccounts/:sourceAccountId/notifications',
    sValidator('param', z.object({ sourceAccountId: z.uuid() })),
    sValidator('json', SetNotificationsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/supportedCountries', (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/validate',
    sValidator('header', z.object({ authorization: z.string().exactOptional() })),
    sValidator('json', AccessTokenValidationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/webhooks',
    sValidator(
      'query',
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1).max(100),
          )
          .default(25)
          .exactOptional(),
        payorId: z.uuid(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/webhooks', sValidator('json', CreateWebhookRequestSchema), (c) => { throw new Error('Not implemented') })
  .get('/v1/webhooks/:webhookId', sValidator('param', z.object({ webhookId: z.uuid() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/webhooks/:webhookId',
    sValidator('param', z.object({ webhookId: z.uuid() })),
    sValidator('json', UpdateWebhookRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/webhooks/:webhookId/ping',
    sValidator('param', z.object({ webhookId: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
