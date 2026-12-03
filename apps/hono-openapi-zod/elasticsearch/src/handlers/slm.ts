import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  TypesAcknowledgedResponseBaseSchema,
  TypesDurationSchema,
  TypesDurationValueUnitMillisSchema,
  TypesNameSchema,
  TypesLifecycleOperationModeSchema,
  SlmTypesConfigurationSchema,
  SlmTypesRetentionSchema,
  WatcherTypesCronExpressionSchema,
  SlmTypesSnapshotPolicyStatsSchema,
  SlmGetLifecycle200Response,
} from '../components'

export const slmHandler = new Hono()
  .get(
    '/_slm/policy/:policy_id',
    describeRoute({
      tags: ['slm'],
      summary: 'Get policy information',
      description:
        'Get snapshot lifecycle policy definitions and information about the latest snapshot attempts.\n\n## Required authorization\n\n* Cluster privileges: `manage_slm`\n',
      operationId: 'slm-get-lifecycle',
      responses: { '200': SlmGetLifecycle200Response },
    }),
    validator(
      'param',
      z.object({
        policy_id: z.union([
          TypesNameSchema,
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(TypesNameSchema),
          ),
        ]),
      }),
    ),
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
  .put(
    '/_slm/policy/:policy_id',
    describeRoute({
      tags: ['slm'],
      summary: 'Create or update a policy',
      description:
        'Create or update a snapshot lifecycle policy.\nIf the policy already exists, this request increments the policy version.\nOnly the latest version of a policy is stored.\n\n## Required authorization\n\n* Index privileges: `manage`\n* Cluster privileges: `manage_slm`\n',
      operationId: 'slm-put-lifecycle',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': { schema: resolver(TypesAcknowledgedResponseBaseSchema) },
          },
        },
      },
    }),
    validator('param', z.object({ policy_id: TypesNameSchema })),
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
    validator(
      'json',
      z.object({
        config: SlmTypesConfigurationSchema.meta({
          description: 'Configuration for each snapshot created by the policy.',
        }).exactOptional(),
        name: TypesNameSchema.meta({
          description:
            'Name automatically assigned to each snapshot created by the policy. Date math is supported. To prevent conflicting snapshot names, a UUID is automatically appended to each snapshot name.',
        }).exactOptional(),
        repository: z
          .string()
          .meta({
            description:
              'Repository used to store snapshots created by this policy. This repository must exist prior to the policy’s creation. You can create a repository using the snapshot repository API.',
          })
          .exactOptional(),
        retention: SlmTypesRetentionSchema.meta({
          description: 'Retention rules used to retain and delete snapshots created by the policy.',
        }).exactOptional(),
        schedule: WatcherTypesCronExpressionSchema.meta({
          description:
            'Periodic or absolute schedule at which the policy creates snapshots. SLM applies schedule changes immediately.',
        }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/_slm/policy/:policy_id',
    describeRoute({
      tags: ['slm'],
      summary: 'Delete a policy',
      description:
        'Delete a snapshot lifecycle policy definition.\nThis operation prevents any future snapshots from being taken but does not cancel in-progress snapshots or remove previously-taken snapshots.\n\n## Required authorization\n\n* Cluster privileges: `manage_slm`\n',
      operationId: 'slm-delete-lifecycle',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': { schema: resolver(TypesAcknowledgedResponseBaseSchema) },
          },
        },
      },
    }),
    validator('param', z.object({ policy_id: TypesNameSchema })),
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
  .put(
    '/_slm/policy/:policy_id/_execute',
    describeRoute({
      tags: ['slm'],
      summary: 'Run a policy',
      description:
        'Immediately create a snapshot according to the snapshot lifecycle policy without waiting for the scheduled time.\nThe snapshot policy is normally applied according to its schedule, but you might want to manually run a policy before performing an upgrade or other maintenance.\n\n## Required authorization\n\n* Cluster privileges: `manage_slm`\n',
      operationId: 'slm-execute-lifecycle',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(z.object({ snapshot_name: TypesNameSchema })),
              examples: {
                ExecuteSnapshotLifecycleResponseExample1: {
                  description:
                    'Run `POST /_slm/policy/daily-snapshots/_execute` to take an immediate snapshot according to the `daily-snapshots` policy.\n',
                  value: '{\n  "snapshot_name": "daily-snap-2019.04.24-gwrqoo2xtea3q57vvg0uea"\n}',
                },
              },
            },
          },
        },
      },
    }),
    validator('param', z.object({ policy_id: TypesNameSchema })),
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
    '/_slm/_execute_retention',
    describeRoute({
      tags: ['slm'],
      summary: 'Run a retention policy',
      description:
        'Manually apply the retention policy to force immediate removal of snapshots that are expired according to the snapshot lifecycle policy retention rules.\nThe retention policy is normally applied according to its schedule.\n\n## Required authorization\n\n* Cluster privileges: `manage_slm`\n',
      operationId: 'slm-execute-retention',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': { schema: resolver(TypesAcknowledgedResponseBaseSchema) },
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
    '/_slm/policy',
    describeRoute({
      tags: ['slm'],
      summary: 'Get policy information',
      description:
        'Get snapshot lifecycle policy definitions and information about the latest snapshot attempts.\n\n## Required authorization\n\n* Cluster privileges: `manage_slm`\n',
      operationId: 'slm-get-lifecycle-1',
      responses: { '200': SlmGetLifecycle200Response },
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
    '/_slm/stats',
    describeRoute({
      tags: ['slm'],
      summary: 'Get snapshot lifecycle management statistics',
      description:
        'Get global and policy-level statistics about actions taken by snapshot lifecycle management.\n\n## Required authorization\n\n* Cluster privileges: `manage_slm`\n',
      operationId: 'slm-get-stats',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  retention_deletion_time: TypesDurationSchema,
                  retention_deletion_time_millis: TypesDurationValueUnitMillisSchema,
                  retention_failed: z.number(),
                  retention_runs: z.number(),
                  retention_timed_out: z.number(),
                  total_snapshots_deleted: z.number(),
                  total_snapshot_deletion_failures: z.number(),
                  total_snapshots_failed: z.number(),
                  total_snapshots_taken: z.number(),
                  policy_stats: z.array(SlmTypesSnapshotPolicyStatsSchema),
                }),
              ),
              examples: {
                GetSnapshotLifecycleManagementStatsResponseExample1: {
                  description: 'A successful response from `GET /_slm/stats`.',
                  value:
                    '{\n  "retention_runs": 13,\n  "retention_failed": 0,\n  "retention_timed_out": 0,\n  "retention_deletion_time": "1.4s",\n  "retention_deletion_time_millis": 1404,\n  "policy_stats": [ ],\n  "total_snapshots_taken": 1,\n  "total_snapshots_failed": 1,\n  "total_snapshots_deleted": 0,\n  "total_snapshot_deletion_failures": 0\n}',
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
    '/_slm/status',
    describeRoute({
      tags: ['slm'],
      summary: 'Get the snapshot lifecycle management status',
      description: '\n\n## Required authorization\n\n* Cluster privileges: `read_slm`\n',
      operationId: 'slm-get-status',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(z.object({ operation_mode: TypesLifecycleOperationModeSchema })),
              examples: {
                GetSnapshotLifecycleManagementStatusResponseExample1: {
                  description: 'A successful response from `GET _slm/status`.',
                  value: '{\n  "operation_mode": "RUNNING"\n}',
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
    '/_slm/start',
    describeRoute({
      tags: ['slm'],
      summary: 'Start snapshot lifecycle management',
      description:
        'Snapshot lifecycle management (SLM) starts automatically when a cluster is formed.\nManually starting SLM is necessary only if it has been stopped using the stop SLM API.\n\n## Required authorization\n\n* Cluster privileges: `manage_slm`\n',
      operationId: 'slm-start',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(TypesAcknowledgedResponseBaseSchema),
              examples: {
                StartSnapshotLifecycleManagementResponseExample1: {
                  description: 'A successful response from `POST _slm/start`.',
                  value: '{\n  "acknowledged": true\n}',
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
    '/_slm/stop',
    describeRoute({
      tags: ['slm'],
      summary: 'Stop snapshot lifecycle management',
      description:
        'Stop all snapshot lifecycle management (SLM) operations and the SLM plugin.\nThis API is useful when you are performing maintenance on a cluster and need to prevent SLM from performing any actions on your data streams or indices.\nStopping SLM does not stop any snapshots that are in progress.\nYou can manually trigger snapshots with the run snapshot lifecycle policy API even if SLM is stopped.\n\nThe API returns a response as soon as the request is acknowledged, but the plugin might continue to run until in-progress operations complete and it can be safely stopped.\nUse the get snapshot lifecycle management status API to see if SLM is running.\n\n## Required authorization\n\n* Cluster privileges: `manage_slm`\n',
      operationId: 'slm-stop',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': { schema: resolver(TypesAcknowledgedResponseBaseSchema) },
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
