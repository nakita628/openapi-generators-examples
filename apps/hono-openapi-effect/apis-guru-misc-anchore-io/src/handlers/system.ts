import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  AnchoreErrorCodeSchema,
  ApiErrorResponseSchema,
  FeedMetadataSchema,
  FeedSyncResultsSchema,
  GateSpecSchema,
  ServiceListSchema,
  SystemStatusResponseSchema,
} from '../components'

export const systemHandler = new Hono()
  .get(
    '/system',
    describeRoute({
      description: 'Get the system status including queue lengths',
      operationId: 'get_service_detail',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SystemStatusResponseSchema)),
            },
          },
          description: 'Status listing',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ApiErrorResponseSchema)),
            },
          },
          description: 'Internal error',
        },
      },
      summary: 'System status',
      tags: ['System'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/system/error_codes',
    describeRoute({
      description: 'Describe anchore engine error codes.',
      operationId: 'describe_error_codes',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Array(AnchoreErrorCodeSchema).annotate({
                    description: 'List of Error Code Descriptions',
                  }),
                ),
              ),
            },
          },
          description: 'Error Codes Description',
        },
      },
      summary: 'Describe anchore engine error codes.',
      tags: ['System'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/system/feeds',
    describeRoute({
      description:
        'Return a list of feed and their groups along with update and record count information. This data reflects the state of the policy engine, not the upstream feed service itself.',
      operationId: 'get_system_feeds',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(FeedMetadataSchema))),
            },
          },
          description: 'success',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ApiErrorResponseSchema)),
            },
          },
          description: 'Internal Error',
        },
      },
      summary: 'list feeds operations and information',
      tags: ['System'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/system/feeds',
    describeRoute({
      description:
        'Execute a synchronous feed sync operation. The response will block until complete, then return the result summary.',
      operationId: 'post_system_feeds',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(FeedSyncResultsSchema)),
            },
          },
          description: 'Feeds operation success',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ApiErrorResponseSchema)),
            },
          },
          description: 'Internal Error',
        },
      },
      summary: 'trigger feeds operations',
      tags: ['System'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          flush: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          sync: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/system/feeds/:feed',
    describeRoute({
      description: 'Disable the feed so that it does not sync on subsequent sync operations',
      operationId: 'toggle_feed_enabled',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(FeedMetadataSchema)) },
          },
          description: 'FeedInfo',
        },
        '400': { description: 'Bad request, fix and resend' },
        '500': { description: 'Internal server error processing the request. Retry expected' },
      },
      tags: ['System'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ feed: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          enabled: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          ).pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/system/feeds/:feed',
    describeRoute({
      description: 'Delete the groups and data for the feed and disable the feed itself',
      operationId: 'delete_feed',
      responses: {
        '200': { description: 'Successfully deleted' },
        '404': { description: 'Not found' },
        '500': { description: 'Internal server error processing the request. Retry expected' },
      },
      tags: ['System'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ feed: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/system/feeds/:feed/:group',
    describeRoute({
      description: 'Disable a specific group within a feed to not sync',
      operationId: 'toggle_group_enabled',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(FeedMetadataSchema))),
            },
          },
          description: 'FeedInfo listing',
        },
        '400': { description: 'Bad request, fix and resend' },
        '500': { description: 'Internal server error processing the request. Retry expected' },
      },
      tags: ['System'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ feed: Schema.String, group: Schema.String })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          enabled: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          ).pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/system/feeds/:feed/:group',
    describeRoute({
      description: 'Delete the group data and disable the group itself',
      operationId: 'delete_feed_group',
      responses: {
        '200': { description: 'Successfully deleted' },
        '404': { description: 'Not found' },
        '500': { description: 'Internal server error processing the request. Retry expected' },
      },
      tags: ['System'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ feed: Schema.String, group: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/system/policy_spec',
    describeRoute({
      description: 'Get the policy language spec for this service',
      operationId: 'describe_policy',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Array(GateSpecSchema).annotate({
                    description: 'List of Gate specifications',
                  }),
                ),
              ),
            },
          },
          description: 'Policy Language Description',
        },
      },
      summary: 'Describe the policy language spec implemented by this service.',
      tags: ['System'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/system/services',
    describeRoute({
      operationId: 'list_services',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ServiceListSchema)) },
          },
          description: 'Service listing',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ApiErrorResponseSchema)),
            },
          },
          description: 'Internal Error',
        },
      },
      summary: 'List system services',
      tags: ['System'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/system/services/:servicename',
    describeRoute({
      operationId: 'get_services_by_name',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ServiceListSchema)) },
          },
          description: 'Service Info',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ApiErrorResponseSchema)),
            },
          },
          description: 'Internal Error',
        },
      },
      summary: 'Get a service configuration and state',
      tags: ['System'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ servicename: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/system/services/:servicename/:hostid',
    describeRoute({
      operationId: 'get_services_by_name_and_host',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ServiceListSchema)) },
          },
          description: 'Listing of registered services',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ApiErrorResponseSchema)),
            },
          },
          description: 'Internal error',
        },
      },
      summary: 'Get service config for a specific host',
      tags: ['System'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ servicename: Schema.String, hostid: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/system/services/:servicename/:hostid',
    describeRoute({
      operationId: 'delete_service',
      responses: {
        '200': { description: 'Delete success' },
        '500': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ApiErrorResponseSchema)),
            },
          },
          description: 'Internal error',
        },
      },
      summary: 'Delete the service config',
      tags: ['System'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ servicename: Schema.String, hostid: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/system/webhooks/:webhook_type/test',
    describeRoute({
      description:
        'Loads the Webhook configuration for webhook_type, and sends the notification out as a test',
      operationId: 'test_webhook',
      responses: {
        '200': {
          description:
            'The Webhook was sent successfully. Schemas may be found under Models (PolicyEvalNotification, TagUpdateNotification, VulnUpdateNotification, AnalysisUpdateNotification)',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ApiErrorResponseSchema)),
            },
          },
          description: 'The Webhook failed to send due to misconfiguration',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ApiErrorResponseSchema)),
            },
          },
          description: 'The Webhook failed to send due to an Internal Error',
        },
      },
      summary: 'Adds the capabilities to test a webhook delivery for the given notification type',
      tags: ['System'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ webhook_type: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          notification_type: Schema.Literals([
            'tag_update',
            'analysis_update',
            'vuln_update',
            'policy_eval',
          ]).pipe(Schema.withDecodingDefaultType(Effect.succeed('tag_update'))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
