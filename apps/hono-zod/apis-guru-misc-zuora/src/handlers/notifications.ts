import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const notificationsHandler = new Hono()
  .get(
    '/notifications/email-templates',
    sValidator(
      'query',
      z.object({
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1).max(100),
          )
          .default(20)
          .exactOptional(),
        eventTypeName: z.string().exactOptional(),
        name: z.string().exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z.string(),
        'zuora-track-id': z.string().max(64).exactOptional(),
        'zuora-entity-ids': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/notifications/email-templates',
    sValidator(
      'header',
      z.object({
        authorization: z.string(),
        'zuora-track-id': z.string().max(64).exactOptional(),
        'zuora-entity-ids': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/notifications/email-templates/:id',
    sValidator('param', z.object({ id: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z.string(),
        'zuora-track-id': z.string().max(64).exactOptional(),
        'zuora-entity-ids': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/notifications/email-templates/:id',
    sValidator('param', z.object({ id: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z.string(),
        'zuora-track-id': z.string().max(64).exactOptional(),
        'zuora-entity-ids': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/notifications/email-templates/:id',
    sValidator('param', z.object({ id: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z.string(),
        'zuora-track-id': z.string().max(64).exactOptional(),
        'zuora-entity-ids': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/notifications/history',
    sValidator('query', z.object({ accountId: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z.string(),
        'zuora-track-id': z.string().max(64).exactOptional(),
        'zuora-entity-ids': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/notifications/history/tasks/:id',
    sValidator('param', z.object({ id: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z.string(),
        'zuora-track-id': z.string().max(64).exactOptional(),
        'zuora-entity-ids': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/notifications/notification-definitions',
    sValidator(
      'query',
      z.object({
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1).max(100),
          )
          .default(20)
          .exactOptional(),
        profileId: z.uuid().exactOptional(),
        eventTypeName: z.string().exactOptional(),
        emailTemplateId: z.uuid().exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z.string(),
        'zuora-track-id': z.string().max(64).exactOptional(),
        'zuora-entity-ids': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/notifications/notification-definitions',
    sValidator(
      'header',
      z.object({
        authorization: z.string(),
        'zuora-track-id': z.string().max(64).exactOptional(),
        'zuora-entity-ids': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/notifications/notification-definitions/:id',
    sValidator('param', z.object({ id: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z.string(),
        'zuora-track-id': z.string().max(64).exactOptional(),
        'zuora-entity-ids': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/notifications/notification-definitions/:id',
    sValidator('param', z.object({ id: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z.string(),
        'zuora-track-id': z.string().max(64).exactOptional(),
        'zuora-entity-ids': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/notifications/notification-definitions/:id',
    sValidator('param', z.object({ id: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z.string(),
        'zuora-track-id': z.string().max(64).exactOptional(),
        'zuora-entity-ids': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
