import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import {
  BatchedBehavioralEventHttpCompletionRequestSchema,
  CollectionResponseWithTotalExternalBehavioralEventTypeDefinitionSchema,
  ExternalBehavioralEventPropertyCreateSchema,
  ExternalBehavioralEventPropertyDefinitionPatchSchema,
  ExternalBehavioralEventTypeDefinitionSchema,
  ExternalBehavioralEventTypeDefinitionEggSchema,
  ExternalBehavioralEventTypeDefinitionPatchSchema,
  PropertySchema,
  ErrorResponse,
} from '../components'

export const eventsHandler = new Hono()
  .get(
    '/events/2026-09/event-definitions',
    describeRoute({
      tags: ['Basic'],
      summary: 'List event definitions',
      description:
        'Retrieve a list of event definitions available in your HubSpot account. This endpoint allows you to search and filter event definitions based on various criteria, such as search strings and pagination options. It is useful for managing and understanding the different event types that are tracked within your account.',
      operationId: 'get-/events/2026-09/event-definitions',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  CollectionResponseWithTotalExternalBehavioralEventTypeDefinitionSchema,
                ),
              ),
              example: null,
            },
          },
        },
        default: ErrorResponse,
      },
      security: [{ oauth2: ['behavioral_events.event_definitions.read_write'] }],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          after: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [null] })),
          includeProperties: Schema.optionalKey(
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
              .annotate({ jsonSchemaExamples: [null] }),
          ),
          limit: Schema.optionalKey(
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
              .check(Schema.isInt32())
              .annotate({ jsonSchemaExamples: [null] }),
          ),
          searchString: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [null] })),
          sortOrder: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [null] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/events/2026-09/event-definitions',
    describeRoute({
      tags: ['Basic'],
      summary: 'Create',
      description:
        'Create a new behavioral event definition in your HubSpot account. This endpoint allows you to define the structure and properties of a new behavioral event, which can then be used to track specific user actions or behaviors. The request body must include the necessary event details and property definitions.',
      operationId: 'post-/events/2026-09/event-definitions',
      responses: {
        '201': {
          description: 'successful operation',
          headers: {
            Location: {
              description: 'URL of the newly created resource',
              style: 'simple',
              explode: false,
              schema: { type: 'string', example: null },
            },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(ExternalBehavioralEventTypeDefinitionSchema),
              ),
              example: null,
            },
          },
        },
        default: ErrorResponse,
      },
      security: [{ oauth2: ['behavioral_events.event_definitions.read_write'] }],
    }),
    validator('json', Schema.toStandardSchemaV1(ExternalBehavioralEventTypeDefinitionEggSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/events/2026-09/event-definitions/:eventName',
    describeRoute({
      tags: ['Basic'],
      summary: 'Retrieve event definition',
      description:
        'Retrieve the definition of a specific behavioral event in your HubSpot account by providing the event name. This endpoint returns detailed information about the event type, including its properties and associations.',
      operationId: 'get-/events/2026-09/event-definitions/{eventName}',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(ExternalBehavioralEventTypeDefinitionSchema),
              ),
              example: null,
            },
          },
        },
        default: ErrorResponse,
      },
      security: [{ oauth2: ['behavioral_events.event_definitions.read_write'] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ eventName: Schema.String.annotate({ jsonSchemaExamples: [null] }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/events/2026-09/event-definitions/:eventName',
    describeRoute({
      tags: ['Basic'],
      summary: 'Delete',
      description:
        "Delete a specific event definition in your HubSpot account using the event's unique name. This operation is useful for removing outdated or incorrect event definitions that are no longer needed.",
      operationId: 'delete-/events/2026-09/event-definitions/{eventName}',
      responses: { '204': { description: 'No content', content: {} }, default: ErrorResponse },
      security: [{ oauth2: ['behavioral_events.event_definitions.read_write'] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ eventName: Schema.String.annotate({ jsonSchemaExamples: [null] }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/events/2026-09/event-definitions/:eventName',
    describeRoute({
      tags: ['Basic'],
      summary: 'Update event definition',
      description:
        'Update the definition of a specific behavioral event in your HubSpot account. This operation allows you to modify the properties and templates associated with the event. The eventName path parameter identifies the event to be updated.',
      operationId: 'patch-/events/2026-09/event-definitions/{eventName}',
      responses: {
        '201': {
          description: 'successful operation',
          headers: {
            Location: {
              description: 'URL of the newly created resource',
              style: 'simple',
              explode: false,
              schema: { type: 'string', example: null },
            },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(ExternalBehavioralEventTypeDefinitionSchema),
              ),
              example: null,
            },
          },
        },
        default: ErrorResponse,
      },
      security: [{ oauth2: ['behavioral_events.event_definitions.read_write'] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ eventName: Schema.String.annotate({ jsonSchemaExamples: [null] }) }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(ExternalBehavioralEventTypeDefinitionPatchSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/events/2026-09/event-definitions/:eventName/property',
    describeRoute({
      tags: ['Advanced'],
      summary: 'Create Property',
      description:
        'Create a new property for a specified event definition in your HubSpot account. This endpoint allows you to define custom properties associated with a particular event, enhancing the tracking and analysis of behavioral events. The request must include a JSON body with the necessary property details.',
      operationId: 'post-/events/2026-09/event-definitions/{eventName}/property',
      responses: {
        '201': {
          description: 'successful operation',
          headers: {
            Location: {
              description: 'URL of the newly created resource',
              style: 'simple',
              explode: false,
              schema: { type: 'string', example: null },
            },
          },
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PropertySchema)),
              example: null,
            },
          },
        },
        default: ErrorResponse,
      },
      security: [{ oauth2: ['behavioral_events.event_definitions.read_write'] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ eventName: Schema.String.annotate({ jsonSchemaExamples: [null] }) }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(ExternalBehavioralEventPropertyCreateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/events/2026-09/event-definitions/:eventName/property/:propertyName',
    describeRoute({
      tags: ['Basic'],
      summary: 'Delete property',
      description:
        'Delete a specific property from an event definition in your HubSpot account. This operation is useful when you need to remove obsolete or incorrect properties from an event definition. Ensure that the event and property names are accurately specified to avoid unintended deletions.',
      operationId: 'delete-/events/2026-09/event-definitions/{eventName}/property/{propertyName}',
      responses: { '204': { description: 'No content', content: {} }, default: ErrorResponse },
      security: [{ oauth2: ['behavioral_events.event_definitions.read_write'] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          eventName: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          propertyName: Schema.String.annotate({ jsonSchemaExamples: [null] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/events/2026-09/event-definitions/:eventName/property/:propertyName',
    describeRoute({
      tags: ['Basic'],
      summary: 'Update property',
      description:
        'Update a specific property of a behavioral event definition in your HubSpot account. This operation allows you to modify the details of an existing property associated with a given event. Use this endpoint to keep your event properties up-to-date with the latest information.',
      operationId: 'patch-/events/2026-09/event-definitions/{eventName}/property/{propertyName}',
      responses: {
        '201': {
          description: 'successful operation',
          headers: {
            Location: {
              description: 'URL of the newly created resource',
              style: 'simple',
              explode: false,
              schema: { type: 'string', example: null },
            },
          },
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PropertySchema)),
              example: null,
            },
          },
        },
        default: ErrorResponse,
      },
      security: [{ oauth2: ['behavioral_events.event_definitions.read_write'] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          eventName: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          propertyName: Schema.String.annotate({ jsonSchemaExamples: [null] }),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(ExternalBehavioralEventPropertyDefinitionPatchSchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/events/2026-09/send/batch',
    describeRoute({
      tags: ['Batch'],
      summary: 'Batch send events',
      description:
        'Send a batch of behavioral events to the HubSpot API. This endpoint is useful for efficiently processing multiple events in a single request, reducing the number of API calls needed. It is particularly beneficial for applications that need to send a high volume of events quickly. Note that this endpoint is exempt from daily and ten-secondly rate limits.',
      operationId: 'post-/events/2026-09/send/batch_/events/v3/send/batch',
      responses: { '204': { description: 'No content', content: {} }, default: ErrorResponse },
      security: [{ oauth2: ['analytics.behavioral_events.send'] }],
    }),
    validator('json', Schema.toStandardSchemaV1(BatchedBehavioralEventHttpCompletionRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
