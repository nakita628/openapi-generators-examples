import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  TypesAcknowledgedResponseBaseSchema,
  TypesErrorResponseBaseSchema,
  StreamsTypesStreamTypeSchema,
  StreamsStatusStreamStatusSchema,
} from '../components'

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
              schema: resolver(TypesAcknowledgedResponseBaseSchema),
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
    validator('param', z.object({ name: StreamsTypesStreamTypeSchema })),
    validator(
      'query',
      z.object({
        master_timeout: z
          .union([z.string(), z.literal('-1'), z.literal('0')])
          .meta({
            description:
              'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
            },
          })
          .default('30s')
          .exactOptional(),
        timeout: z
          .union([z.string(), z.literal('-1'), z.literal('0')])
          .meta({
            description:
              'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
            },
          })
          .default('30s')
          .exactOptional(),
      }),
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
              schema: resolver(TypesAcknowledgedResponseBaseSchema),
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
              schema: resolver(TypesErrorResponseBaseSchema),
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
    validator('param', z.object({ name: StreamsTypesStreamTypeSchema })),
    validator(
      'query',
      z.object({
        master_timeout: z
          .union([z.string(), z.literal('-1'), z.literal('0')])
          .meta({
            description:
              'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
            },
          })
          .default('30s')
          .exactOptional(),
        timeout: z
          .union([z.string(), z.literal('-1'), z.literal('0')])
          .meta({
            description:
              'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
            },
          })
          .default('30s')
          .exactOptional(),
      }),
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
                z.object({
                  logs: StreamsStatusStreamStatusSchema,
                  'logs.otel': StreamsStatusStreamStatusSchema,
                  'logs.ecs': StreamsStatusStreamStatusSchema,
                }),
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
      z.object({
        master_timeout: z
          .union([z.string(), z.literal('-1'), z.literal('0')])
          .meta({
            description:
              'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
            },
          })
          .default('30s')
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
