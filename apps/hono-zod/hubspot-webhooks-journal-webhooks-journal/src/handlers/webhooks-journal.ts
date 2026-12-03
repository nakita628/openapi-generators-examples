import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  BatchInputStringSchema,
  CrmObjectSnapshotBatchRequestSchema,
  FilterCreateRequestSchema,
  SubscriptionUpsertRequestSchema,
} from '../components'

export const webhooksJournalHandler = new Hono()
  .get(
    '/webhooks-journal/journal-local/2026-09/batch/earliest/:count',
    sValidator(
      'param',
      z.object({
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1),
          )
          .meta({ examples: [null] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        installPortalId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [null] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/webhooks-journal/journal-local/2026-09/batch/latest/:count',
    sValidator(
      'param',
      z.object({
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1),
          )
          .meta({ examples: [null] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        installPortalId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [null] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/webhooks-journal/journal-local/2026-09/batch/read',
    sValidator(
      'query',
      z.object({
        installPortalId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [null] })
          .exactOptional(),
      }),
    ),
    sValidator('json', BatchInputStringSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/webhooks-journal/journal-local/2026-09/batch/:offset/next/:count',
    sValidator(
      'param',
      z.object({
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1),
          )
          .meta({ examples: [null] }),
        offset: z.string().meta({ examples: [null] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        installPortalId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [null] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/webhooks-journal/journal-local/2026-09/earliest',
    sValidator(
      'query',
      z.object({
        installPortalId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [null] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/webhooks-journal/journal-local/2026-09/latest',
    sValidator(
      'query',
      z.object({
        installPortalId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [null] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/webhooks-journal/journal-local/2026-09/offset/:offset/next',
    sValidator('param', z.object({ offset: z.string().meta({ examples: [null] }) })),
    sValidator(
      'query',
      z.object({
        installPortalId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [null] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/webhooks-journal/journal-local/2026-09/status/:statusId',
    sValidator('param', z.object({ statusId: z.uuid().meta({ examples: [null] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/webhooks-journal/journal/2026-09/batch/earliest/:count',
    sValidator(
      'param',
      z.object({
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1),
          )
          .meta({ examples: [null] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        installPortalId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [null] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/webhooks-journal/journal/2026-09/batch/latest/:count',
    sValidator(
      'param',
      z.object({
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1),
          )
          .meta({ examples: [null] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        installPortalId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [null] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/webhooks-journal/journal/2026-09/batch/read',
    sValidator(
      'query',
      z.object({
        installPortalId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [null] })
          .exactOptional(),
      }),
    ),
    sValidator('json', BatchInputStringSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/webhooks-journal/journal/2026-09/batch/:offset/next/:count',
    sValidator(
      'param',
      z.object({
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1),
          )
          .meta({ examples: [null] }),
        offset: z.string().meta({ examples: [null] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        installPortalId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [null] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/webhooks-journal/journal/2026-09/earliest',
    sValidator(
      'query',
      z.object({
        installPortalId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [null] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/webhooks-journal/journal/2026-09/latest',
    sValidator(
      'query',
      z.object({
        installPortalId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [null] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/webhooks-journal/journal/2026-09/offset/:offset/next',
    sValidator('param', z.object({ offset: z.string().meta({ examples: [null] }) })),
    sValidator(
      'query',
      z.object({
        installPortalId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [null] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/webhooks-journal/journal/2026-09/status/:statusId',
    sValidator('param', z.object({ statusId: z.uuid().meta({ examples: [null] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/webhooks-journal/snapshots/2026-09/crm',
    sValidator('json', CrmObjectSnapshotBatchRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/webhooks-journal/subscriptions/2026-09', (c) => { throw new Error('Not implemented') })
  .post(
    '/webhooks-journal/subscriptions/2026-09',
    sValidator('json', SubscriptionUpsertRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/webhooks-journal/subscriptions/2026-09/filters',
    sValidator('json', FilterCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/webhooks-journal/subscriptions/2026-09/filters/subscription/:subscriptionId',
    sValidator(
      'param',
      z.object({
        subscriptionId: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [null] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/webhooks-journal/subscriptions/2026-09/filters/:filterId',
    sValidator(
      'param',
      z.object({
        filterId: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [null] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/webhooks-journal/subscriptions/2026-09/filters/:filterId',
    sValidator(
      'param',
      z.object({
        filterId: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [null] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/webhooks-journal/subscriptions/2026-09/portals/:portalId',
    sValidator(
      'param',
      z.object({
        portalId: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [null] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/webhooks-journal/subscriptions/2026-09/:subscriptionId',
    sValidator(
      'param',
      z.object({
        subscriptionId: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [null] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/webhooks-journal/subscriptions/2026-09/:subscriptionId',
    sValidator(
      'param',
      z.object({
        subscriptionId: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [null] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
