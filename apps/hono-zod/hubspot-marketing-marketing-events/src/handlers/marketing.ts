import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  BatchInputMarketingEventCreateRequestParamsSchema,
  BatchInputMarketingEventEmailSubscriberSchema,
  BatchInputMarketingEventExternalUniqueIdentifierSchema,
  BatchInputMarketingEventPublicObjectIdDeleteRequestSchema,
  BatchInputMarketingEventPublicUpdateRequestFullV2Schema,
  BatchInputMarketingEventSubscriberSchema,
  EventDetailSettingsUrlSchema,
  MarketingEventCompleteRequestParamsSchema,
  MarketingEventCreateRequestParamsSchema,
  MarketingEventPublicUpdateRequestV2Schema,
  MarketingEventUpdateRequestParamsSchema,
} from '../components'

export const marketingHandler = new Hono()
  .get(
    '/marketing/marketing-events/2026-09',
    sValidator(
      'query',
      z.object({
        after: z
          .string()
          .meta({ examples: [null] })
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(10)
          .meta({ examples: [null] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/marketing/marketing-events/2026-09/associations/:externalAccountId/:externalEventId/lists',
    sValidator(
      'param',
      z.object({
        externalAccountId: z.string().meta({ examples: [null] }),
        externalEventId: z.string().meta({ examples: [null] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/marketing/marketing-events/2026-09/associations/:externalAccountId/:externalEventId/lists/:listId',
    sValidator(
      'param',
      z.object({
        externalAccountId: z.string().meta({ examples: [null] }),
        externalEventId: z.string().meta({ examples: [null] }),
        listId: z.string().meta({ examples: [null] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/marketing/marketing-events/2026-09/associations/:externalAccountId/:externalEventId/lists/:listId',
    sValidator(
      'param',
      z.object({
        externalAccountId: z.string().meta({ examples: [null] }),
        externalEventId: z.string().meta({ examples: [null] }),
        listId: z.string().meta({ examples: [null] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/marketing/marketing-events/2026-09/associations/:marketingEventId/lists',
    sValidator('param', z.object({ marketingEventId: z.string().meta({ examples: [null] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/marketing/marketing-events/2026-09/associations/:marketingEventId/lists/:listId',
    sValidator(
      'param',
      z.object({
        listId: z.string().meta({ examples: [null] }),
        marketingEventId: z.string().meta({ examples: [null] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/marketing/marketing-events/2026-09/associations/:marketingEventId/lists/:listId',
    sValidator(
      'param',
      z.object({
        listId: z.string().meta({ examples: [null] }),
        marketingEventId: z.string().meta({ examples: [null] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/marketing/marketing-events/2026-09/attendance/:externalEventId/:subscriberState/create',
    sValidator(
      'param',
      z.object({
        externalEventId: z.string().meta({ examples: [null] }),
        subscriberState: z.string().meta({ examples: [null] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        externalAccountId: z
          .string()
          .meta({ examples: [null] })
          .exactOptional(),
      }),
    ),
    sValidator('json', BatchInputMarketingEventSubscriberSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/marketing/marketing-events/2026-09/attendance/:externalEventId/:subscriberState/email-create',
    sValidator(
      'param',
      z.object({
        externalEventId: z.string().meta({ examples: [null] }),
        subscriberState: z.string().meta({ examples: [null] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        externalAccountId: z
          .string()
          .meta({ examples: [null] })
          .exactOptional(),
      }),
    ),
    sValidator('json', BatchInputMarketingEventEmailSubscriberSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/marketing/marketing-events/2026-09/batch/archive',
    sValidator('json', BatchInputMarketingEventPublicObjectIdDeleteRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/marketing/marketing-events/2026-09/batch/update',
    sValidator('json', BatchInputMarketingEventPublicUpdateRequestFullV2Schema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/marketing/marketing-events/2026-09/events',
    sValidator('json', MarketingEventCreateRequestParamsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/marketing/marketing-events/2026-09/events/delete',
    sValidator('json', BatchInputMarketingEventExternalUniqueIdentifierSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/marketing/marketing-events/2026-09/events/search',
    sValidator('query', z.object({ q: z.string().meta({ examples: [null] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/marketing/marketing-events/2026-09/events/upsert',
    sValidator('json', BatchInputMarketingEventCreateRequestParamsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/marketing/marketing-events/2026-09/events/:externalEventId',
    sValidator('param', z.object({ externalEventId: z.string().meta({ examples: [null] }) })),
    sValidator('query', z.object({ externalAccountId: z.string().meta({ examples: [null] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/marketing/marketing-events/2026-09/events/:externalEventId',
    sValidator('param', z.object({ externalEventId: z.string().meta({ examples: [null] }) })),
    sValidator('json', MarketingEventCreateRequestParamsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/marketing/marketing-events/2026-09/events/:externalEventId',
    sValidator('param', z.object({ externalEventId: z.string().meta({ examples: [null] }) })),
    sValidator('query', z.object({ externalAccountId: z.string().meta({ examples: [null] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/marketing/marketing-events/2026-09/events/:externalEventId',
    sValidator('param', z.object({ externalEventId: z.string().meta({ examples: [null] }) })),
    sValidator('query', z.object({ externalAccountId: z.string().meta({ examples: [null] }) })),
    sValidator('json', MarketingEventUpdateRequestParamsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/marketing/marketing-events/2026-09/events/:externalEventId/cancel',
    sValidator('param', z.object({ externalEventId: z.string().meta({ examples: [null] }) })),
    sValidator('query', z.object({ externalAccountId: z.string().meta({ examples: [null] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/marketing/marketing-events/2026-09/events/:externalEventId/complete',
    sValidator('param', z.object({ externalEventId: z.string().meta({ examples: [null] }) })),
    sValidator('query', z.object({ externalAccountId: z.string().meta({ examples: [null] }) })),
    sValidator('json', MarketingEventCompleteRequestParamsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/marketing/marketing-events/2026-09/events/:externalEventId/:subscriberState/email-upsert',
    sValidator(
      'param',
      z.object({
        externalEventId: z.string().meta({ examples: [null] }),
        subscriberState: z.string().meta({ examples: [null] }),
      }),
    ),
    sValidator('query', z.object({ externalAccountId: z.string().meta({ examples: [null] }) })),
    sValidator('json', BatchInputMarketingEventEmailSubscriberSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/marketing/marketing-events/2026-09/events/:externalEventId/:subscriberState/upsert',
    sValidator(
      'param',
      z.object({
        externalEventId: z.string().meta({ examples: [null] }),
        subscriberState: z.string().meta({ examples: [null] }),
      }),
    ),
    sValidator('query', z.object({ externalAccountId: z.string().meta({ examples: [null] }) })),
    sValidator('json', BatchInputMarketingEventSubscriberSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/marketing/marketing-events/2026-09/participations/contacts/:contactIdentifier/breakdown',
    sValidator('param', z.object({ contactIdentifier: z.string().meta({ examples: [null] }) })),
    sValidator(
      'query',
      z.object({
        after: z
          .string()
          .meta({ examples: [null] })
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(10)
          .meta({ examples: [null] })
          .exactOptional(),
        state: z
          .string()
          .meta({ examples: [null] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/marketing/marketing-events/2026-09/participations/:externalAccountId/:externalEventId',
    sValidator(
      'param',
      z.object({
        externalAccountId: z.string().meta({ examples: [null] }),
        externalEventId: z.string().meta({ examples: [null] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/marketing/marketing-events/2026-09/participations/:externalAccountId/:externalEventId/breakdown',
    sValidator(
      'param',
      z.object({
        externalAccountId: z.string().meta({ examples: [null] }),
        externalEventId: z.string().meta({ examples: [null] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        after: z
          .string()
          .meta({ examples: [null] })
          .exactOptional(),
        contactIdentifier: z
          .string()
          .meta({ examples: [null] })
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(10)
          .meta({ examples: [null] })
          .exactOptional(),
        state: z
          .string()
          .meta({ examples: [null] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/marketing/marketing-events/2026-09/participations/:marketingEventId',
    sValidator(
      'param',
      z.object({
        marketingEventId: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [null] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/marketing/marketing-events/2026-09/participations/:marketingEventId/breakdown',
    sValidator(
      'param',
      z.object({
        marketingEventId: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [null] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        after: z
          .string()
          .meta({ examples: [null] })
          .exactOptional(),
        contactIdentifier: z
          .string()
          .meta({ examples: [null] })
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(10)
          .meta({ examples: [null] })
          .exactOptional(),
        state: z
          .string()
          .meta({ examples: [null] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/marketing/marketing-events/2026-09/:appId/settings',
    sValidator(
      'param',
      z.object({
        appId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [null] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/marketing/marketing-events/2026-09/:appId/settings',
    sValidator(
      'param',
      z.object({
        appId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [null] }),
      }),
    ),
    sValidator('json', EventDetailSettingsUrlSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/marketing/marketing-events/2026-09/:externalEventId/identifiers',
    sValidator('param', z.object({ externalEventId: z.string().meta({ examples: [null] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/marketing/marketing-events/2026-09/:objectId',
    sValidator('param', z.object({ objectId: z.string().meta({ examples: [null] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/marketing/marketing-events/2026-09/:objectId',
    sValidator('param', z.object({ objectId: z.string().meta({ examples: [null] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/marketing/marketing-events/2026-09/:objectId',
    sValidator('param', z.object({ objectId: z.string().meta({ examples: [null] }) })),
    sValidator('json', MarketingEventPublicUpdateRequestV2Schema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/marketing/marketing-events/2026-09/:objectId/attendance/:subscriberState/create',
    sValidator(
      'param',
      z.object({
        objectId: z.string().meta({ examples: [null] }),
        subscriberState: z.string().meta({ examples: [null] }),
      }),
    ),
    sValidator('json', BatchInputMarketingEventSubscriberSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/marketing/marketing-events/2026-09/:objectId/attendance/:subscriberState/email-create',
    sValidator(
      'param',
      z.object({
        objectId: z.string().meta({ examples: [null] }),
        subscriberState: z.string().meta({ examples: [null] }),
      }),
    ),
    sValidator('json', BatchInputMarketingEventEmailSubscriberSchema),
    (c) => { throw new Error('Not implemented') },
  )
