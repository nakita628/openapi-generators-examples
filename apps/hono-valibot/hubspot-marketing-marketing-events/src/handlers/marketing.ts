import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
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
      v.object({
        after: v.optional(v.pipe(v.string(), v.metadata({ examples: [null] }))),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '10',
          ),
          v.metadata({ examples: [null], default: 10 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/marketing/marketing-events/2026-09/associations/:externalAccountId/:externalEventId/lists',
    sValidator(
      'param',
      v.object({
        externalAccountId: v.pipe(v.string(), v.metadata({ examples: [null] })),
        externalEventId: v.pipe(v.string(), v.metadata({ examples: [null] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/marketing/marketing-events/2026-09/associations/:externalAccountId/:externalEventId/lists/:listId',
    sValidator(
      'param',
      v.object({
        externalAccountId: v.pipe(v.string(), v.metadata({ examples: [null] })),
        externalEventId: v.pipe(v.string(), v.metadata({ examples: [null] })),
        listId: v.pipe(v.string(), v.metadata({ examples: [null] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/marketing/marketing-events/2026-09/associations/:externalAccountId/:externalEventId/lists/:listId',
    sValidator(
      'param',
      v.object({
        externalAccountId: v.pipe(v.string(), v.metadata({ examples: [null] })),
        externalEventId: v.pipe(v.string(), v.metadata({ examples: [null] })),
        listId: v.pipe(v.string(), v.metadata({ examples: [null] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/marketing/marketing-events/2026-09/associations/:marketingEventId/lists',
    sValidator(
      'param',
      v.object({ marketingEventId: v.pipe(v.string(), v.metadata({ examples: [null] })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/marketing/marketing-events/2026-09/associations/:marketingEventId/lists/:listId',
    sValidator(
      'param',
      v.object({
        listId: v.pipe(v.string(), v.metadata({ examples: [null] })),
        marketingEventId: v.pipe(v.string(), v.metadata({ examples: [null] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/marketing/marketing-events/2026-09/associations/:marketingEventId/lists/:listId',
    sValidator(
      'param',
      v.object({
        listId: v.pipe(v.string(), v.metadata({ examples: [null] })),
        marketingEventId: v.pipe(v.string(), v.metadata({ examples: [null] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/marketing/marketing-events/2026-09/attendance/:externalEventId/:subscriberState/create',
    sValidator(
      'param',
      v.object({
        externalEventId: v.pipe(v.string(), v.metadata({ examples: [null] })),
        subscriberState: v.pipe(v.string(), v.metadata({ examples: [null] })),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({ externalAccountId: v.pipe(v.string(), v.metadata({ examples: [null] })) }),
      ),
    ),
    sValidator('json', BatchInputMarketingEventSubscriberSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/marketing/marketing-events/2026-09/attendance/:externalEventId/:subscriberState/email-create',
    sValidator(
      'param',
      v.object({
        externalEventId: v.pipe(v.string(), v.metadata({ examples: [null] })),
        subscriberState: v.pipe(v.string(), v.metadata({ examples: [null] })),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({ externalAccountId: v.pipe(v.string(), v.metadata({ examples: [null] })) }),
      ),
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
    sValidator('query', v.object({ q: v.pipe(v.string(), v.metadata({ examples: [null] })) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/marketing/marketing-events/2026-09/events/upsert',
    sValidator('json', BatchInputMarketingEventCreateRequestParamsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/marketing/marketing-events/2026-09/events/:externalEventId',
    sValidator(
      'param',
      v.object({ externalEventId: v.pipe(v.string(), v.metadata({ examples: [null] })) }),
    ),
    sValidator(
      'query',
      v.object({ externalAccountId: v.pipe(v.string(), v.metadata({ examples: [null] })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/marketing/marketing-events/2026-09/events/:externalEventId',
    sValidator(
      'param',
      v.object({ externalEventId: v.pipe(v.string(), v.metadata({ examples: [null] })) }),
    ),
    sValidator('json', MarketingEventCreateRequestParamsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/marketing/marketing-events/2026-09/events/:externalEventId',
    sValidator(
      'param',
      v.object({ externalEventId: v.pipe(v.string(), v.metadata({ examples: [null] })) }),
    ),
    sValidator(
      'query',
      v.object({ externalAccountId: v.pipe(v.string(), v.metadata({ examples: [null] })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/marketing/marketing-events/2026-09/events/:externalEventId',
    sValidator(
      'param',
      v.object({ externalEventId: v.pipe(v.string(), v.metadata({ examples: [null] })) }),
    ),
    sValidator(
      'query',
      v.object({ externalAccountId: v.pipe(v.string(), v.metadata({ examples: [null] })) }),
    ),
    sValidator('json', MarketingEventUpdateRequestParamsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/marketing/marketing-events/2026-09/events/:externalEventId/cancel',
    sValidator(
      'param',
      v.object({ externalEventId: v.pipe(v.string(), v.metadata({ examples: [null] })) }),
    ),
    sValidator(
      'query',
      v.object({ externalAccountId: v.pipe(v.string(), v.metadata({ examples: [null] })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/marketing/marketing-events/2026-09/events/:externalEventId/complete',
    sValidator(
      'param',
      v.object({ externalEventId: v.pipe(v.string(), v.metadata({ examples: [null] })) }),
    ),
    sValidator(
      'query',
      v.object({ externalAccountId: v.pipe(v.string(), v.metadata({ examples: [null] })) }),
    ),
    sValidator('json', MarketingEventCompleteRequestParamsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/marketing/marketing-events/2026-09/events/:externalEventId/:subscriberState/email-upsert',
    sValidator(
      'param',
      v.object({
        externalEventId: v.pipe(v.string(), v.metadata({ examples: [null] })),
        subscriberState: v.pipe(v.string(), v.metadata({ examples: [null] })),
      }),
    ),
    sValidator(
      'query',
      v.object({ externalAccountId: v.pipe(v.string(), v.metadata({ examples: [null] })) }),
    ),
    sValidator('json', BatchInputMarketingEventEmailSubscriberSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/marketing/marketing-events/2026-09/events/:externalEventId/:subscriberState/upsert',
    sValidator(
      'param',
      v.object({
        externalEventId: v.pipe(v.string(), v.metadata({ examples: [null] })),
        subscriberState: v.pipe(v.string(), v.metadata({ examples: [null] })),
      }),
    ),
    sValidator(
      'query',
      v.object({ externalAccountId: v.pipe(v.string(), v.metadata({ examples: [null] })) }),
    ),
    sValidator('json', BatchInputMarketingEventSubscriberSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/marketing/marketing-events/2026-09/participations/contacts/:contactIdentifier/breakdown',
    sValidator(
      'param',
      v.object({ contactIdentifier: v.pipe(v.string(), v.metadata({ examples: [null] })) }),
    ),
    sValidator(
      'query',
      v.object({
        after: v.optional(v.pipe(v.string(), v.metadata({ examples: [null] }))),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '10',
          ),
          v.metadata({ examples: [null], default: 10 }),
        ),
        state: v.optional(v.pipe(v.string(), v.metadata({ examples: [null] }))),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/marketing/marketing-events/2026-09/participations/:externalAccountId/:externalEventId',
    sValidator(
      'param',
      v.object({
        externalAccountId: v.pipe(v.string(), v.metadata({ examples: [null] })),
        externalEventId: v.pipe(v.string(), v.metadata({ examples: [null] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/marketing/marketing-events/2026-09/participations/:externalAccountId/:externalEventId/breakdown',
    sValidator(
      'param',
      v.object({
        externalAccountId: v.pipe(v.string(), v.metadata({ examples: [null] })),
        externalEventId: v.pipe(v.string(), v.metadata({ examples: [null] })),
      }),
    ),
    sValidator(
      'query',
      v.object({
        after: v.optional(v.pipe(v.string(), v.metadata({ examples: [null] }))),
        contactIdentifier: v.optional(v.pipe(v.string(), v.metadata({ examples: [null] }))),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '10',
          ),
          v.metadata({ examples: [null], default: 10 }),
        ),
        state: v.optional(v.pipe(v.string(), v.metadata({ examples: [null] }))),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/marketing/marketing-events/2026-09/participations/:marketingEventId',
    sValidator(
      'param',
      v.object({
        marketingEventId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [null] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/marketing/marketing-events/2026-09/participations/:marketingEventId/breakdown',
    sValidator(
      'param',
      v.object({
        marketingEventId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [null] }),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        after: v.optional(v.pipe(v.string(), v.metadata({ examples: [null] }))),
        contactIdentifier: v.optional(v.pipe(v.string(), v.metadata({ examples: [null] }))),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '10',
          ),
          v.metadata({ examples: [null], default: 10 }),
        ),
        state: v.optional(v.pipe(v.string(), v.metadata({ examples: [null] }))),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/marketing/marketing-events/2026-09/:appId/settings',
    sValidator(
      'param',
      v.object({
        appId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          v.metadata({ examples: [null] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/marketing/marketing-events/2026-09/:appId/settings',
    sValidator(
      'param',
      v.object({
        appId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          v.metadata({ examples: [null] }),
        ),
      }),
    ),
    sValidator('json', EventDetailSettingsUrlSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/marketing/marketing-events/2026-09/:externalEventId/identifiers',
    sValidator(
      'param',
      v.object({ externalEventId: v.pipe(v.string(), v.metadata({ examples: [null] })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/marketing/marketing-events/2026-09/:objectId',
    sValidator(
      'param',
      v.object({ objectId: v.pipe(v.string(), v.metadata({ examples: [null] })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/marketing/marketing-events/2026-09/:objectId',
    sValidator(
      'param',
      v.object({ objectId: v.pipe(v.string(), v.metadata({ examples: [null] })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/marketing/marketing-events/2026-09/:objectId',
    sValidator(
      'param',
      v.object({ objectId: v.pipe(v.string(), v.metadata({ examples: [null] })) }),
    ),
    sValidator('json', MarketingEventPublicUpdateRequestV2Schema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/marketing/marketing-events/2026-09/:objectId/attendance/:subscriberState/create',
    sValidator(
      'param',
      v.object({
        objectId: v.pipe(v.string(), v.metadata({ examples: [null] })),
        subscriberState: v.pipe(v.string(), v.metadata({ examples: [null] })),
      }),
    ),
    sValidator('json', BatchInputMarketingEventSubscriberSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/marketing/marketing-events/2026-09/:objectId/attendance/:subscriberState/email-create',
    sValidator(
      'param',
      v.object({
        objectId: v.pipe(v.string(), v.metadata({ examples: [null] })),
        subscriberState: v.pipe(v.string(), v.metadata({ examples: [null] })),
      }),
    ),
    sValidator('json', BatchInputMarketingEventEmailSubscriberSchema),
    (c) => { throw new Error('Not implemented') },
  )
