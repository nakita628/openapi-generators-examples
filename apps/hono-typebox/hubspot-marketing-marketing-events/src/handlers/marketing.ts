import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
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
    tbValidator(
      'query',
      Type.Object({
        after: Type.Optional(Type.String({ examples: [null] })),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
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
    '/marketing/marketing-events/2026-09/associations/:externalAccountId/:externalEventId/lists',
    tbValidator(
      'param',
      Type.Object({
        externalAccountId: Type.String({ examples: [null] }),
        externalEventId: Type.String({ examples: [null] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/marketing/marketing-events/2026-09/associations/:externalAccountId/:externalEventId/lists/:listId',
    tbValidator(
      'param',
      Type.Object({
        externalAccountId: Type.String({ examples: [null] }),
        externalEventId: Type.String({ examples: [null] }),
        listId: Type.String({ examples: [null] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/marketing/marketing-events/2026-09/associations/:externalAccountId/:externalEventId/lists/:listId',
    tbValidator(
      'param',
      Type.Object({
        externalAccountId: Type.String({ examples: [null] }),
        externalEventId: Type.String({ examples: [null] }),
        listId: Type.String({ examples: [null] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/marketing/marketing-events/2026-09/associations/:marketingEventId/lists',
    tbValidator('param', Type.Object({ marketingEventId: Type.String({ examples: [null] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/marketing/marketing-events/2026-09/associations/:marketingEventId/lists/:listId',
    tbValidator(
      'param',
      Type.Object({
        listId: Type.String({ examples: [null] }),
        marketingEventId: Type.String({ examples: [null] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/marketing/marketing-events/2026-09/associations/:marketingEventId/lists/:listId',
    tbValidator(
      'param',
      Type.Object({
        listId: Type.String({ examples: [null] }),
        marketingEventId: Type.String({ examples: [null] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/marketing/marketing-events/2026-09/attendance/:externalEventId/:subscriberState/create',
    tbValidator(
      'param',
      Type.Object({
        externalEventId: Type.String({ examples: [null] }),
        subscriberState: Type.String({ examples: [null] }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({ externalAccountId: Type.Optional(Type.String({ examples: [null] })) }),
    ),
    tbValidator('json', BatchInputMarketingEventSubscriberSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/marketing/marketing-events/2026-09/attendance/:externalEventId/:subscriberState/email-create',
    tbValidator(
      'param',
      Type.Object({
        externalEventId: Type.String({ examples: [null] }),
        subscriberState: Type.String({ examples: [null] }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({ externalAccountId: Type.Optional(Type.String({ examples: [null] })) }),
    ),
    tbValidator('json', BatchInputMarketingEventEmailSubscriberSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/marketing/marketing-events/2026-09/batch/archive',
    tbValidator('json', BatchInputMarketingEventPublicObjectIdDeleteRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/marketing/marketing-events/2026-09/batch/update',
    tbValidator('json', BatchInputMarketingEventPublicUpdateRequestFullV2Schema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/marketing/marketing-events/2026-09/events',
    tbValidator('json', MarketingEventCreateRequestParamsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/marketing/marketing-events/2026-09/events/delete',
    tbValidator('json', BatchInputMarketingEventExternalUniqueIdentifierSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/marketing/marketing-events/2026-09/events/search',
    tbValidator('query', Type.Object({ q: Type.String({ examples: [null] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/marketing/marketing-events/2026-09/events/upsert',
    tbValidator('json', BatchInputMarketingEventCreateRequestParamsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/marketing/marketing-events/2026-09/events/:externalEventId',
    tbValidator('param', Type.Object({ externalEventId: Type.String({ examples: [null] }) })),
    tbValidator('query', Type.Object({ externalAccountId: Type.String({ examples: [null] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/marketing/marketing-events/2026-09/events/:externalEventId',
    tbValidator('param', Type.Object({ externalEventId: Type.String({ examples: [null] }) })),
    tbValidator('json', MarketingEventCreateRequestParamsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/marketing/marketing-events/2026-09/events/:externalEventId',
    tbValidator('param', Type.Object({ externalEventId: Type.String({ examples: [null] }) })),
    tbValidator('query', Type.Object({ externalAccountId: Type.String({ examples: [null] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/marketing/marketing-events/2026-09/events/:externalEventId',
    tbValidator('param', Type.Object({ externalEventId: Type.String({ examples: [null] }) })),
    tbValidator('query', Type.Object({ externalAccountId: Type.String({ examples: [null] }) })),
    tbValidator('json', MarketingEventUpdateRequestParamsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/marketing/marketing-events/2026-09/events/:externalEventId/cancel',
    tbValidator('param', Type.Object({ externalEventId: Type.String({ examples: [null] }) })),
    tbValidator('query', Type.Object({ externalAccountId: Type.String({ examples: [null] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/marketing/marketing-events/2026-09/events/:externalEventId/complete',
    tbValidator('param', Type.Object({ externalEventId: Type.String({ examples: [null] }) })),
    tbValidator('query', Type.Object({ externalAccountId: Type.String({ examples: [null] }) })),
    tbValidator('json', MarketingEventCompleteRequestParamsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/marketing/marketing-events/2026-09/events/:externalEventId/:subscriberState/email-upsert',
    tbValidator(
      'param',
      Type.Object({
        externalEventId: Type.String({ examples: [null] }),
        subscriberState: Type.String({ examples: [null] }),
      }),
    ),
    tbValidator('query', Type.Object({ externalAccountId: Type.String({ examples: [null] }) })),
    tbValidator('json', BatchInputMarketingEventEmailSubscriberSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/marketing/marketing-events/2026-09/events/:externalEventId/:subscriberState/upsert',
    tbValidator(
      'param',
      Type.Object({
        externalEventId: Type.String({ examples: [null] }),
        subscriberState: Type.String({ examples: [null] }),
      }),
    ),
    tbValidator('query', Type.Object({ externalAccountId: Type.String({ examples: [null] }) })),
    tbValidator('json', BatchInputMarketingEventSubscriberSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/marketing/marketing-events/2026-09/participations/contacts/:contactIdentifier/breakdown',
    tbValidator('param', Type.Object({ contactIdentifier: Type.String({ examples: [null] }) })),
    tbValidator(
      'query',
      Type.Object({
        after: Type.Optional(Type.String({ examples: [null] })),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        state: Type.Optional(Type.String({ examples: [null] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/marketing/marketing-events/2026-09/participations/:externalAccountId/:externalEventId',
    tbValidator(
      'param',
      Type.Object({
        externalAccountId: Type.String({ examples: [null] }),
        externalEventId: Type.String({ examples: [null] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/marketing/marketing-events/2026-09/participations/:externalAccountId/:externalEventId/breakdown',
    tbValidator(
      'param',
      Type.Object({
        externalAccountId: Type.String({ examples: [null] }),
        externalEventId: Type.String({ examples: [null] }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        after: Type.Optional(Type.String({ examples: [null] })),
        contactIdentifier: Type.Optional(Type.String({ examples: [null] })),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        state: Type.Optional(Type.String({ examples: [null] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/marketing/marketing-events/2026-09/participations/:marketingEventId',
    tbValidator(
      'param',
      Type.Object({
        marketingEventId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/marketing/marketing-events/2026-09/participations/:marketingEventId/breakdown',
    tbValidator(
      'param',
      Type.Object({
        marketingEventId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        after: Type.Optional(Type.String({ examples: [null] })),
        contactIdentifier: Type.Optional(Type.String({ examples: [null] })),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        state: Type.Optional(Type.String({ examples: [null] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/marketing/marketing-events/2026-09/:appId/settings',
    tbValidator(
      'param',
      Type.Object({
        appId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/marketing/marketing-events/2026-09/:appId/settings',
    tbValidator(
      'param',
      Type.Object({
        appId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('json', EventDetailSettingsUrlSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/marketing/marketing-events/2026-09/:externalEventId/identifiers',
    tbValidator('param', Type.Object({ externalEventId: Type.String({ examples: [null] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/marketing/marketing-events/2026-09/:objectId',
    tbValidator('param', Type.Object({ objectId: Type.String({ examples: [null] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/marketing/marketing-events/2026-09/:objectId',
    tbValidator('param', Type.Object({ objectId: Type.String({ examples: [null] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/marketing/marketing-events/2026-09/:objectId',
    tbValidator('param', Type.Object({ objectId: Type.String({ examples: [null] }) })),
    tbValidator('json', MarketingEventPublicUpdateRequestV2Schema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/marketing/marketing-events/2026-09/:objectId/attendance/:subscriberState/create',
    tbValidator(
      'param',
      Type.Object({
        objectId: Type.String({ examples: [null] }),
        subscriberState: Type.String({ examples: [null] }),
      }),
    ),
    tbValidator('json', BatchInputMarketingEventSubscriberSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/marketing/marketing-events/2026-09/:objectId/attendance/:subscriberState/email-create',
    tbValidator(
      'param',
      Type.Object({
        objectId: Type.String({ examples: [null] }),
        subscriberState: Type.String({ examples: [null] }),
      }),
    ),
    tbValidator('json', BatchInputMarketingEventEmailSubscriberSchema),
    (c) => { throw new Error('Not implemented') },
  )
