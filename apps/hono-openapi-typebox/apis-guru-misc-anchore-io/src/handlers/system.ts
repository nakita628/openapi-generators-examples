import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  AnchoreErrorCodeSchema,
  ApiErrorResponseSchema,
  FeedMetadataSchema,
  FeedSyncResultsSchema,
  GateSpecSchema,
  ServiceListSchema,
  SystemStatusResponseSchema,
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
              schema: resolver(toStandardSchemaV1(SystemStatusResponseSchema)),
            },
          },
          description: 'Status listing',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorResponseSchema)) },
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
                toStandardSchemaV1(
                  Type.Array(AnchoreErrorCodeSchema, {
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
              schema: resolver(toStandardSchemaV1(Type.Array(FeedMetadataSchema))),
            },
          },
          description: 'success',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorResponseSchema)) },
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
            'application/json': { schema: resolver(toStandardSchemaV1(FeedSyncResultsSchema)) },
          },
          description: 'Feeds operation success',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorResponseSchema)) },
          },
          description: 'Internal Error',
        },
      },
      summary: 'trigger feeds operations',
      tags: ['System'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          flush: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          sync: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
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
            'application/json': { schema: resolver(toStandardSchemaV1(FeedMetadataSchema)) },
          },
          description: 'FeedInfo',
        },
        '400': { description: 'Bad request, fix and resend' },
        '500': { description: 'Internal server error processing the request. Retry expected' },
      },
      tags: ['System'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ feed: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          enabled: Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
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
    validator('param', toStandardSchemaV1(Type.Object({ feed: Type.String() }))),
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
              schema: resolver(toStandardSchemaV1(Type.Array(FeedMetadataSchema))),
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
      toStandardSchemaV1(Type.Object({ feed: Type.String(), group: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          enabled: Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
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
      toStandardSchemaV1(Type.Object({ feed: Type.String(), group: Type.String() })),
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
                toStandardSchemaV1(
                  Type.Array(GateSpecSchema, { description: 'List of Gate specifications' }),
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
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceListSchema)) },
          },
          description: 'Service listing',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorResponseSchema)) },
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
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceListSchema)) },
          },
          description: 'Service Info',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorResponseSchema)) },
          },
          description: 'Internal Error',
        },
      },
      summary: 'Get a service configuration and state',
      tags: ['System'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ servicename: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/system/services/:servicename/:hostid',
    describeRoute({
      operationId: 'get_services_by_name_and_host',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceListSchema)) },
          },
          description: 'Listing of registered services',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorResponseSchema)) },
          },
          description: 'Internal error',
        },
      },
      summary: 'Get service config for a specific host',
      tags: ['System'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ servicename: Type.String(), hostid: Type.String() })),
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
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorResponseSchema)) },
          },
          description: 'Internal error',
        },
      },
      summary: 'Delete the service config',
      tags: ['System'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ servicename: Type.String(), hostid: Type.String() })),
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
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorResponseSchema)) },
          },
          description: 'The Webhook failed to send due to misconfiguration',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorResponseSchema)) },
          },
          description: 'The Webhook failed to send due to an Internal Error',
        },
      },
      summary: 'Adds the capabilities to test a webhook delivery for the given notification type',
      tags: ['System'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ webhook_type: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          notification_type: Type.Optional(
            Type.Union(
              [
                Type.Literal('tag_update'),
                Type.Literal('analysis_update'),
                Type.Literal('vuln_update'),
                Type.Literal('policy_eval'),
              ],
              { default: 'tag_update' },
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
