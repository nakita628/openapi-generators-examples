import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  TypesAcknowledgedResponseBaseSchema,
  TypesIndexNameSchema,
  TypesNameSchema,
  TypesIndicesSchema,
  TypesLifecycleOperationModeSchema,
  IlmTypesPolicySchema,
  IlmMoveToStepStepKeySchema,
  IlmGetLifecycle200Response,
} from '../components'

export const ilmHandler = new Hono()
  .get(
    '/_ilm/policy/:policy',
    describeRoute({
      tags: ['ilm'],
      summary: 'Get lifecycle policies',
      description:
        '\n\n## Required authorization\n\n* Cluster privileges: `manage_ilm`,`read_ilm`\n',
      operationId: 'ilm-get-lifecycle',
      responses: { '200': IlmGetLifecycle200Response },
    }),
    validator('param', z.object({ policy: TypesNameSchema })),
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
    '/_ilm/policy/:policy',
    describeRoute({
      tags: ['ilm'],
      summary: 'Create or update a lifecycle policy',
      description:
        'If the specified policy exists, it is replaced and the policy version is incremented.\n\nNOTE: Only the latest version of the policy is stored, you cannot revert to previous versions.\n\n## Required authorization\n\n* Index privileges: `manage`\n* Cluster privileges: `manage_ilm`\n',
      externalDocs: {
        description: 'About index lifecycle management',
        url: 'https://www.elastic.co/docs/manage-data/lifecycle/index-lifecycle-management/index-lifecycle',
        'x-previousVersionUrl':
          'https://www.elastic.co/guide/en/elasticsearch/reference/8.19/ilm-put-lifecycle.html',
      },
      operationId: 'ilm-put-lifecycle',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(TypesAcknowledgedResponseBaseSchema),
              examples: {
                PutLifecycleResponseExample1: {
                  description: 'A successful response when creating a new lifecycle policy.',
                  value: '{\n  "acknowledged": true\n}',
                },
              },
            },
          },
        },
      },
    }),
    validator('param', z.object({ policy: TypesNameSchema })),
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
    validator('json', z.object({ policy: IlmTypesPolicySchema.exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/_ilm/policy/:policy',
    describeRoute({
      tags: ['ilm'],
      summary: 'Delete a lifecycle policy',
      description:
        'You cannot delete policies that are currently in use. If the policy is being used to manage any indices, the request fails and returns an error.\n\n## Required authorization\n\n* Cluster privileges: `manage_ilm`\n',
      operationId: 'ilm-delete-lifecycle',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(TypesAcknowledgedResponseBaseSchema),
              examples: {
                DeleteLifecycleResponseExample1: {
                  description: 'A successful response when deleting a lifecycle policy.',
                  value: '{\n  "acknowledged": true\n}',
                },
              },
            },
          },
        },
      },
    }),
    validator('param', z.object({ policy: TypesNameSchema })),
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
    '/_ilm/policy',
    describeRoute({
      tags: ['ilm'],
      summary: 'Get lifecycle policies',
      description:
        '\n\n## Required authorization\n\n* Cluster privileges: `manage_ilm`,`read_ilm`\n',
      operationId: 'ilm-get-lifecycle-1',
      responses: { '200': IlmGetLifecycle200Response },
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
    '/_ilm/status',
    describeRoute({
      tags: ['ilm'],
      summary: 'Get the ILM status',
      description:
        'Get the current index lifecycle management status.\n\n## Required authorization\n\n* Cluster privileges: `read_ilm`\n',
      operationId: 'ilm-get-status',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(z.object({ operation_mode: TypesLifecycleOperationModeSchema })),
              examples: {
                GetILMStatusResponseExample1: {
                  description: 'A successful response when retrieving the current ILM status.',
                  value: '{\n  "operation_mode": "RUNNING"\n}',
                },
              },
            },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_ilm/migrate_to_data_tiers',
    describeRoute({
      tags: ['ilm'],
      summary: 'Migrate to data tiers routing',
      description:
        'Switch the indices, ILM policies, and legacy, composable, and component templates from using custom node attributes and attribute-based allocation filters to using data tiers.\nOptionally, delete one legacy index template.\nUsing node roles enables ILM to automatically move the indices between data tiers.\n\nMigrating away from custom node attributes routing can be manually performed.\nThis API provides an automated way of performing three out of the four manual steps listed in the migration guide:\n\n1. Stop setting the custom hot attribute on new indices.\n1. Remove custom allocation settings from existing ILM policies.\n1. Replace custom allocation settings from existing indices with the corresponding tier preference.\n\nILM must be stopped before performing the migration.\nUse the stop ILM and get ILM status APIs to wait until the reported operation mode is `STOPPED`.\n\n## Required authorization\n\n* Cluster privileges: `manage`\n',
      externalDocs: {
        description: 'About migrating index allocation',
        url: 'https://www.elastic.co/docs/manage-data/lifecycle/index-lifecycle-management/migrate-index-allocation-filters-to-node-roles',
        'x-previousVersionUrl':
          'https://www.elastic.co/guide/en/elasticsearch/reference/8.19/ilm-migrate-to-data-tiers.html',
      },
      operationId: 'ilm-migrate-to-data-tiers',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  dry_run: z.boolean(),
                  removed_legacy_template: z
                    .string()
                    .meta({
                      description:
                        'The name of the legacy index template that was deleted.\nThis information is missing if no legacy index templates were deleted.',
                    }),
                  migrated_ilm_policies: z
                    .array(z.string())
                    .meta({ description: 'The ILM policies that were updated.' }),
                  migrated_indices: TypesIndicesSchema.meta({
                    description: 'The indices that were migrated to tier preference routing.',
                  }),
                  migrated_legacy_templates: z
                    .array(z.string())
                    .meta({
                      description:
                        'The legacy index templates that were updated to not contain custom routing settings for the provided data attribute.',
                    }),
                  migrated_composable_templates: z
                    .array(z.string())
                    .meta({
                      description:
                        'The composable index templates that were updated to not contain custom routing settings for the provided data attribute.',
                    }),
                  migrated_component_templates: z
                    .array(z.string())
                    .meta({
                      description:
                        'The component templates that were updated to not contain custom routing settings for the provided data attribute.',
                    }),
                }),
              ),
              examples: {
                MigrateToDataTiersResponseExample1: {
                  description:
                    'A successful response when migrating indices, ILMs, and templates from custom node attributes to data tiers.\n',
                  value:
                    '{\n  "dry_run": false,\n  "removed_legacy_template":"global-template",\n  "migrated_ilm_policies":["policy_with_allocate_action"],\n  "migrated_indices":["warm-index-to-migrate-000001"],\n  "migrated_legacy_templates":["a-legacy-template"],\n  "migrated_composable_templates":["a-composable-template"],\n  "migrated_component_templates":["a-component-template"]\n}',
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
        dry_run: z.stringbool().default(false).exactOptional(),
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
    validator(
      'json',
      z.object({
        legacy_template_to_delete: z.string().exactOptional(),
        node_attribute: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_ilm/move/:index',
    describeRoute({
      tags: ['ilm'],
      summary: 'Move to a lifecycle step',
      description:
        'Manually move an index into a specific step in the lifecycle policy and run that step.\n\nWARNING: This operation can result in the loss of data. Manually moving an index into a specific step runs that step even if it has already been performed. This is a potentially destructive action and this should be considered an expert level API.\n\nYou must specify both the current step and the step to be executed in the body of the request.\nThe request will fail if the current step does not match the step currently running for the index\nThis is to prevent the index from being moved from an unexpected step into the next step.\n\nWhen specifying the target (`next_step`) to which the index will be moved, either the name or both the action and name fields are optional.\nIf only the phase is specified, the index will move to the first step of the first action in the target phase.\nIf the phase and action are specified, the index will move to the first step of the specified action in the specified phase.\nOnly actions specified in the ILM policy are considered valid.\nAn index cannot move to a step that is not part of its policy.\n\n## Required authorization\n\n* Index privileges: `manage_ilm`\n',
      operationId: 'ilm-move-to-step',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(TypesAcknowledgedResponseBaseSchema),
              examples: {
                MoveToStepResponseExample1: {
                  description:
                    'A successful response when running a specific step in a lifecycle policy.\n',
                  value: '{\n  "acknowledged": true\n}',
                },
              },
            },
          },
        },
      },
    }),
    validator('param', z.object({ index: TypesIndexNameSchema })),
    validator(
      'json',
      z.object({
        current_step: IlmMoveToStepStepKeySchema.meta({
          description: 'The step that the index is expected to be in.',
        }),
        next_step: IlmMoveToStepStepKeySchema.meta({
          description: 'The step that you want to run.',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_ilm/start',
    describeRoute({
      tags: ['ilm'],
      summary: 'Start the ILM plugin',
      description:
        'Start the index lifecycle management plugin if it is currently stopped.\nILM is started automatically when the cluster is formed.\nRestarting ILM is necessary only when it has been stopped using the stop ILM API.\n\n## Required authorization\n\n* Cluster privileges: `manage_ilm`\n',
      operationId: 'ilm-start',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(TypesAcknowledgedResponseBaseSchema),
              examples: {
                StartILMResponseExample1: {
                  description: 'A successful response when stating the ILM plugin.',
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
    '/_ilm/stop',
    describeRoute({
      tags: ['ilm'],
      summary: 'Stop the ILM plugin',
      description:
        'Halt all lifecycle management operations and stop the index lifecycle management plugin.\nThis is useful when you are performing maintenance on the cluster and need to prevent ILM from performing any actions on your indices.\n\nThe API returns as soon as the stop request has been acknowledged, but the plugin might continue to run until in-progress operations complete and the plugin can be safely stopped.\nUse the get ILM status API to check whether ILM is running.\n\n## Required authorization\n\n* Cluster privileges: `manage_ilm`\n',
      operationId: 'ilm-stop',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(TypesAcknowledgedResponseBaseSchema),
              examples: {
                StopILMResponseExample1: {
                  description: 'A successful response when stopping the ILM plugin.',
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
