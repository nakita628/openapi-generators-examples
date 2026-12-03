import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  TypesAcknowledgedResponseBaseSchema,
  TypesDurationSchema,
  TypesErrorResponseBaseSchema,
  StreamsTypesStreamTypeSchema,
  StreamsStatusStreamStatusSchema,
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

export const streamsHandler = new Hono()
  .post(
    '/_streams/:name/_disable',
    describeRoute({
      tags: ['streams'],
      summary: 'Disable a named stream',
      description:
        'Turn off the named stream feature for this cluster.\n\n## Required authorization\n\n* Cluster privileges: `manage`\n',
      operationId: 'streams-logs-disable',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TypesAcknowledgedResponseBaseSchema)),
              examples: {
                PostStreamsLogsDisableResponseExample1: {
                  summary: 'Disable logs.otel streams',
                  description:
                    'A successful response from `POST _streams/logs.otel/_disable` endpoint\n',
                  value: '{\n  "acknowledged": true\n}',
                },
              },
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ name: StreamsTypesStreamTypeSchema }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          master_timeout: Type.Optional(Type.Intersect([TypesDurationSchema], { default: '30s' })),
          timeout: Type.Optional(Type.Intersect([TypesDurationSchema], { default: '30s' })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_streams/:name/_enable',
    describeRoute({
      tags: ['streams'],
      summary: 'Enable a named stream',
      description:
        'Turn on the named stream feature for this cluster.\n\nNOTE: To protect existing data, this feature can be turned on only if the cluster does not have\nexisting indices or data streams that match the pattern `<name>|<name>.*` for the enabled stream\ntype name. If those indices or data streams exist, a `409 - Conflict` response and error is\nreturned.\n\n## Required authorization\n\n* Cluster privileges: `manage`\n',
      operationId: 'streams-logs-enable',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TypesAcknowledgedResponseBaseSchema)),
              examples: {
                PostStreamsEnableResponseExample1: {
                  summary: 'Enable logs streams',
                  description:
                    'A successful response from `POST _streams/logs.otel/_enable` endpoint\n',
                  value: '{\n  "acknowledged": true\n}',
                },
              },
            },
          },
        },
        '409': {
          description:
            '\nAn index named `logs.otel`, or starting with `logs.otel.`, already exists.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TypesErrorResponseBaseSchema)),
              examples: {
                PostStreamsEnableResponseExample2: {
                  summary: 'Enable logs streams - Failure due to conflicting index',
                  description:
                    'An error response from the `POST _streams/logs.otel/_enable` endpoint caused by attempting to enable logs.otel streams when an existing index with the name `logs.otel` already exists\n',
                  value:
                    '{\n  "error": {\n    "root_cause": [\n      {\n        "type": "status_exception",\n        "reason": "Cannot enable logs.otel streams: indices named \'logs.otel\' or starting with \'logs.otel.\' already exist."\n      }\n    ],\n    "type": "status_exception",\n    "reason": "Cannot enable logs streams: indices named \'logs.otel\' or starting with \'logs.otel.\' already exist."\n  },\n  "status": 409\n}',
                },
              },
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ name: StreamsTypesStreamTypeSchema }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          master_timeout: Type.Optional(Type.Intersect([TypesDurationSchema], { default: '30s' })),
          timeout: Type.Optional(Type.Intersect([TypesDurationSchema], { default: '30s' })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_streams/status',
    describeRoute({
      tags: ['streams'],
      summary: 'Get the status of streams',
      description:
        'Get the current status for all types of streams.\n\n## Required authorization\n\n* Cluster privileges: `monitor`\n',
      operationId: 'streams-status',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    logs: StreamsStatusStreamStatusSchema,
                    'logs.otel': StreamsStatusStreamStatusSchema,
                    'logs.ecs': StreamsStatusStreamStatusSchema,
                  }),
                ),
              ),
              examples: {
                GetStreamsStatusResponseExample1: {
                  summary:
                    'Get Streams Status A successful response from `GET _streams/status` that outlines the current state of all wired streams in the cluster.',
                  value:
                    '{\n  "logs": {\n    "enabled": false\n  }\n  "logs.ecs": {\n    "enabled": true\n  }\n  "logs.otel": {\n    "enabled": true\n  }\n}',
                },
              },
            },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          master_timeout: Type.Optional(Type.Intersect([TypesDurationSchema], { default: '30s' })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
