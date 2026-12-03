import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import {
  EventsPaginatedSchema,
  EventInputSchema,
  EventCreatedSchema,
  EventBatchInputSchema,
  EventsCreatedSchema,
  EventEstimateFeesInputSchema,
  FeesSchema,
  EventEstimateInstantFeesInputSchema,
  FeesEstimateSchema,
  EventBatchEstimateInstantFeesInputSchema,
  EventSchema,
  UnauthorizedResponse,
  ForbiddenResponse,
  BadRequestResponse,
  UnprocessableEntityResponse,
  NotFoundResponse,
} from '../components'

export const eventsHandler = new Hono()
  .get(
    '/events',
    describeRoute({
      tags: ['events'],
      summary: 'List all events',
      description: 'This endpoint is used for retrieving all events.',
      operationId: 'findAllEvents',
      responses: {
        '200': {
          description: 'Events',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(EventsPaginatedSchema)),
            },
          },
        },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '422': UnprocessableEntityResponse,
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt())
              .annotate({ jsonSchemaExamples: [1] }),
          ),
          per_page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt())
              .annotate({ jsonSchemaExamples: [20] }),
          ),
          external_subscription_id: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'],
            }),
          ),
          code: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['event-123'] })),
          timestamp_from_started_at: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            )
              .pipe(
                Schema.decodeTo(
                  Schema.Boolean,
                  SchemaTransformation.transform({
                    decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                    encode: (output) => (output ? 'true' : 'false'),
                  }),
                ),
              )
              .annotate({ jsonSchemaExamples: [true] }),
          ),
          timestamp_from: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ jsonSchemaExamples: ['2022-08-08T00:00:00Z'] }),
          ),
          timestamp_to: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ jsonSchemaExamples: ['2022-08-08T00:00:00Z'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/events',
    describeRoute({
      tags: ['events'],
      summary: 'Send a usage event',
      description:
        'This endpoint is used for transmitting a usage measurement event to a subscription.',
      operationId: 'createEvent',
      responses: {
        '200': {
          description: 'Event',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(EventCreatedSchema)) },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '422': UnprocessableEntityResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(EventInputSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/events/batch',
    describeRoute({
      tags: ['events'],
      summary: 'Batch multiple events',
      description:
        'This endpoint can be used to send a batch of usage records. Each request must include at least one event and may include up to 100 events.',
      operationId: 'createBatchEvents',
      responses: {
        '200': {
          description: 'Event received',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(EventsCreatedSchema)),
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '422': UnprocessableEntityResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(EventBatchInputSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/events/estimate_fees',
    describeRoute({
      tags: ['events'],
      summary: 'Estimate fees for a pay in advance charge',
      description:
        'Estimate the fees that would be created after reception of an event for a billable metric attached to one or multiple pay in advance charges',
      operationId: 'eventEstimateFees',
      responses: {
        '200': {
          description: 'Fees estimate',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(FeesSchema)) },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '422': UnprocessableEntityResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(EventEstimateFeesInputSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/events/estimate_instant_fees',
    describeRoute({
      tags: ['events'],
      summary: 'Estimate instant fees for a pay in advance charge',
      description:
        'Estimate the fees that would be created after reception of an event for a billable metric attached to one or multiple pay in advance standard or percentage charges',
      operationId: 'eventEstimateInstantFees',
      responses: {
        '200': {
          description: 'Fees estimate',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(FeesEstimateSchema)) },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '422': UnprocessableEntityResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(EventEstimateInstantFeesInputSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/events/batch_estimate_instant_fees',
    describeRoute({
      tags: ['events'],
      summary: 'Batch estimate instant fees for a pay in advance charge',
      description:
        'Estimate the fees that would be created after reception of an event for a billable metric attached to one or multiple pay in advance standard or percentage charges',
      operationId: 'eventBatchEstimateInstantFees',
      responses: {
        '200': {
          description: 'Fees estimate',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(FeesEstimateSchema)) },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '422': UnprocessableEntityResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(EventBatchEstimateInstantFeesInputSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/events/:transaction_id',
    describeRoute({
      tags: ['events'],
      summary: 'Retrieve a specific event',
      description:
        'This endpoint is used for retrieving a specific usage measurement event that has been sent to a subscription.\n\nNote that transaction_id is unique per external_subscription_id so multiple subscriptions can share the same transaction_id. This endpoint will only return the first event found with the given transaction_id.\n\nWARNING: If your Lago organization is configured to use the ClickHouse-based event pipeline, multiple events can share the same `transaction_id` (with different timestamps). This endpoint will only return the first event found.\n',
      operationId: 'findEvent',
      responses: {
        '200': {
          description: 'Event',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(EventSchema)) },
          },
        },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          transaction_id: Schema.String.annotate({
            jsonSchemaExamples: ['transaction_1234567890'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
