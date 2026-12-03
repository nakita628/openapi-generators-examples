import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          after: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [null] })),
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(10)))
            .annotate({ jsonSchemaExamples: [null] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/marketing/marketing-events/2026-09/associations/:externalAccountId/:externalEventId/lists',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          externalAccountId: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          externalEventId: Schema.String.annotate({ jsonSchemaExamples: [null] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/marketing/marketing-events/2026-09/associations/:externalAccountId/:externalEventId/lists/:listId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          externalAccountId: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          externalEventId: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          listId: Schema.String.annotate({ jsonSchemaExamples: [null] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/marketing/marketing-events/2026-09/associations/:externalAccountId/:externalEventId/lists/:listId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          externalAccountId: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          externalEventId: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          listId: Schema.String.annotate({ jsonSchemaExamples: [null] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/marketing/marketing-events/2026-09/associations/:marketingEventId/lists',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ marketingEventId: Schema.String.annotate({ jsonSchemaExamples: [null] }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/marketing/marketing-events/2026-09/associations/:marketingEventId/lists/:listId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          listId: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          marketingEventId: Schema.String.annotate({ jsonSchemaExamples: [null] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/marketing/marketing-events/2026-09/associations/:marketingEventId/lists/:listId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          listId: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          marketingEventId: Schema.String.annotate({ jsonSchemaExamples: [null] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/marketing/marketing-events/2026-09/attendance/:externalEventId/:subscriberState/create',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          externalEventId: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          subscriberState: Schema.String.annotate({ jsonSchemaExamples: [null] }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          externalAccountId: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: [null] }),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(BatchInputMarketingEventSubscriberSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/marketing/marketing-events/2026-09/attendance/:externalEventId/:subscriberState/email-create',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          externalEventId: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          subscriberState: Schema.String.annotate({ jsonSchemaExamples: [null] }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          externalAccountId: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: [null] }),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(BatchInputMarketingEventEmailSubscriberSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/marketing/marketing-events/2026-09/batch/archive',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(BatchInputMarketingEventPublicObjectIdDeleteRequestSchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/marketing/marketing-events/2026-09/batch/update',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(BatchInputMarketingEventPublicUpdateRequestFullV2Schema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/marketing/marketing-events/2026-09/events',
    sValidator('json', Schema.toStandardSchemaV1(MarketingEventCreateRequestParamsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/marketing/marketing-events/2026-09/events/delete',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(BatchInputMarketingEventExternalUniqueIdentifierSchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/marketing/marketing-events/2026-09/events/search',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ q: Schema.String.annotate({ jsonSchemaExamples: [null] }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/marketing/marketing-events/2026-09/events/upsert',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(BatchInputMarketingEventCreateRequestParamsSchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/marketing/marketing-events/2026-09/events/:externalEventId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ externalEventId: Schema.String.annotate({ jsonSchemaExamples: [null] }) }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          externalAccountId: Schema.String.annotate({ jsonSchemaExamples: [null] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/marketing/marketing-events/2026-09/events/:externalEventId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ externalEventId: Schema.String.annotate({ jsonSchemaExamples: [null] }) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(MarketingEventCreateRequestParamsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/marketing/marketing-events/2026-09/events/:externalEventId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ externalEventId: Schema.String.annotate({ jsonSchemaExamples: [null] }) }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          externalAccountId: Schema.String.annotate({ jsonSchemaExamples: [null] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/marketing/marketing-events/2026-09/events/:externalEventId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ externalEventId: Schema.String.annotate({ jsonSchemaExamples: [null] }) }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          externalAccountId: Schema.String.annotate({ jsonSchemaExamples: [null] }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(MarketingEventUpdateRequestParamsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/marketing/marketing-events/2026-09/events/:externalEventId/cancel',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ externalEventId: Schema.String.annotate({ jsonSchemaExamples: [null] }) }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          externalAccountId: Schema.String.annotate({ jsonSchemaExamples: [null] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/marketing/marketing-events/2026-09/events/:externalEventId/complete',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ externalEventId: Schema.String.annotate({ jsonSchemaExamples: [null] }) }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          externalAccountId: Schema.String.annotate({ jsonSchemaExamples: [null] }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(MarketingEventCompleteRequestParamsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/marketing/marketing-events/2026-09/events/:externalEventId/:subscriberState/email-upsert',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          externalEventId: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          subscriberState: Schema.String.annotate({ jsonSchemaExamples: [null] }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          externalAccountId: Schema.String.annotate({ jsonSchemaExamples: [null] }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(BatchInputMarketingEventEmailSubscriberSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/marketing/marketing-events/2026-09/events/:externalEventId/:subscriberState/upsert',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          externalEventId: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          subscriberState: Schema.String.annotate({ jsonSchemaExamples: [null] }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          externalAccountId: Schema.String.annotate({ jsonSchemaExamples: [null] }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(BatchInputMarketingEventSubscriberSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/marketing/marketing-events/2026-09/participations/contacts/:contactIdentifier/breakdown',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          contactIdentifier: Schema.String.annotate({ jsonSchemaExamples: [null] }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          after: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [null] })),
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(10)))
            .annotate({ jsonSchemaExamples: [null] }),
          state: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [null] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/marketing/marketing-events/2026-09/participations/:externalAccountId/:externalEventId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          externalAccountId: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          externalEventId: Schema.String.annotate({ jsonSchemaExamples: [null] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/marketing/marketing-events/2026-09/participations/:externalAccountId/:externalEventId/breakdown',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          externalAccountId: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          externalEventId: Schema.String.annotate({ jsonSchemaExamples: [null] }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          after: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [null] })),
          contactIdentifier: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: [null] }),
          ),
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(10)))
            .annotate({ jsonSchemaExamples: [null] }),
          state: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [null] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/marketing/marketing-events/2026-09/participations/:marketingEventId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          marketingEventId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ).annotate({ jsonSchemaExamples: [null] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/marketing/marketing-events/2026-09/participations/:marketingEventId/breakdown',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          marketingEventId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ).annotate({ jsonSchemaExamples: [null] }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          after: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [null] })),
          contactIdentifier: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: [null] }),
          ),
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(10)))
            .annotate({ jsonSchemaExamples: [null] }),
          state: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [null] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/marketing/marketing-events/2026-09/:appId/settings',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32())
            .annotate({ jsonSchemaExamples: [null] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/marketing/marketing-events/2026-09/:appId/settings',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32())
            .annotate({ jsonSchemaExamples: [null] }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(EventDetailSettingsUrlSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/marketing/marketing-events/2026-09/:externalEventId/identifiers',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ externalEventId: Schema.String.annotate({ jsonSchemaExamples: [null] }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/marketing/marketing-events/2026-09/:objectId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ objectId: Schema.String.annotate({ jsonSchemaExamples: [null] }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/marketing/marketing-events/2026-09/:objectId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ objectId: Schema.String.annotate({ jsonSchemaExamples: [null] }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/marketing/marketing-events/2026-09/:objectId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ objectId: Schema.String.annotate({ jsonSchemaExamples: [null] }) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(MarketingEventPublicUpdateRequestV2Schema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/marketing/marketing-events/2026-09/:objectId/attendance/:subscriberState/create',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          objectId: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          subscriberState: Schema.String.annotate({ jsonSchemaExamples: [null] }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(BatchInputMarketingEventSubscriberSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/marketing/marketing-events/2026-09/:objectId/attendance/:subscriberState/email-create',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          objectId: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          subscriberState: Schema.String.annotate({ jsonSchemaExamples: [null] }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(BatchInputMarketingEventEmailSubscriberSchema)),
    (c) => { throw new Error('Not implemented') },
  )
