import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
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

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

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
            'application/json': { schema: resolver(toStandardSchemaV1(EventsPaginatedSchema)) },
          },
        },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '422': UnprocessableEntityResponse,
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          page: Type.Optional(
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
          per_page: Type.Optional(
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
          external_subscription_id: Type.Optional(
            Type.String({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
          ),
          code: Type.Optional(Type.String({ examples: ['event-123'] })),
          timestamp_from_started_at: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          timestamp_from: Type.Optional(
            Type.String({ format: 'date-time', examples: ['2022-08-08T00:00:00Z'] }),
          ),
          timestamp_to: Type.Optional(
            Type.String({ format: 'date-time', examples: ['2022-08-08T00:00:00Z'] }),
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
            'application/json': { schema: resolver(toStandardSchemaV1(EventCreatedSchema)) },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '422': UnprocessableEntityResponse,
      },
    }),
    validator('json', toStandardSchemaV1(EventInputSchema)),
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
            'application/json': { schema: resolver(toStandardSchemaV1(EventsCreatedSchema)) },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '422': UnprocessableEntityResponse,
      },
    }),
    validator('json', toStandardSchemaV1(EventBatchInputSchema)),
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(FeesSchema)) } },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '422': UnprocessableEntityResponse,
      },
    }),
    validator('json', toStandardSchemaV1(EventEstimateFeesInputSchema)),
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
            'application/json': { schema: resolver(toStandardSchemaV1(FeesEstimateSchema)) },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '422': UnprocessableEntityResponse,
      },
    }),
    validator('json', toStandardSchemaV1(EventEstimateInstantFeesInputSchema)),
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
            'application/json': { schema: resolver(toStandardSchemaV1(FeesEstimateSchema)) },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '422': UnprocessableEntityResponse,
      },
    }),
    validator('json', toStandardSchemaV1(EventBatchEstimateInstantFeesInputSchema)),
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(EventSchema)) } },
        },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ transaction_id: Type.String({ examples: ['transaction_1234567890'] }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
