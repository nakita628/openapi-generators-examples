import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  AssetAliasCollectionResponseSchema,
  AssetCollectionResponseSchema,
  AssetEventCollectionResponseSchema,
  AssetEventResponseSchema,
  AssetResponseSchema,
  AssetStateStoreBodySchema,
  AssetStateStoreCollectionResponseSchema,
  AssetStateStoreResponseSchema,
  AsyncConnectionTestResponseSchema,
  BackfillCollectionResponseSchema,
  BackfillDagRunCollectionResponseSchema,
  BackfillPostBodySchema,
  BackfillResponseSchema,
  BulkBodyBulkDAGBodySchema,
  BulkBodyBulkDAGRunBodySchema,
  BulkBodyBulkTaskInstanceBodySchema,
  BulkBodyConnectionBodySchema,
  BulkBodyPoolBodySchema,
  BulkBodyVariableBodySchema,
  BulkDAGRunClearBodySchema,
  BulkResponseSchema,
  ClearPartitionsBodySchema,
  ClearPartitionsResponseSchema,
  ClearTaskInstanceCollectionResponseSchema,
  ClearTaskInstancesBodySchema,
  CliLoginMetadataResponseSchema,
  ConfigSchema,
  ConnectionBodySchema,
  ConnectionCollectionResponseSchema,
  ConnectionResponseSchema,
  ConnectionTestQueuedResponseSchema,
  ConnectionTestRequestBodySchema,
  ConnectionTestResponseSchema,
  CreateAssetEventsBodySchema,
  DAGCollectionResponseSchema,
  DAGDetailsResponseSchema,
  DAGPatchBodySchema,
  DAGResponseSchema,
  DAGRunClearBodySchema,
  DAGRunCollectionResponseSchema,
  DAGRunPatchBodySchema,
  DAGRunResponseSchema,
  DAGRunsBatchBodySchema,
  DAGSourceResponseSchema,
  DAGTagCollectionResponseSchema,
  DAGVersionCollectionResponseSchema,
  DAGWarningCollectionResponseSchema,
  DagBundleCollectionResponseSchema,
  DagBundleDetailResponseSchema,
  DagBundleFileCollectionResponseSchema,
  DagRunStateSchema,
  DagStatsCollectionResponseSchema,
  DagVersionDiffResponseSchema,
  DagVersionResponseSchema,
  DagWarningTypeSchema,
  DryRunBackfillCollectionResponseSchema,
  EventLogCollectionResponseSchema,
  EventLogResponseSchema,
  ExternalLogUrlResponseSchema,
  ExtraLinkCollectionResponseSchema,
  HITLDetailSchema,
  HITLDetailCollectionSchema,
  HITLDetailHistorySchema,
  HITLDetailResponseSchema,
  HTTPExceptionResponseSchema,
  HTTPValidationErrorSchema,
  HealthInfoResponseSchema,
  ImportErrorCollectionResponseSchema,
  ImportErrorResponseSchema,
  JobCollectionResponseSchema,
  MaterializeAssetBodySchema,
  PatchTaskInstanceBodySchema,
  PluginCollectionResponseSchema,
  PluginImportErrorCollectionResponseSchema,
  PoolBodySchema,
  PoolCollectionResponseSchema,
  PoolPatchBodySchema,
  PoolResponseSchema,
  ProviderCollectionResponseSchema,
  ProviderDetailsResponseSchema,
  QueuedEventCollectionResponseSchema,
  QueuedEventResponseSchema,
  TaskCollectionResponseSchema,
  TaskDependencyCollectionResponseSchema,
  TaskInstanceCollectionResponseSchema,
  TaskInstanceHistoryCollectionResponseSchema,
  TaskInstanceHistoryResponseSchema,
  TaskInstanceResponseSchema,
  TaskInstancesBatchBodySchema,
  TaskInstancesLogResponseSchema,
  TaskResponseSchema,
  TaskStateStoreBodySchema,
  TaskStateStoreCollectionResponseSchema,
  TaskStateStorePatchBodySchema,
  TaskStateStoreResponseSchema,
  TriggerCollectionResponseSchema,
  TriggerDAGRunPostBodySchema,
  TriggerDetailResponseSchema,
  TriggerKindSchema,
  TriggerStatusSchema,
  UpdateHITLDetailPayloadSchema,
  VariableBodySchema,
  VariableCollectionResponseSchema,
  VariableResponseSchema,
  VersionInfoSchema,
  XComCollectionResponseSchema,
  XComCreateBodySchema,
  XComResponseNativeSchema,
  XComResponseStringSchema,
  XComUpdateBodySchema,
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

export const apiHandler = new Hono()
  .get(
    '/api/v2/assets',
    describeRoute({
      tags: ['Asset'],
      summary: 'Get Assets',
      description: 'Get assets.',
      operationId: 'get_assets',
      security: [{ OAuth2PasswordBearer: [] }, { HTTPBearer: [] }],
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AssetCollectionResponseSchema)),
            },
          },
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Not Found',
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HTTPValidationErrorSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '50' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          name_pattern: Type.Optional(
            Type.Union([Type.String(), Type.Null()], {
              description:
                'Case-insensitive substring match (SQL `ILIKE`). Slower than `name_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
            }),
          ),
          name_prefix_pattern: Type.Optional(
            Type.Union([Type.String(), Type.Null()], {
              description:
                'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
            }),
          ),
          uri: Type.Optional(
            Type.Array(Type.String(), {
              description:
                'Exact-match filter on the full asset URI. Compiles to an indexed equality comparison (``uri = ...``). Repeat the parameter (``?uri=a&uri=b``) to match multiple assets.',
            }),
          ),
          uri_pattern: Type.Optional(
            Type.Union([Type.String(), Type.Null()], {
              description:
                'Case-insensitive substring match (SQL `ILIKE`). Slower than `uri_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
            }),
          ),
          uri_prefix_pattern: Type.Optional(
            Type.Union([Type.String(), Type.Null()], {
              description:
                'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
            }),
          ),
          dag_ids: Type.Optional(Type.Array(Type.String())),
          trigger_id: Type.Optional(
            Type.Union(
              [
                Codec(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                )
                  .Decode((value) => Number(value))
                  .Encode((value) => String(value)),
                Type.Null(),
              ],
              { description: "Return only the assets this trigger's watchers watch." },
            ),
          ),
          only_active: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'true',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          order_by: Type.Optional(
            Type.Array(Type.String(), {
              description:
                'Attributes to order by, multi criteria sort is supported. Prefix with `-` for descending order. Supported attributes: `id, name, uri, created_at, updated_at`',
              default: ['id'],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/assets/aliases',
    describeRoute({
      tags: ['Asset'],
      summary: 'Get Asset Aliases',
      description: 'Get asset aliases.',
      operationId: 'get_asset_aliases',
      security: [{ OAuth2PasswordBearer: [] }, { HTTPBearer: [] }],
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AssetAliasCollectionResponseSchema)),
            },
          },
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Not Found',
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HTTPValidationErrorSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '50' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          name_pattern: Type.Optional(
            Type.Union([Type.String(), Type.Null()], {
              description:
                'Case-insensitive substring match (SQL `ILIKE`). Slower than `name_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
            }),
          ),
          name_prefix_pattern: Type.Optional(
            Type.Union([Type.String(), Type.Null()], {
              description:
                'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
            }),
          ),
          order_by: Type.Optional(
            Type.Array(Type.String(), {
              description:
                'Attributes to order by, multi criteria sort is supported. Prefix with `-` for descending order. Supported attributes: `id, name`',
              default: ['id'],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/assets/aliases/:asset_alias_id',
    describeRoute({
      tags: ['Asset'],
      summary: 'Get Asset Alias',
      description: 'Get an asset alias.',
      operationId: 'get_asset_alias',
      security: [{ OAuth2PasswordBearer: [] }, { HTTPBearer: [] }],
      responses: {
        '200': {
          description: 'Successful Response',
          content: { 'application/json': { schema: {} } },
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Not Found',
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HTTPValidationErrorSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          asset_alias_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/assets/events',
    describeRoute({
      tags: ['Asset'],
      summary: 'Get Asset Events',
      description: 'Get asset events.',
      operationId: 'get_asset_events',
      security: [{ OAuth2PasswordBearer: [] }, { HTTPBearer: [] }],
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AssetEventCollectionResponseSchema)),
            },
          },
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Not Found',
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HTTPValidationErrorSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '50' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          order_by: Type.Optional(
            Type.Array(Type.String(), {
              description:
                'Attributes to order by, multi criteria sort is supported. Prefix with `-` for descending order. Supported attributes: `source_task_id, source_dag_id, source_run_id, source_map_index, timestamp`',
              default: ['timestamp'],
            }),
          ),
          asset_id: Type.Optional(
            Type.Union([
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
              Type.Null(),
            ]),
          ),
          trigger_id: Type.Optional(
            Type.Union(
              [
                Codec(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                )
                  .Decode((value) => Number(value))
                  .Encode((value) => String(value)),
                Type.Null(),
              ],
              {
                description: "Return only the events of the assets this trigger's watchers watch.",
              },
            ),
          ),
          source_dag_id: Type.Optional(Type.Union([Type.String(), Type.Null()])),
          source_task_id: Type.Optional(Type.Union([Type.String(), Type.Null()])),
          source_task_instance_id: Type.Optional(
            Type.Union([Type.String({ format: 'uuid' }), Type.Null()]),
          ),
          source_run_id: Type.Optional(Type.Union([Type.String(), Type.Null()])),
          source_map_index: Type.Optional(
            Type.Union([
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
              Type.Null(),
            ]),
          ),
          partition_key: Type.Optional(Type.Union([Type.String(), Type.Null()])),
          partition_key_regexp_pattern: Type.Optional(
            Type.Union([Type.String(), Type.Null()], {
              description:
                'Filter results by matching this regular expression against the field value.',
            }),
          ),
          name_pattern: Type.Optional(
            Type.Union([Type.String(), Type.Null()], {
              description:
                'Case-insensitive substring match (SQL `ILIKE`). Slower than `name_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
            }),
          ),
          name_prefix_pattern: Type.Optional(
            Type.Union([Type.String(), Type.Null()], {
              description:
                'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
            }),
          ),
          extra: Type.Optional(
            Type.Array(Type.String(), {
              description:
                'Filter by JSON key-value pairs. Repeat for multiple conditions (AND logic). Format: key=value (e.g. extra=region=us&extra=env=prod).',
            }),
          ),
          timestamp_gte: Type.Optional(
            Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
          ),
          timestamp_gt: Type.Optional(
            Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
          ),
          timestamp_lte: Type.Optional(
            Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
          ),
          timestamp_lt: Type.Optional(
            Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/assets/events',
    describeRoute({
      tags: ['Asset'],
      summary: 'Create Asset Event',
      description: 'Create asset events.',
      operationId: 'create_asset_event',
      security: [{ OAuth2PasswordBearer: [] }, { HTTPBearer: [] }],
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(AssetEventResponseSchema)) },
          },
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Not Found',
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HTTPValidationErrorSchema)) },
          },
        },
      },
    }),
    validator('json', toStandardSchemaV1(CreateAssetEventsBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/assets/:asset_id/materialize',
    describeRoute({
      tags: ['Asset'],
      summary: 'Materialize Asset',
      description: 'Materialize an asset by triggering a Dag run that produces it.',
      operationId: 'materialize_asset',
      security: [{ OAuth2PasswordBearer: [] }, { HTTPBearer: [] }],
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(DAGRunResponseSchema)) },
          },
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Bad Request',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Not Found',
        },
        '409': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Conflict',
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HTTPValidationErrorSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          asset_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(MaterializeAssetBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/assets/:asset_id/queuedEvents',
    describeRoute({
      tags: ['Asset'],
      summary: 'Get Asset Queued Events',
      description: 'Get queued asset events for an asset.',
      operationId: 'get_asset_queued_events',
      security: [{ OAuth2PasswordBearer: [] }, { HTTPBearer: [] }],
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(QueuedEventCollectionResponseSchema)),
            },
          },
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Forbidden',
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HTTPValidationErrorSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          asset_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({ before: Type.Optional(Type.Union([Type.String(), Type.Null()])) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/assets/:asset_id/queuedEvents',
    describeRoute({
      tags: ['Asset'],
      summary: 'Delete Asset Queued Events',
      description: 'Delete queued asset events for an asset.',
      operationId: 'delete_asset_queued_events',
      security: [{ OAuth2PasswordBearer: [] }, { HTTPBearer: [] }],
      responses: {
        '204': { description: 'Successful Response' },
        '401': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Not Found',
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HTTPValidationErrorSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          asset_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          before: Type.Optional(Type.Union([Type.String(), Type.Null()])),
          partition_key: Type.Optional(
            Type.Union([Type.String(), Type.Null()], {
              description:
                'Delete queued events of partitioned assets emitted for this partition key whose Dag run has not been created yet, instead of queued events of non-partitioned assets. The key is matched against the partition key the asset event was emitted for, not against the partition keys of the Dag runs the event feeds; a partition mapper can make them differ.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/assets/:asset_id',
    describeRoute({
      tags: ['Asset'],
      summary: 'Get Asset',
      description: 'Get an asset.',
      operationId: 'get_asset',
      security: [{ OAuth2PasswordBearer: [] }, { HTTPBearer: [] }],
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(AssetResponseSchema)) },
          },
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Not Found',
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HTTPValidationErrorSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          asset_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/dags/:dag_id/assets/queuedEvents',
    describeRoute({
      tags: ['Asset'],
      summary: 'Get Dag Asset Queued Events',
      description: 'Get queued asset events for a Dag.',
      operationId: 'get_dag_asset_queued_events',
      security: [{ OAuth2PasswordBearer: [] }, { HTTPBearer: [] }],
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(QueuedEventCollectionResponseSchema)),
            },
          },
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Forbidden',
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HTTPValidationErrorSchema)) },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ dag_id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({ before: Type.Optional(Type.Union([Type.String(), Type.Null()])) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/dags/:dag_id/assets/queuedEvents',
    describeRoute({
      tags: ['Asset'],
      summary: 'Delete Dag Asset Queued Events',
      operationId: 'delete_dag_asset_queued_events',
      security: [{ OAuth2PasswordBearer: [] }, { HTTPBearer: [] }],
      responses: {
        '204': { description: 'Successful Response' },
        '400': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Bad Request',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Not Found',
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HTTPValidationErrorSchema)) },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ dag_id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          before: Type.Optional(Type.Union([Type.String(), Type.Null()])),
          partition_key: Type.Optional(
            Type.Union([Type.String(), Type.Null()], {
              description:
                'Delete queued events of partitioned assets emitted for this partition key whose Dag run has not been created yet, instead of queued events of non-partitioned assets. The key is matched against the partition key the asset event was emitted for, not against the partition keys of the Dag runs the event feeds; a partition mapper can make them differ.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/dags/:dag_id/assets/:asset_id/queuedEvents',
    describeRoute({
      tags: ['Asset'],
      summary: 'Get Dag Asset Queued Event',
      description: 'Get a queued asset event for a Dag.',
      operationId: 'get_dag_asset_queued_event',
      security: [{ OAuth2PasswordBearer: [] }, { HTTPBearer: [] }],
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(QueuedEventResponseSchema)) },
          },
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Not Found',
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HTTPValidationErrorSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          dag_id: Type.String(),
          asset_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({ before: Type.Optional(Type.Union([Type.String(), Type.Null()])) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/dags/:dag_id/assets/:asset_id/queuedEvents',
    describeRoute({
      tags: ['Asset'],
      summary: 'Delete Dag Asset Queued Event',
      description: 'Delete a queued asset event for a Dag.',
      operationId: 'delete_dag_asset_queued_event',
      security: [{ OAuth2PasswordBearer: [] }, { HTTPBearer: [] }],
      responses: {
        '204': { description: 'Successful Response' },
        '400': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Bad Request',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Not Found',
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HTTPValidationErrorSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          dag_id: Type.String(),
          asset_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          before: Type.Optional(Type.Union([Type.String(), Type.Null()])),
          partition_key: Type.Optional(
            Type.Union([Type.String(), Type.Null()], {
              description:
                'Delete queued events of partitioned assets emitted for this partition key whose Dag run has not been created yet, instead of queued events of non-partitioned assets. The key is matched against the partition key the asset event was emitted for, not against the partition keys of the Dag runs the event feeds; a partition mapper can make them differ.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/backfills',
    describeRoute({
      tags: ['Backfill'],
      summary: 'List Backfills',
      operationId: 'list_backfills',
      security: [{ OAuth2PasswordBearer: [] }, { HTTPBearer: [] }],
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(BackfillCollectionResponseSchema)),
            },
          },
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Forbidden',
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HTTPValidationErrorSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          dag_id: Type.String(),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '50' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          order_by: Type.Optional(
            Type.Array(Type.String(), {
              description:
                'Attributes to order by, multi criteria sort is supported. Prefix with `-` for descending order. Supported attributes: `id`',
              default: ['id'],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/backfills',
    describeRoute({
      tags: ['Backfill'],
      summary: 'Create Backfill',
      operationId: 'create_backfill',
      security: [{ OAuth2PasswordBearer: [] }, { HTTPBearer: [] }],
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BackfillResponseSchema)) },
          },
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Bad Request',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Not Found',
        },
        '409': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Conflict',
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HTTPValidationErrorSchema)) },
          },
        },
        '503': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Service Unavailable',
        },
      },
    }),
    validator('json', toStandardSchemaV1(BackfillPostBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/backfills/:backfill_id',
    describeRoute({
      tags: ['Backfill'],
      summary: 'Get Backfill',
      operationId: 'get_backfill',
      security: [{ OAuth2PasswordBearer: [] }, { HTTPBearer: [] }],
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BackfillResponseSchema)) },
          },
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Not Found',
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HTTPValidationErrorSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          backfill_id: Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/backfills/:backfill_id/dag_runs',
    describeRoute({
      tags: ['Backfill'],
      summary: 'List Backfill Dag Runs',
      description: 'List Dag runs associated with a backfill, including skipped slots.',
      operationId: 'list_backfill_dag_runs',
      security: [{ OAuth2PasswordBearer: [] }, { HTTPBearer: [] }],
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(BackfillDagRunCollectionResponseSchema)),
            },
          },
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Not Found',
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HTTPValidationErrorSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          backfill_id: Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '50' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          order_by: Type.Optional(
            Type.Array(Type.String(), {
              description:
                'Attributes to order by, multi criteria sort is supported. Prefix with `-` for descending order. Supported attributes: `id, sort_ordinal`',
              default: ['sort_ordinal'],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/backfills/:backfill_id/pause',
    describeRoute({
      tags: ['Backfill'],
      summary: 'Pause Backfill',
      operationId: 'pause_backfill',
      security: [{ OAuth2PasswordBearer: [] }, { HTTPBearer: [] }],
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BackfillResponseSchema)) },
          },
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Not Found',
        },
        '409': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Conflict',
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HTTPValidationErrorSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          backfill_id: Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/backfills/:backfill_id/unpause',
    describeRoute({
      tags: ['Backfill'],
      summary: 'Unpause Backfill',
      operationId: 'unpause_backfill',
      security: [{ OAuth2PasswordBearer: [] }, { HTTPBearer: [] }],
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BackfillResponseSchema)) },
          },
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Not Found',
        },
        '409': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Conflict',
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HTTPValidationErrorSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          backfill_id: Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/backfills/:backfill_id/cancel',
    describeRoute({
      tags: ['Backfill'],
      summary: 'Cancel Backfill',
      operationId: 'cancel_backfill',
      security: [{ OAuth2PasswordBearer: [] }, { HTTPBearer: [] }],
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BackfillResponseSchema)) },
          },
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Not Found',
        },
        '409': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Conflict',
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HTTPValidationErrorSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          backfill_id: Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/backfills/dry_run',
    describeRoute({
      tags: ['Backfill'],
      summary: 'Create Backfill Dry Run',
      operationId: 'create_backfill_dry_run',
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DryRunBackfillCollectionResponseSchema)),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
        },
        '403': {
          description: 'Forbidden',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
        },
        '404': {
          description: 'Not Found',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
        },
        '409': {
          description: 'Conflict',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HTTPValidationErrorSchema)) },
          },
        },
        '503': {
          description: 'Service Unavailable',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
        },
      },
      security: [{ OAuth2PasswordBearer: [] }, { HTTPBearer: [] }],
    }),
    validator('json', toStandardSchemaV1(BackfillPostBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/connections/:connection_id',
    describeRoute({
      tags: ['Connection'],
      summary: 'Get Connection',
      description: 'Get a connection entry.',
      operationId: 'get_connection',
      security: [{ OAuth2PasswordBearer: [] }, { HTTPBearer: [] }],
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ConnectionResponseSchema)) },
          },
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Not Found',
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HTTPValidationErrorSchema)) },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ connection_id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/connections/:connection_id',
    describeRoute({
      tags: ['Connection'],
      summary: 'Delete Connection',
      description: 'Delete a connection entry.',
      operationId: 'delete_connection',
      security: [{ OAuth2PasswordBearer: [] }, { HTTPBearer: [] }],
      responses: {
        '204': { description: 'Successful Response' },
        '401': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Not Found',
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HTTPValidationErrorSchema)) },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ connection_id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/connections/:connection_id',
    describeRoute({
      tags: ['Connection'],
      summary: 'Patch Connection',
      description: 'Update a connection entry.',
      operationId: 'patch_connection',
      security: [{ OAuth2PasswordBearer: [] }, { HTTPBearer: [] }],
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ConnectionResponseSchema)) },
          },
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Bad Request',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Not Found',
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HTTPValidationErrorSchema)) },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ connection_id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          update_mask: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(ConnectionBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/connections/enqueue-test',
    describeRoute({
      tags: ['Connection'],
      summary: 'Get Connection Test',
      description:
        'Poll for the status of an enqueued connection test by its token (passed as a header).',
      operationId: 'get_connection_test',
      security: [{ OAuth2PasswordBearer: [] }, { HTTPBearer: [] }],
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AsyncConnectionTestResponseSchema)),
            },
          },
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Not Found',
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HTTPValidationErrorSchema)) },
          },
        },
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'airflow-connection-test-token': Type.String() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/connections/enqueue-test',
    describeRoute({
      tags: ['Connection'],
      summary: 'Enqueue Connection Test',
      description:
        'Enqueue a connection test for deferred execution on a worker; returns a polling token.',
      operationId: 'enqueue_connection_test',
      security: [{ OAuth2PasswordBearer: [] }, { HTTPBearer: [] }],
      responses: {
        '202': {
          description: 'Successful Response',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ConnectionTestQueuedResponseSchema)),
            },
          },
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Forbidden',
        },
        '409': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Conflict',
        },
        '422': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Unprocessable Entity',
        },
      },
    }),
    validator('json', toStandardSchemaV1(ConnectionTestRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/connections',
    describeRoute({
      tags: ['Connection'],
      summary: 'Get Connections',
      description: 'Get all connection entries.',
      operationId: 'get_connections',
      security: [{ OAuth2PasswordBearer: [] }, { HTTPBearer: [] }],
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ConnectionCollectionResponseSchema)),
            },
          },
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Not Found',
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HTTPValidationErrorSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '50' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          order_by: Type.Optional(
            Type.Array(Type.String(), {
              description:
                'Attributes to order by, multi criteria sort is supported. Prefix with `-` for descending order. Supported attributes: `conn_id, conn_type, description, host, port, id, team_name, connection_id`',
              default: ['id'],
            }),
          ),
          connection_id_pattern: Type.Optional(
            Type.Union([Type.String(), Type.Null()], {
              description:
                'Case-insensitive substring match (SQL `ILIKE`). Slower than `connection_id_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
            }),
          ),
          connection_id_prefix_pattern: Type.Optional(
            Type.Union([Type.String(), Type.Null()], {
              description:
                'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/connections',
    describeRoute({
      tags: ['Connection'],
      summary: 'Post Connection',
      description: 'Create connection entry.',
      operationId: 'post_connection',
      security: [{ OAuth2PasswordBearer: [] }, { HTTPBearer: [] }],
      responses: {
        '201': {
          description: 'Successful Response',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ConnectionResponseSchema)) },
          },
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Forbidden',
        },
        '409': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Conflict',
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HTTPValidationErrorSchema)) },
          },
        },
      },
    }),
    validator('json', toStandardSchemaV1(ConnectionBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/connections',
    describeRoute({
      tags: ['Connection'],
      summary: 'Bulk Connections',
      description: 'Bulk create, update, and delete connections.',
      operationId: 'bulk_connections',
      security: [{ OAuth2PasswordBearer: [] }, { HTTPBearer: [] }],
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BulkResponseSchema)) },
          },
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Forbidden',
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HTTPValidationErrorSchema)) },
          },
        },
      },
    }),
    validator('json', toStandardSchemaV1(BulkBodyConnectionBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/connections/test',
    describeRoute({
      tags: ['Connection'],
      summary: 'Test Connection',
      description:
        'Test an API connection.\n\nThis method first creates an in-memory transient conn_id & exports that to an env var,\nas some hook classes tries to find out the `conn` from their __init__ method & errors out if not found.\nIt also deletes the conn id env connection after the test.',
      operationId: 'test_connection',
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ConnectionTestResponseSchema)),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
        },
        '403': {
          description: 'Forbidden',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HTTPValidationErrorSchema)) },
          },
        },
      },
      security: [{ OAuth2PasswordBearer: [] }, { HTTPBearer: [] }],
    }),
    validator('json', toStandardSchemaV1(ConnectionBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/connections/defaults',
    describeRoute({
      tags: ['Connection'],
      summary: 'Create Default Connections',
      description: 'Create default connections.',
      operationId: 'create_default_connections',
      responses: {
        '204': { description: 'Successful Response' },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
        },
        '403': {
          description: 'Forbidden',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
        },
      },
      security: [{ OAuth2PasswordBearer: [] }, { HTTPBearer: [] }],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/dags/:dag_id/dagRuns/:dag_run_id',
    describeRoute({
      tags: ['DagRun'],
      summary: 'Get Dag Run',
      operationId: 'get_dag_run',
      security: [{ OAuth2PasswordBearer: [] }, { HTTPBearer: [] }],
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(DAGRunResponseSchema)) },
          },
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Not Found',
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HTTPValidationErrorSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ dag_id: Type.String(), dag_run_id: Type.String() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/dags/:dag_id/dagRuns/:dag_run_id',
    describeRoute({
      tags: ['DagRun'],
      summary: 'Delete Dag Run',
      description: 'Delete a Dag Run entry.',
      operationId: 'delete_dag_run',
      security: [{ OAuth2PasswordBearer: [] }, { HTTPBearer: [] }],
      responses: {
        '204': { description: 'Successful Response' },
        '400': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Bad Request',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Not Found',
        },
        '409': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Conflict',
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HTTPValidationErrorSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ dag_id: Type.String(), dag_run_id: Type.String() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/dags/:dag_id/dagRuns/:dag_run_id',
    describeRoute({
      tags: ['DagRun'],
      summary: 'Patch Dag Run',
      description: 'Modify a Dag Run.',
      operationId: 'patch_dag_run',
      security: [{ OAuth2PasswordBearer: [] }, { HTTPBearer: [] }],
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(DAGRunResponseSchema)) },
          },
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Bad Request',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Not Found',
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HTTPValidationErrorSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ dag_id: Type.String(), dag_run_id: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          update_mask: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(DAGRunPatchBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/dags/:dag_id/dagRuns',
    describeRoute({
      tags: ['DagRun'],
      summary: 'Get Dag Runs',
      description:
        'Get all Dag Runs.\n\nThis endpoint allows specifying `~` as the dag_id to retrieve Dag Runs for all Dags.\n\nSupports two pagination modes:\n\n**Offset (default):** use `limit` and `offset` query parameters. Returns `total_entries`.\n\n**Cursor:** pass `cursor` (empty string for the first page, then `next_cursor` from the response).\nWhen `cursor` is provided, `offset` is ignored and `total_entries` is capped at\n`total_entries_limit` (a value equal to that limit means at least that many runs match).\n``next_cursor`` is ``null`` when there are no more pages; ``previous_cursor`` is ``null``\non the first page.',
      operationId: 'get_dag_runs',
      security: [{ OAuth2PasswordBearer: [] }, { HTTPBearer: [] }],
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DAGRunCollectionResponseSchema)),
            },
          },
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Bad Request',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Not Found',
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HTTPValidationErrorSchema)) },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ dag_id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          partition_date_gte: Type.Optional(
            Type.Union([Type.String({ format: 'date' }), Type.Null()], {
              description:
                "Inclusive lower bound of the partition_date window, interpreted as a local calendar day in the Dag's timetable timezone. Runs from the start of this day onwards match.",
            }),
          ),
          partition_date_lte: Type.Optional(
            Type.Union([Type.String({ format: 'date' }), Type.Null()], {
              description:
                "Inclusive upper bound of the partition_date window, interpreted as a local calendar day in the Dag's timetable timezone. The whole day is included: runs up to the end of this day match.",
            }),
          ),
          cursor: Type.Optional(
            Type.Union([Type.String(), Type.Null()], {
              description:
                'Cursor for keyset-based pagination. Pass an empty string for the first page, then use ``next_cursor`` from the response. When ``cursor`` is provided, ``offset`` is ignored.',
            }),
          ),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '50' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          run_after_gte: Type.Optional(
            Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
          ),
          run_after_gt: Type.Optional(
            Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
          ),
          run_after_lte: Type.Optional(
            Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
          ),
          run_after_lt: Type.Optional(
            Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
          ),
          logical_date_gte: Type.Optional(
            Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
          ),
          logical_date_gt: Type.Optional(
            Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
          ),
          logical_date_lte: Type.Optional(
            Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
          ),
          logical_date_lt: Type.Optional(
            Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
          ),
          start_date_gte: Type.Optional(
            Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
          ),
          start_date_gt: Type.Optional(
            Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
          ),
          start_date_lte: Type.Optional(
            Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
          ),
          start_date_lt: Type.Optional(
            Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
          ),
          end_date_gte: Type.Optional(
            Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
          ),
          end_date_gt: Type.Optional(
            Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
          ),
          end_date_lte: Type.Optional(
            Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
          ),
          end_date_lt: Type.Optional(
            Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
          ),
          duration_gte: Type.Optional(
            Type.Union([
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                  (value) => Number.isFinite(Number(value)),
                  () => 'must be a finite number',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
              Type.Null(),
            ]),
          ),
          duration_gt: Type.Optional(
            Type.Union([
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                  (value) => Number.isFinite(Number(value)),
                  () => 'must be a finite number',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
              Type.Null(),
            ]),
          ),
          duration_lte: Type.Optional(
            Type.Union([
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                  (value) => Number.isFinite(Number(value)),
                  () => 'must be a finite number',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
              Type.Null(),
            ]),
          ),
          duration_lt: Type.Optional(
            Type.Union([
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                  (value) => Number.isFinite(Number(value)),
                  () => 'must be a finite number',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
              Type.Null(),
            ]),
          ),
          updated_at_gte: Type.Optional(
            Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
          ),
          updated_at_gt: Type.Optional(
            Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
          ),
          updated_at_lte: Type.Optional(
            Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
          ),
          updated_at_lt: Type.Optional(
            Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
          ),
          conf_contains: Type.Optional(Type.String()),
          run_type: Type.Optional(Type.Array(Type.String())),
          state: Type.Optional(Type.Array(Type.String())),
          dag_version: Type.Optional(
            Type.Array(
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
          ),
          bundle_version: Type.Optional(Type.Union([Type.String(), Type.Null()])),
          teams: Type.Optional(Type.Array(Type.String())),
          tags: Type.Optional(Type.Array(Type.String())),
          tags_match_mode: Type.Optional(
            Type.Union([Type.Union([Type.Literal('any'), Type.Literal('all')]), Type.Null()]),
          ),
          order_by: Type.Optional(
            Type.Array(Type.String(), {
              description:
                'Attributes to order by, multi criteria sort is supported. Prefix with `-` for descending order. Supported attributes: `id, state, dag_id, run_id, logical_date, partition_date, run_after, start_date, end_date, updated_at, conf, duration, dag_run_id`',
              default: ['id'],
            }),
          ),
          run_id_pattern: Type.Optional(
            Type.Union([Type.String(), Type.Null()], {
              description:
                'Case-insensitive substring match (SQL `ILIKE`). Slower than `run_id_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
            }),
          ),
          run_id_prefix_pattern: Type.Optional(
            Type.Union([Type.String(), Type.Null()], {
              description:
                'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
            }),
          ),
          triggering_user_name_pattern: Type.Optional(
            Type.Union([Type.String(), Type.Null()], {
              description:
                'Case-insensitive substring match (SQL `ILIKE`). Slower than `triggering_user_name_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
            }),
          ),
          triggering_user_name_prefix_pattern: Type.Optional(
            Type.Union([Type.String(), Type.Null()], {
              description:
                'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
            }),
          ),
          dag_id_pattern: Type.Optional(
            Type.Union([Type.String(), Type.Null()], {
              description:
                'Case-insensitive substring match (SQL `ILIKE`). Slower than `dag_id_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
            }),
          ),
          dag_id_prefix_pattern: Type.Optional(
            Type.Union([Type.String(), Type.Null()], {
              description:
                'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
            }),
          ),
          partition_key_pattern: Type.Optional(
            Type.Union([Type.String(), Type.Null()], {
              description:
                'Case-insensitive substring match (SQL `ILIKE`). Here `|` is matched literally, not as OR. Slower than `partition_key_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
            }),
          ),
          partition_key_prefix_pattern: Type.Optional(
            Type.Union([Type.String(), Type.Null()], {
              description:
                'Case-sensitive, index-friendly prefix match. Here `|` is matched literally, not as OR. See "Filtering with pattern parameters".',
            }),
          ),
          consuming_asset_pattern: Type.Optional(
            Type.Union([Type.String(), Type.Null()], {
              description:
                'Case-insensitive substring match against the consuming asset name or URI. Unlike the wildcard `*_pattern` parameters, `%` and `_` are matched literally, `|` is not an OR separator, and `~` does not match everything.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/dags/:dag_id/dagRuns',
    describeRoute({
      tags: ['DagRun'],
      summary: 'Trigger Dag Run',
      description: 'Trigger a Dag.',
      operationId: 'trigger_dag_run',
      security: [{ OAuth2PasswordBearer: [] }, { HTTPBearer: [] }],
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(DAGRunResponseSchema)) },
          },
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Bad Request',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Not Found',
        },
        '409': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Conflict',
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HTTPValidationErrorSchema)) },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ dag_id: Type.Any() }))),
    validator('json', toStandardSchemaV1(TriggerDAGRunPostBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/dags/:dag_id/dagRuns',
    describeRoute({
      tags: ['DagRun'],
      summary: 'Bulk Dag Runs',
      description: 'Bulk update or delete Dag Runs.',
      operationId: 'bulk_dag_runs',
      security: [{ OAuth2PasswordBearer: [] }, { HTTPBearer: [] }],
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BulkResponseSchema)) },
          },
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Forbidden',
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HTTPValidationErrorSchema)) },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ dag_id: Type.String() }))),
    validator('json', toStandardSchemaV1(BulkBodyBulkDAGRunBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/dags/:dag_id/dagRuns/:dag_run_id/upstreamAssetEvents',
    describeRoute({
      tags: ['DagRun'],
      summary: 'Get Upstream Asset Events',
      description: 'If dag run is asset-triggered, return the asset events that triggered it.',
      operationId: 'get_upstream_asset_events',
      security: [{ OAuth2PasswordBearer: [] }, { HTTPBearer: [] }],
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AssetEventCollectionResponseSchema)),
            },
          },
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Not Found',
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HTTPValidationErrorSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ dag_id: Type.String(), dag_run_id: Type.String() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/dags/:dag_id/dagRuns/:dag_run_id/clear',
    describeRoute({
      tags: ['DagRun'],
      summary: 'Clear Dag Run',
      operationId: 'clear_dag_run',
      security: [{ OAuth2PasswordBearer: [] }, { HTTPBearer: [] }],
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Union([ClearTaskInstanceCollectionResponseSchema, DAGRunResponseSchema]),
                ),
              ),
            },
          },
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Not Found',
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HTTPValidationErrorSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ dag_id: Type.String(), dag_run_id: Type.String() })),
    ),
    validator('json', toStandardSchemaV1(DAGRunClearBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/dags/:dag_id/dagRuns/:dag_run_id/wait',
    describeRoute({
      tags: ['DagRun', 'experimental'],
      summary:
        'Experimental: Wait for a dag run to complete, and return task results if requested.',
      description:
        '🚧 This is an experimental endpoint and may change or be removed without notice.Successful response are streamed as newline-delimited JSON (NDJSON). Each line is a JSON object representing the Dag run state.',
      operationId: 'wait_dag_run_until_finished',
      security: [{ OAuth2PasswordBearer: [] }, { HTTPBearer: [] }],
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': { schema: {} },
            'application/x-ndjson': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.String({
                    examples: [
                      '{"state": "running"}\n{"state": "success", "results": {"op": 42}}\n',
                    ],
                  }),
                ),
              ),
            },
          },
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Not Found',
        },
        '409': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Conflict',
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HTTPValidationErrorSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ dag_id: Type.String(), dag_run_id: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          interval: Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
              (value) => Number(value) > 0,
              () => 'must be > 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          result: Type.Optional(
            Type.Union([Type.Array(Type.String()), Type.Null()], {
              description:
                'Collect result XCom from task. Can be set multiple times. If unset, return value of the return task as specified in the dag (in present) is returned by default.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/dags/:dag_id/dagRuns/list',
    describeRoute({
      tags: ['DagRun'],
      summary: 'Get List Dag Runs Batch',
      description: 'Get a list of Dag Runs.',
      operationId: 'get_list_dag_runs_batch',
      security: [{ OAuth2PasswordBearer: [] }, { HTTPBearer: [] }],
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DAGRunCollectionResponseSchema)),
            },
          },
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Not Found',
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HTTPValidationErrorSchema)) },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ dag_id: Type.Literal('~') }))),
    validator('json', toStandardSchemaV1(DAGRunsBatchBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/dags/:dag_id/clearDagRuns',
    describeRoute({
      tags: ['DagRun'],
      summary: 'Clear Dag Runs',
      description: 'Clear multiple Dag Runs in a single request.',
      operationId: 'clear_dag_runs',
      security: [{ OAuth2PasswordBearer: [] }, { HTTPBearer: [] }],
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Union([
                    ClearTaskInstanceCollectionResponseSchema,
                    DAGRunCollectionResponseSchema,
                  ]),
                ),
              ),
            },
          },
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Bad Request',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Not Found',
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HTTPValidationErrorSchema)) },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ dag_id: Type.String() }))),
    validator('json', toStandardSchemaV1(BulkDAGRunClearBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/dags/:dag_id/clearPartitions',
    describeRoute({
      tags: ['DagRun'],
      summary: 'Clear Dag Run Partitions',
      description: 'Reset partition_key and partition_date fields on matching Dag Runs.',
      operationId: 'clear_dag_run_partitions',
      security: [{ OAuth2PasswordBearer: [] }, { HTTPBearer: [] }],
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ClearPartitionsResponseSchema)),
            },
          },
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Bad Request',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Not Found',
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HTTPValidationErrorSchema)) },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ dag_id: Type.String() }))),
    validator('json', toStandardSchemaV1(ClearPartitionsBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/dagSources/:dag_id',
    describeRoute({
      tags: ['DagSource'],
      summary: 'Get Dag Source',
      description: 'Get source code using file token.',
      operationId: 'get_dag_source',
      security: [{ OAuth2PasswordBearer: [] }, { HTTPBearer: [] }],
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(DAGSourceResponseSchema)) },
            'text/plain': {
              schema: resolver(toStandardSchemaV1(Type.String({ examples: ['dag code'] }))),
            },
          },
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Bad Request',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Not Found',
        },
        '406': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Not Acceptable',
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HTTPValidationErrorSchema)) },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ dag_id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          version_number: Type.Optional(
            Type.Union([
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
              Type.Null(),
            ]),
          ),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          accept: Type.Optional(
            Type.Union(
              [Type.Literal('application/json'), Type.Literal('text/plain'), Type.Literal('*/*')],
              { default: '*/*' },
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/dagBundles',
    describeRoute({
      tags: ['Dag Bundle'],
      summary: 'Get Dag Bundles',
      description:
        "List the Dag bundles Airflow knows about.\n\nReports the version of each bundle Airflow currently holds and when a Dag processor last\nrefreshed it, so whoever deployed the code can tell whether it has been picked up yet.\n\nNeeds ``AccessView.DAG_BUNDLES``. In a multi-team deployment it is checked against each\nbundle's team, and bundles of a team the caller cannot see are left out.",
      operationId: 'get_dag_bundles',
      security: [{ OAuth2PasswordBearer: [] }, { HTTPBearer: [] }],
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DagBundleCollectionResponseSchema)),
            },
          },
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Forbidden',
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HTTPValidationErrorSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '50' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          order_by: Type.Optional(
            Type.Array(Type.String(), {
              description:
                'Attributes to order by, multi criteria sort is supported. Prefix with `-` for descending order. Supported attributes: `name, version, last_refreshed, active`',
              default: ['name'],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/dagBundles/:bundle_name',
    describeRoute({
      tags: ['Dag Bundle'],
      summary: 'Get Dag Bundle',
      description: 'Get a Dag bundle.',
      operationId: 'get_dag_bundle',
      security: [{ OAuth2PasswordBearer: [] }, { HTTPBearer: [] }],
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DagBundleDetailResponseSchema)),
            },
          },
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Not Found',
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HTTPValidationErrorSchema)) },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ bundle_name: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/dagBundles/:bundle_name/files',
    describeRoute({
      tags: ['Dag Bundle'],
      summary: 'Get Dag Bundle Files',
      description:
        "List the files in a Dag bundle, ordered by path.\n\nEvery file the bundle holds is listed, with counts covering the whole file: the bundle is\nauthorized as a unit, so its contents are not narrowed to the Dags the caller may read. What a\nfile's Dags contain, and the text of its import error, stay behind their own permissions.\n\n``can_read_import_error`` is per caller, unlike the counts: it says whether ``GET /importErrors``\nwould return the file's error to them.\n\n``dag_count`` counts live Dags only. Dag rows are never deleted: a file that fails to import\nhas every Dag in it marked stale, and so does a file dropped from the bundle. A file therefore\nstays listed on the strength of a live Dag *or* an import error, so a file that has just broken\ndoes not vanish from the page someone opened to find out why, while a file deleted long ago\ndrops out instead of lingering forever.\n\nParse times come from the Dags in the file rather than the file itself, which is the only\nrecord Airflow keeps: a file whose every Dag was removed keeps no parse time of its own.",
      operationId: 'get_dag_bundle_files',
      security: [{ OAuth2PasswordBearer: [] }, { HTTPBearer: [] }],
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DagBundleFileCollectionResponseSchema)),
            },
          },
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Not Found',
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HTTPValidationErrorSchema)) },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ bundle_name: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '50' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/dagStats',
    describeRoute({
      tags: ['DagStats'],
      summary: 'Get Dag Stats',
      description: 'Get Dag statistics.',
      operationId: 'get_dag_stats',
      security: [{ OAuth2PasswordBearer: [] }, { HTTPBearer: [] }],
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DagStatsCollectionResponseSchema)),
            },
          },
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Bad Request',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Not Found',
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HTTPValidationErrorSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ dag_ids: Type.Optional(Type.Array(Type.String())) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/config',
    describeRoute({
      tags: ['Config'],
      summary: 'Get Config',
      operationId: 'get_config',
      security: [{ OAuth2PasswordBearer: [] }, { HTTPBearer: [] }],
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ConfigSchema)) },
            'text/plain': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.String({
                    examples: [
                      '[core]\ndags_folder = /opt/airflow/dags\nbase_log_folder = /opt/airflow/logs\n\n[smtp]\nsmtp_host = localhost\nsmtp_mail_from = airflow@example.com\n',
                    ],
                  }),
                ),
              ),
            },
          },
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Not Found',
        },
        '406': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Not Acceptable',
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HTTPValidationErrorSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({ section: Type.Optional(Type.Union([Type.String(), Type.Null()])) }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          accept: Type.Optional(
            Type.Union(
              [Type.Literal('application/json'), Type.Literal('text/plain'), Type.Literal('*/*')],
              { default: '*/*' },
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/config/section/:section/option/:option',
    describeRoute({
      tags: ['Config'],
      summary: 'Get Config Value',
      operationId: 'get_config_value',
      security: [{ OAuth2PasswordBearer: [] }, { HTTPBearer: [] }],
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ConfigSchema)) },
            'text/plain': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.String({
                    examples: [
                      '[core]\ndags_folder = /opt/airflow/dags\nbase_log_folder = /opt/airflow/logs\n',
                    ],
                  }),
                ),
              ),
            },
          },
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Not Found',
        },
        '406': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Not Acceptable',
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HTTPValidationErrorSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ section: Type.String(), option: Type.String() })),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          accept: Type.Optional(
            Type.Union(
              [Type.Literal('application/json'), Type.Literal('text/plain'), Type.Literal('*/*')],
              { default: '*/*' },
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/dagWarnings',
    describeRoute({
      tags: ['DagWarning'],
      summary: 'List Dag Warnings',
      description: 'Get a list of Dag warnings.',
      operationId: 'list_dag_warnings',
      security: [{ OAuth2PasswordBearer: [] }, { HTTPBearer: [] }],
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DAGWarningCollectionResponseSchema)),
            },
          },
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Forbidden',
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HTTPValidationErrorSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          dag_id: Type.Optional(Type.Union([Type.String(), Type.Null()])),
          warning_type: Type.Optional(
            Type.Union([
              DagWarningTypeSchema,
              Type.String({ pattern: '^[a-z][a-z0-9_]*:[a-z0-9_.\\-]+$', maxLength: 50 }),
              Type.Null(),
            ]),
          ),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '50' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          order_by: Type.Optional(
            Type.Array(Type.String(), {
              description:
                'Attributes to order by, multi criteria sort is supported. Prefix with `-` for descending order. Supported attributes: `dag_id, warning_type, message, timestamp`',
              default: ['dag_id'],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/dags',
    describeRoute({
      tags: ['DAG'],
      summary: 'Get Dags',
      description: 'Get all Dags.',
      operationId: 'get_dags',
      security: [{ OAuth2PasswordBearer: [] }, { HTTPBearer: [] }],
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DAGCollectionResponseSchema)),
            },
          },
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Forbidden',
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HTTPValidationErrorSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          is_scheduled: Type.Optional(
            Type.Union(
              [
                Codec(
                  Type.String({
                    pattern:
                      '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                  }),
                )
                  .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                  .Encode((value) => (value ? 'true' : 'false')),
                Type.Null(),
              ],
              { description: 'Filter Dags by whether their timetable can create scheduled runs.' },
            ),
          ),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '50' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          tags: Type.Optional(Type.Array(Type.String())),
          tags_match_mode: Type.Optional(
            Type.Union([Type.Union([Type.Literal('any'), Type.Literal('all')]), Type.Null()]),
          ),
          owners: Type.Optional(Type.Array(Type.String())),
          dag_id_pattern: Type.Optional(
            Type.Union([Type.String(), Type.Null()], {
              description:
                'Case-insensitive substring match (SQL `ILIKE`). Slower than `dag_id_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
            }),
          ),
          dag_id_prefix_pattern: Type.Optional(
            Type.Union([Type.String(), Type.Null()], {
              description:
                'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
            }),
          ),
          dag_display_name_pattern: Type.Optional(
            Type.Union([Type.String(), Type.Null()], {
              description:
                'Case-insensitive substring match (SQL `ILIKE`). Slower than `dag_display_name_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
            }),
          ),
          dag_display_name_prefix_pattern: Type.Optional(
            Type.Union([Type.String(), Type.Null()], {
              description:
                'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
            }),
          ),
          exclude_stale: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'true',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          paused: Type.Optional(
            Type.Union([
              Codec(
                Type.String({
                  pattern:
                    '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                }),
              )
                .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                .Encode((value) => (value ? 'true' : 'false')),
              Type.Null(),
            ]),
          ),
          has_import_errors: Type.Optional(
            Type.Union(
              [
                Codec(
                  Type.String({
                    pattern:
                      '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                  }),
                )
                  .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                  .Encode((value) => (value ? 'true' : 'false')),
                Type.Null(),
              ],
              {
                description:
                  'Filter Dags by having import errors. Only Dags that have been successfully loaded before will be returned.',
              },
            ),
          ),
          last_dag_run_state: Type.Optional(Type.Union([DagRunStateSchema, Type.Null()])),
          bundle_name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
          bundle_version: Type.Optional(Type.Union([Type.String(), Type.Null()])),
          has_asset_schedule: Type.Optional(
            Type.Union(
              [
                Codec(
                  Type.String({
                    pattern:
                      '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                  }),
                )
                  .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                  .Encode((value) => (value ? 'true' : 'false')),
                Type.Null(),
              ],
              { description: 'Filter Dags with asset-based scheduling' },
            ),
          ),
          asset_dependency: Type.Optional(
            Type.Union([Type.String(), Type.Null()], {
              description: 'Filter Dags by asset dependency (name or URI)',
            }),
          ),
          dag_run_start_date_gte: Type.Optional(
            Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
          ),
          dag_run_start_date_gt: Type.Optional(
            Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
          ),
          dag_run_start_date_lte: Type.Optional(
            Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
          ),
          dag_run_start_date_lt: Type.Optional(
            Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
          ),
          dag_run_end_date_gte: Type.Optional(
            Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
          ),
          dag_run_end_date_gt: Type.Optional(
            Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
          ),
          dag_run_end_date_lte: Type.Optional(
            Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
          ),
          dag_run_end_date_lt: Type.Optional(
            Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
          ),
          dag_run_state: Type.Optional(Type.Array(Type.String())),
          order_by: Type.Optional(
            Type.Array(Type.String(), {
              description:
                'Attributes to order by, multi criteria sort is supported. Prefix with `-` for descending order. Supported attributes: `dag_id, dag_display_name, next_dagrun, last_run_state, last_run_start_date`',
              default: ['dag_id'],
            }),
          ),
          is_favorite: Type.Optional(
            Type.Union([
              Codec(
                Type.String({
                  pattern:
                    '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                }),
              )
                .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                .Encode((value) => (value ? 'true' : 'false')),
              Type.Null(),
            ]),
          ),
          timetable_type: Type.Optional(Type.Array(Type.String())),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/dags',
    describeRoute({
      tags: ['DAG'],
      summary: 'Patch Dags',
      description:
        'Patch multiple Dags.\n\nIf neither `dag_id_pattern` nor `dag_id_prefix_pattern` is provided, no Dags will be\nmatched regardless of other filters. To match all Dags, pass a wildcard value such as\n`~` or `%` for `dag_id_pattern`.',
      operationId: 'patch_dags',
      security: [{ OAuth2PasswordBearer: [] }, { HTTPBearer: [] }],
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DAGCollectionResponseSchema)),
            },
          },
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Bad Request',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Not Found',
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HTTPValidationErrorSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          update_mask: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '50' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          tags: Type.Optional(Type.Array(Type.String())),
          tags_match_mode: Type.Optional(
            Type.Union([Type.Union([Type.Literal('any'), Type.Literal('all')]), Type.Null()]),
          ),
          owners: Type.Optional(Type.Array(Type.String())),
          dag_id_pattern: Type.Optional(
            Type.Union([Type.String(), Type.Null()], {
              description:
                'Case-insensitive substring match (SQL `ILIKE`). Slower than `dag_id_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
            }),
          ),
          dag_id_prefix_pattern: Type.Optional(
            Type.Union([Type.String(), Type.Null()], {
              description:
                'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
            }),
          ),
          exclude_stale: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'true',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          paused: Type.Optional(
            Type.Union([
              Codec(
                Type.String({
                  pattern:
                    '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                }),
              )
                .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                .Encode((value) => (value ? 'true' : 'false')),
              Type.Null(),
            ]),
          ),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(DAGPatchBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/dags/:dag_id',
    describeRoute({
      tags: ['DAG'],
      summary: 'Get Dag',
      description: 'Get basic information about a Dag.',
      operationId: 'get_dag',
      security: [{ OAuth2PasswordBearer: [] }, { HTTPBearer: [] }],
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(DAGResponseSchema)) },
          },
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Bad Request',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Not Found',
        },
        '422': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Unprocessable Entity',
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ dag_id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/dags/:dag_id',
    describeRoute({
      tags: ['DAG'],
      summary: 'Delete Dag',
      description: 'Delete the specific Dag.',
      operationId: 'delete_dag',
      security: [{ OAuth2PasswordBearer: [] }, { HTTPBearer: [] }],
      responses: {
        '200': {
          description: 'Successful Response',
          content: { 'application/json': { schema: {} } },
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Bad Request',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Not Found',
        },
        '409': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Conflict',
        },
        '422': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Unprocessable Entity',
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ dag_id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/dags/:dag_id',
    describeRoute({
      tags: ['DAG'],
      summary: 'Patch Dag',
      description: 'Patch the specific Dag.',
      operationId: 'patch_dag',
      security: [{ OAuth2PasswordBearer: [] }, { HTTPBearer: [] }],
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(DAGResponseSchema)) },
          },
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Bad Request',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Not Found',
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HTTPValidationErrorSchema)) },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ dag_id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          update_mask: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(DAGPatchBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/dags/:dag_id/details',
    describeRoute({
      tags: ['DAG'],
      summary: 'Get Dag Details',
      description: 'Get details of Dag.',
      operationId: 'get_dag_details',
      security: [{ OAuth2PasswordBearer: [] }, { HTTPBearer: [] }],
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(DAGDetailsResponseSchema)) },
          },
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Bad Request',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Not Found',
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HTTPValidationErrorSchema)) },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ dag_id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/dags/bulk',
    describeRoute({
      tags: ['DAG'],
      summary: 'Bulk Dags',
      description: 'Bulk pause, resume, or drain Dags by id.',
      operationId: 'bulk_dags',
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BulkResponseSchema)) },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
        },
        '403': {
          description: 'Forbidden',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HTTPValidationErrorSchema)) },
          },
        },
      },
      security: [{ OAuth2PasswordBearer: [] }, { HTTPBearer: [] }],
    }),
    validator('json', toStandardSchemaV1(BulkBodyBulkDAGBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/dags/:dag_id/favorite',
    describeRoute({
      tags: ['DAG'],
      summary: 'Favorite Dag',
      description: 'Mark the Dag as favorite.',
      operationId: 'favorite_dag',
      security: [{ OAuth2PasswordBearer: [] }, { HTTPBearer: [] }],
      responses: {
        '204': { description: 'Successful Response' },
        '401': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Not Found',
        },
        '409': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Conflict',
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HTTPValidationErrorSchema)) },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ dag_id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/dags/:dag_id/unfavorite',
    describeRoute({
      tags: ['DAG'],
      summary: 'Unfavorite Dag',
      description: 'Unmark the Dag as favorite.',
      operationId: 'unfavorite_dag',
      security: [{ OAuth2PasswordBearer: [] }, { HTTPBearer: [] }],
      responses: {
        '204': { description: 'Successful Response' },
        '401': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Not Found',
        },
        '409': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Conflict',
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HTTPValidationErrorSchema)) },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ dag_id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/eventLogs/:event_log_id',
    describeRoute({
      tags: ['Event Log'],
      summary: 'Get Event Log',
      operationId: 'get_event_log',
      security: [{ OAuth2PasswordBearer: [] }, { HTTPBearer: [] }],
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(EventLogResponseSchema)) },
          },
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Not Found',
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HTTPValidationErrorSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          event_log_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/eventLogs',
    describeRoute({
      tags: ['Event Log'],
      summary: 'Get Event Logs',
      description:
        'Get all Event Logs.\n\nSupports two pagination modes:\n\n**Offset (default):** use `limit` and `offset` query parameters. Returns `total_entries`.\n\n**Cursor:** pass `cursor` (empty string for the first page, then `next_cursor` from the response).\nWhen `cursor` is provided, `offset` is ignored and `total_entries` is capped at\n`total_entries_limit` (a value equal to that limit means at least that many events match).\n``next_cursor`` is ``null`` when there are no more pages; ``previous_cursor`` is ``null`` on\nthe first page.',
      operationId: 'get_event_logs',
      security: [{ OAuth2PasswordBearer: [] }, { HTTPBearer: [] }],
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(EventLogCollectionResponseSchema)),
            },
          },
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Bad Request',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Forbidden',
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HTTPValidationErrorSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          region_id: Type.Optional(Type.Union([Type.String({ format: 'uuid' }), Type.Null()])),
          region_index: Type.Optional(
            Type.Union([
              Codec(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= -1,
                  () => 'must be >= -1',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
              Type.Null(),
            ]),
          ),
          cursor: Type.Optional(
            Type.Union([Type.String(), Type.Null()], {
              description:
                'Cursor for keyset-based pagination. Pass an empty string for the first page, then use ``next_cursor`` from the response. When ``cursor`` is provided, ``offset`` is ignored.',
            }),
          ),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '50' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          order_by: Type.Optional(
            Type.Array(Type.String(), {
              description:
                'Attributes to order by, multi criteria sort is supported. Prefix with `-` for descending order. Supported attributes: `id, dttm, dag_id, task_id, run_id, event, logical_date, owner, owner_display_name, extra, when, event_log_id`',
              default: ['id'],
            }),
          ),
          dag_id: Type.Optional(Type.Union([Type.String(), Type.Null()])),
          task_id: Type.Optional(Type.Union([Type.String(), Type.Null()])),
          task_instance_id: Type.Optional(
            Type.Union([Type.String({ format: 'uuid' }), Type.Null()]),
          ),
          run_id: Type.Optional(Type.Union([Type.String(), Type.Null()])),
          map_index: Type.Optional(
            Type.Union([
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
              Type.Null(),
            ]),
          ),
          try_number: Type.Optional(
            Type.Union([
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
              Type.Null(),
            ]),
          ),
          owner: Type.Optional(Type.Union([Type.String(), Type.Null()])),
          event: Type.Optional(Type.Union([Type.String(), Type.Null()])),
          excluded_events: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
          included_events: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
          before: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
          after: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
          dag_id_pattern: Type.Optional(
            Type.Union([Type.String(), Type.Null()], {
              description:
                'Case-insensitive substring match (SQL `ILIKE`). Slower than `dag_id_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
            }),
          ),
          task_id_pattern: Type.Optional(
            Type.Union([Type.String(), Type.Null()], {
              description:
                'Case-insensitive substring match (SQL `ILIKE`). Slower than `task_id_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
            }),
          ),
          run_id_pattern: Type.Optional(
            Type.Union([Type.String(), Type.Null()], {
              description:
                'Case-insensitive substring match (SQL `ILIKE`). Slower than `run_id_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
            }),
          ),
          owner_pattern: Type.Optional(
            Type.Union([Type.String(), Type.Null()], {
              description:
                'Case-insensitive substring match (SQL `ILIKE`). Slower than `owner_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
            }),
          ),
          owner_display_name_pattern: Type.Optional(
            Type.Union([Type.String(), Type.Null()], {
              description:
                'Case-insensitive substring match (SQL `ILIKE`). Slower than `owner_display_name_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
            }),
          ),
          event_pattern: Type.Optional(
            Type.Union([Type.String(), Type.Null()], {
              description:
                'Case-insensitive substring match (SQL `ILIKE`). Slower than `event_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
            }),
          ),
          dag_id_prefix_pattern: Type.Optional(
            Type.Union([Type.String(), Type.Null()], {
              description:
                'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
            }),
          ),
          task_id_prefix_pattern: Type.Optional(
            Type.Union([Type.String(), Type.Null()], {
              description:
                'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
            }),
          ),
          run_id_prefix_pattern: Type.Optional(
            Type.Union([Type.String(), Type.Null()], {
              description:
                'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
            }),
          ),
          owner_prefix_pattern: Type.Optional(
            Type.Union([Type.String(), Type.Null()], {
              description:
                'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
            }),
          ),
          owner_display_name_prefix_pattern: Type.Optional(
            Type.Union([Type.String(), Type.Null()], {
              description:
                'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
            }),
          ),
          event_prefix_pattern: Type.Optional(
            Type.Union([Type.String(), Type.Null()], {
              description:
                'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
            }),
          ),
          teams: Type.Optional(Type.Array(Type.String())),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/dags/:dag_id/dagRuns/:dag_run_id/taskInstances/:task_id/links',
    describeRoute({
      tags: ['Extra Links', 'Task Instance'],
      summary: 'Get Extra Links',
      description: 'Get extra links for task instance.',
      operationId: 'get_extra_links',
      security: [{ OAuth2PasswordBearer: [] }, { HTTPBearer: [] }],
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ExtraLinkCollectionResponseSchema)),
            },
          },
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Bad Request',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Not Found',
        },
        '409': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Conflict',
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HTTPValidationErrorSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ dag_id: Type.String(), dag_run_id: Type.String(), task_id: Type.String() }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          map_index: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '-1' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          region_id: Type.Optional(Type.Union([Type.String({ format: 'uuid' }), Type.Null()])),
          region_index: Type.Optional(
            Type.Union([
              Codec(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= -1,
                  () => 'must be >= -1',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
              Type.Null(),
            ]),
          ),
          try_number: Type.Optional(
            Type.Union([
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
              Type.Null(),
            ]),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/importErrors/:import_error_id',
    describeRoute({
      tags: ['Import Error'],
      summary: 'Get Import Error',
      description: 'Get an import error.',
      operationId: 'get_import_error',
      security: [{ OAuth2PasswordBearer: [] }, { HTTPBearer: [] }],
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ImportErrorResponseSchema)) },
          },
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Not Found',
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HTTPValidationErrorSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          import_error_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/importErrors',
    describeRoute({
      tags: ['Import Error'],
      summary: 'Get Import Errors',
      description: 'Get all import errors.',
      operationId: 'get_import_errors',
      security: [{ OAuth2PasswordBearer: [] }, { HTTPBearer: [] }],
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ImportErrorCollectionResponseSchema)),
            },
          },
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Forbidden',
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HTTPValidationErrorSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '50' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          order_by: Type.Optional(
            Type.Array(Type.String(), {
              description:
                'Attributes to order by, multi criteria sort is supported. Prefix with `-` for descending order. Supported attributes: `id, timestamp, filename, source_reference, bundle_name, stacktrace, import_error_id`',
              default: ['id'],
            }),
          ),
          filename_pattern: Type.Optional(
            Type.Union([Type.String(), Type.Null()], {
              description:
                'Case-insensitive substring match (SQL `ILIKE`). Slower than `filename_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
            }),
          ),
          filename_prefix_pattern: Type.Optional(
            Type.Union([Type.String(), Type.Null()], {
              description:
                'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
            }),
          ),
          filename: Type.Optional(
            Type.Union([Type.String(), Type.Null()], {
              description:
                'Exact filename match. Returns only the import error for this specific file path.',
            }),
          ),
          bundle_name: Type.Optional(
            Type.Union([Type.String(), Type.Null()], {
              description:
                'Exact bundle name match. Returns only import errors from this specific bundle.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/jobs',
    describeRoute({
      tags: ['Job'],
      summary: 'Get Jobs',
      description: 'Get all jobs.',
      operationId: 'get_jobs',
      security: [{ OAuth2PasswordBearer: [] }, { HTTPBearer: [] }],
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(JobCollectionResponseSchema)),
            },
          },
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Bad Request',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Forbidden',
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HTTPValidationErrorSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          start_date_gte: Type.Optional(
            Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
          ),
          start_date_gt: Type.Optional(
            Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
          ),
          start_date_lte: Type.Optional(
            Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
          ),
          start_date_lt: Type.Optional(
            Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
          ),
          end_date_gte: Type.Optional(
            Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
          ),
          end_date_gt: Type.Optional(
            Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
          ),
          end_date_lte: Type.Optional(
            Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
          ),
          end_date_lt: Type.Optional(
            Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
          ),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '50' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          order_by: Type.Optional(
            Type.Array(Type.String(), {
              description:
                'Attributes to order by, multi criteria sort is supported. Prefix with `-` for descending order. Supported attributes: `id, dag_id, state, job_type, start_date, end_date, latest_heartbeat, executor_class, hostname, unixname`',
              default: ['id'],
            }),
          ),
          job_state: Type.Optional(Type.Union([Type.String(), Type.Null()])),
          dag_id: Type.Optional(Type.Union([Type.String(), Type.Null()])),
          job_type: Type.Optional(Type.Union([Type.String(), Type.Null()])),
          hostname: Type.Optional(Type.Union([Type.String(), Type.Null()])),
          executor_class: Type.Optional(Type.Union([Type.String(), Type.Null()])),
          teams: Type.Optional(Type.Array(Type.String())),
          is_alive: Type.Optional(
            Type.Union([
              Codec(
                Type.String({
                  pattern:
                    '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                }),
              )
                .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                .Encode((value) => (value ? 'true' : 'false')),
              Type.Null(),
            ]),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/plugins',
    describeRoute({
      tags: ['Plugin'],
      summary: 'Get Plugins',
      operationId: 'get_plugins',
      security: [{ OAuth2PasswordBearer: [] }, { HTTPBearer: [] }],
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(PluginCollectionResponseSchema)),
            },
          },
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Forbidden',
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HTTPValidationErrorSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '50' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/plugins/importErrors',
    describeRoute({
      tags: ['Plugin'],
      summary: 'Import Errors',
      operationId: 'import_errors',
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(PluginImportErrorCollectionResponseSchema)),
            },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
        },
        '403': {
          description: 'Forbidden',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
        },
      },
      security: [{ OAuth2PasswordBearer: [] }, { HTTPBearer: [] }],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/pools/:pool_name',
    describeRoute({
      tags: ['Pool'],
      summary: 'Get Pool',
      description: 'Get a pool.',
      operationId: 'get_pool',
      security: [{ OAuth2PasswordBearer: [] }, { HTTPBearer: [] }],
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PoolResponseSchema)) },
          },
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Not Found',
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HTTPValidationErrorSchema)) },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ pool_name: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/pools/:pool_name',
    describeRoute({
      tags: ['Pool'],
      summary: 'Delete Pool',
      description: 'Delete a pool entry.',
      operationId: 'delete_pool',
      security: [{ OAuth2PasswordBearer: [] }, { HTTPBearer: [] }],
      responses: {
        '204': { description: 'Successful Response' },
        '400': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Bad Request',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Not Found',
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HTTPValidationErrorSchema)) },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ pool_name: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/pools/:pool_name',
    describeRoute({
      tags: ['Pool'],
      summary: 'Patch Pool',
      description: 'Update a Pool.',
      operationId: 'patch_pool',
      security: [{ OAuth2PasswordBearer: [] }, { HTTPBearer: [] }],
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PoolResponseSchema)) },
          },
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Bad Request',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Not Found',
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HTTPValidationErrorSchema)) },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ pool_name: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          update_mask: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(PoolPatchBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/pools',
    describeRoute({
      tags: ['Pool'],
      summary: 'Get Pools',
      description: 'Get all pools entries.',
      operationId: 'get_pools',
      security: [{ OAuth2PasswordBearer: [] }, { HTTPBearer: [] }],
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(PoolCollectionResponseSchema)),
            },
          },
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Forbidden',
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HTTPValidationErrorSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '50' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          order_by: Type.Optional(
            Type.Array(Type.String(), {
              description:
                'Attributes to order by, multi criteria sort is supported. Prefix with `-` for descending order. Supported attributes: `id, pool, name`',
              default: ['id'],
            }),
          ),
          pool_name_pattern: Type.Optional(
            Type.Union([Type.String(), Type.Null()], {
              description:
                'Case-insensitive substring match (SQL `ILIKE`). Slower than `pool_name_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
            }),
          ),
          pool_name_prefix_pattern: Type.Optional(
            Type.Union([Type.String(), Type.Null()], {
              description:
                'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/pools',
    describeRoute({
      tags: ['Pool'],
      summary: 'Post Pool',
      description: 'Create a Pool.',
      operationId: 'post_pool',
      security: [{ OAuth2PasswordBearer: [] }, { HTTPBearer: [] }],
      responses: {
        '201': {
          description: 'Successful Response',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PoolResponseSchema)) },
          },
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Forbidden',
        },
        '409': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Conflict',
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HTTPValidationErrorSchema)) },
          },
        },
      },
    }),
    validator('json', toStandardSchemaV1(PoolBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/pools',
    describeRoute({
      tags: ['Pool'],
      summary: 'Bulk Pools',
      description: 'Bulk create, update, and delete pools.',
      operationId: 'bulk_pools',
      security: [{ OAuth2PasswordBearer: [] }, { HTTPBearer: [] }],
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BulkResponseSchema)) },
          },
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Forbidden',
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HTTPValidationErrorSchema)) },
          },
        },
      },
    }),
    validator('json', toStandardSchemaV1(BulkBodyPoolBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/providers',
    describeRoute({
      tags: ['Provider'],
      summary: 'Get Providers',
      description: 'Get providers.',
      operationId: 'get_providers',
      security: [{ OAuth2PasswordBearer: [] }, { HTTPBearer: [] }],
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ProviderCollectionResponseSchema)),
            },
          },
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Forbidden',
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HTTPValidationErrorSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '50' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/providers/:provider_name',
    describeRoute({
      tags: ['Provider'],
      summary: 'Get Provider',
      description: 'Get detailed information about an installed provider.',
      operationId: 'get_provider',
      security: [{ OAuth2PasswordBearer: [] }, { HTTPBearer: [] }],
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ProviderDetailsResponseSchema)),
            },
          },
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Not Found',
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HTTPValidationErrorSchema)) },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ provider_name: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/assets/:asset_id/state-store',
    describeRoute({
      tags: ['Asset State Store'],
      summary: 'List Asset State Store',
      description: 'List all state store entries for an asset.',
      operationId: 'list_asset_state_store',
      security: [{ OAuth2PasswordBearer: [] }, { HTTPBearer: [] }],
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AssetStateStoreCollectionResponseSchema)),
            },
          },
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Not Found',
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HTTPValidationErrorSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          asset_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '50' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/assets/:asset_id/state-store',
    describeRoute({
      tags: ['Asset State Store'],
      summary: 'Clear Asset State Store',
      description: 'Delete all state store keys for an asset.',
      operationId: 'clear_asset_state_store',
      security: [{ OAuth2PasswordBearer: [] }, { HTTPBearer: [] }],
      responses: {
        '204': { description: 'Successful Response' },
        '401': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Not Found',
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HTTPValidationErrorSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          asset_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/assets/:asset_id/state-store/:key',
    describeRoute({
      tags: ['Asset State Store'],
      summary: 'Get Asset State Store',
      description: 'Get a single asset state store entry.',
      operationId: 'get_asset_state_store',
      security: [{ OAuth2PasswordBearer: [] }, { HTTPBearer: [] }],
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AssetStateStoreResponseSchema)),
            },
          },
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Not Found',
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HTTPValidationErrorSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          key: Type.String(),
          asset_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/assets/:asset_id/state-store/:key',
    describeRoute({
      tags: ['Asset State Store'],
      summary: 'Set Asset State Store',
      description: 'Set an asset state store value. Creates or overwrites the key.',
      operationId: 'set_asset_state_store',
      security: [{ OAuth2PasswordBearer: [] }, { HTTPBearer: [] }],
      responses: {
        '204': { description: 'Successful Response' },
        '401': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Not Found',
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HTTPValidationErrorSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          key: Type.String(),
          asset_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(AssetStateStoreBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/assets/:asset_id/state-store/:key',
    describeRoute({
      tags: ['Asset State Store'],
      summary: 'Delete Asset State Store',
      description: 'Delete a single asset state store key. No-op if the key does not exist.',
      operationId: 'delete_asset_state_store',
      security: [{ OAuth2PasswordBearer: [] }, { HTTPBearer: [] }],
      responses: {
        '204': { description: 'Successful Response' },
        '401': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Not Found',
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HTTPValidationErrorSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          key: Type.String(),
          asset_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/dags/:dag_id/dagRuns/:dag_run_id/taskInstances/:task_id/state-store',
    describeRoute({
      tags: ['Task State Store'],
      summary: 'List Task State Store',
      description: 'List all task state store entries for a task instance.',
      operationId: 'list_task_state_store',
      security: [{ OAuth2PasswordBearer: [] }, { HTTPBearer: [] }],
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TaskStateStoreCollectionResponseSchema)),
            },
          },
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Bad Request',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Not Found',
        },
        '409': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Conflict',
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HTTPValidationErrorSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ dag_id: Type.String(), dag_run_id: Type.String(), task_id: Type.String() }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          map_index: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '-1' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          region_id: Type.Optional(Type.Union([Type.String({ format: 'uuid' }), Type.Null()])),
          region_index: Type.Optional(
            Type.Union([
              Codec(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= -1,
                  () => 'must be >= -1',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
              Type.Null(),
            ]),
          ),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '50' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          include_reserved: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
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
  .delete(
    '/api/v2/dags/:dag_id/dagRuns/:dag_run_id/taskInstances/:task_id/state-store',
    describeRoute({
      tags: ['Task State Store'],
      summary: 'Clear Task State Store',
      description:
        'Delete all task state store keys for a task instance.\n\nWhen ``all_map_indices=true``, state store is cleared for every map index of the task and\nthe ``map_index`` parameter is ignored.',
      operationId: 'clear_task_state_store',
      security: [{ OAuth2PasswordBearer: [] }, { HTTPBearer: [] }],
      responses: {
        '204': { description: 'Successful Response' },
        '400': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Bad Request',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Not Found',
        },
        '409': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Conflict',
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HTTPValidationErrorSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ dag_id: Type.String(), dag_run_id: Type.String(), task_id: Type.String() }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          map_index: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '-1' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= -1,
                () => 'must be >= -1',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          region_id: Type.Optional(Type.Union([Type.String({ format: 'uuid' }), Type.Null()])),
          region_index: Type.Optional(
            Type.Union([
              Codec(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= -1,
                  () => 'must be >= -1',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
              Type.Null(),
            ]),
          ),
          all_map_indices: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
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
  .get(
    '/api/v2/dags/:dag_id/dagRuns/:dag_run_id/taskInstances/:task_id/state-store/:key',
    describeRoute({
      tags: ['Task State Store'],
      summary: 'Get Task State Store',
      description: 'Get a single task state store entry.',
      operationId: 'get_task_state_store',
      security: [{ OAuth2PasswordBearer: [] }, { HTTPBearer: [] }],
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TaskStateStoreResponseSchema)),
            },
          },
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Bad Request',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Not Found',
        },
        '409': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Conflict',
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HTTPValidationErrorSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          key: Type.String(),
          dag_id: Type.String(),
          dag_run_id: Type.String(),
          task_id: Type.String(),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          map_index: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '-1' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          region_id: Type.Optional(Type.Union([Type.String({ format: 'uuid' }), Type.Null()])),
          region_index: Type.Optional(
            Type.Union([
              Codec(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= -1,
                  () => 'must be >= -1',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
              Type.Null(),
            ]),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/dags/:dag_id/dagRuns/:dag_run_id/taskInstances/:task_id/state-store/:key',
    describeRoute({
      tags: ['Task State Store'],
      summary: 'Set Task State Store',
      description: 'Set a task state store value. Creates or overwrites the key.',
      operationId: 'set_task_state_store',
      security: [{ OAuth2PasswordBearer: [] }, { HTTPBearer: [] }],
      responses: {
        '204': { description: 'Successful Response' },
        '400': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Bad Request',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Not Found',
        },
        '409': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Conflict',
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HTTPValidationErrorSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          key: Type.String(),
          dag_id: Type.String(),
          dag_run_id: Type.String(),
          task_id: Type.String(),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          map_index: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '-1' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          region_id: Type.Optional(Type.Union([Type.String({ format: 'uuid' }), Type.Null()])),
          region_index: Type.Optional(
            Type.Union([
              Codec(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= -1,
                  () => 'must be >= -1',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
              Type.Null(),
            ]),
          ),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(TaskStateStoreBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/dags/:dag_id/dagRuns/:dag_run_id/taskInstances/:task_id/state-store/:key',
    describeRoute({
      tags: ['Task State Store'],
      summary: 'Delete Task State Store',
      description: 'Delete a single task state store key. No-op if the key does not exist.',
      operationId: 'delete_task_state_store',
      security: [{ OAuth2PasswordBearer: [] }, { HTTPBearer: [] }],
      responses: {
        '204': { description: 'Successful Response' },
        '400': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Bad Request',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Not Found',
        },
        '409': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Conflict',
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HTTPValidationErrorSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          key: Type.String(),
          dag_id: Type.String(),
          dag_run_id: Type.String(),
          task_id: Type.String(),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          map_index: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '-1' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          region_id: Type.Optional(Type.Union([Type.String({ format: 'uuid' }), Type.Null()])),
          region_index: Type.Optional(
            Type.Union([
              Codec(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= -1,
                  () => 'must be >= -1',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
              Type.Null(),
            ]),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/dags/:dag_id/dagRuns/:dag_run_id/taskInstances/:task_id/state-store/:key',
    describeRoute({
      tags: ['Task State Store'],
      summary: 'Patch Task State Store',
      description: 'Update the value of an existing task state store key.',
      operationId: 'patch_task_state_store',
      security: [{ OAuth2PasswordBearer: [] }, { HTTPBearer: [] }],
      responses: {
        '200': {
          description: 'Successful Response',
          content: { 'application/json': { schema: {} } },
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Bad Request',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Not Found',
        },
        '409': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Conflict',
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HTTPValidationErrorSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          key: Type.String(),
          dag_id: Type.String(),
          dag_run_id: Type.String(),
          task_id: Type.String(),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          map_index: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '-1' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          region_id: Type.Optional(Type.Union([Type.String({ format: 'uuid' }), Type.Null()])),
          region_index: Type.Optional(
            Type.Union([
              Codec(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= -1,
                  () => 'must be >= -1',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
              Type.Null(),
            ]),
          ),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(TaskStateStorePatchBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/dags/:dag_id/dagRuns/:dag_run_id/taskInstances/:task_id/xcomEntries/:xcom_key',
    describeRoute({
      tags: ['XCom'],
      summary: 'Get Xcom Entry',
      description: 'Get an XCom entry.',
      operationId: 'get_xcom_entry',
      security: [{ OAuth2PasswordBearer: [] }, { HTTPBearer: [] }],
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Union([XComResponseNativeSchema, XComResponseStringSchema]),
                ),
              ),
            },
          },
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Bad Request',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Not Found',
        },
        '409': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Conflict',
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HTTPValidationErrorSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          dag_id: Type.String(),
          task_id: Type.String(),
          dag_run_id: Type.String(),
          xcom_key: Type.String(),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          map_index: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '-1' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          region_id: Type.Optional(Type.Union([Type.String({ format: 'uuid' }), Type.Null()])),
          region_index: Type.Optional(
            Type.Union([
              Codec(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= -1,
                  () => 'must be >= -1',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
              Type.Null(),
            ]),
          ),
          deserialize: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          stringify: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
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
  .delete(
    '/api/v2/dags/:dag_id/dagRuns/:dag_run_id/taskInstances/:task_id/xcomEntries/:xcom_key',
    describeRoute({
      tags: ['XCom'],
      summary: 'Delete Xcom Entry',
      description: 'Delete an XCom entry.',
      operationId: 'delete_xcom_entry',
      security: [{ OAuth2PasswordBearer: [] }, { HTTPBearer: [] }],
      responses: {
        '204': { description: 'Successful Response' },
        '400': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Bad Request',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Not Found',
        },
        '409': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Conflict',
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HTTPValidationErrorSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          dag_id: Type.String(),
          task_id: Type.String(),
          dag_run_id: Type.String(),
          xcom_key: Type.String(),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          map_index: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '-1' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          region_id: Type.Optional(Type.Union([Type.String({ format: 'uuid' }), Type.Null()])),
          region_index: Type.Optional(
            Type.Union([
              Codec(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= -1,
                  () => 'must be >= -1',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
              Type.Null(),
            ]),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/dags/:dag_id/dagRuns/:dag_run_id/taskInstances/:task_id/xcomEntries/:xcom_key',
    describeRoute({
      tags: ['XCom'],
      summary: 'Update Xcom Entry',
      description: 'Update an existing XCom entry.',
      operationId: 'update_xcom_entry',
      security: [{ OAuth2PasswordBearer: [] }, { HTTPBearer: [] }],
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(XComResponseNativeSchema)) },
          },
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Bad Request',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Not Found',
        },
        '409': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Conflict',
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HTTPValidationErrorSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          dag_id: Type.String(),
          task_id: Type.String(),
          dag_run_id: Type.String(),
          xcom_key: Type.String(),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(XComUpdateBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/dags/:dag_id/dagRuns/:dag_run_id/taskInstances/:task_id/xcomEntries',
    describeRoute({
      tags: ['XCom'],
      summary: 'Get Xcom Entries',
      description:
        'Get all XCom entries.\n\nThis endpoint allows specifying `~` as the dag_id, dag_run_id, task_id to retrieve XCom entries for all Dags.',
      operationId: 'get_xcom_entries',
      security: [{ OAuth2PasswordBearer: [] }, { HTTPBearer: [] }],
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(XComCollectionResponseSchema)),
            },
          },
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Bad Request',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Not Found',
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HTTPValidationErrorSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ dag_id: Type.String(), dag_run_id: Type.String(), task_id: Type.String() }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          xcom_key: Type.Optional(Type.Union([Type.String(), Type.Null()])),
          map_index: Type.Optional(
            Type.Union([
              Codec(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= -1,
                  () => 'must be >= -1',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
              Type.Null(),
            ]),
          ),
          region_id: Type.Optional(Type.Union([Type.String({ format: 'uuid' }), Type.Null()])),
          region_index: Type.Optional(
            Type.Union([
              Codec(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= -1,
                  () => 'must be >= -1',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
              Type.Null(),
            ]),
          ),
          exclude_internal_keys: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '50' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          xcom_key_pattern: Type.Optional(
            Type.Union([Type.String(), Type.Null()], {
              description:
                'Case-insensitive substring match (SQL `ILIKE`). Slower than `xcom_key_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
            }),
          ),
          xcom_key_prefix_pattern: Type.Optional(
            Type.Union([Type.String(), Type.Null()], {
              description:
                'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
            }),
          ),
          dag_display_name_pattern: Type.Optional(
            Type.Union([Type.String(), Type.Null()], {
              description:
                'Case-insensitive substring match (SQL `ILIKE`). Slower than `dag_display_name_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
            }),
          ),
          dag_display_name_prefix_pattern: Type.Optional(
            Type.Union([Type.String(), Type.Null()], {
              description:
                'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
            }),
          ),
          run_id_pattern: Type.Optional(
            Type.Union([Type.String(), Type.Null()], {
              description:
                'Case-insensitive substring match (SQL `ILIKE`). Slower than `run_id_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
            }),
          ),
          run_id_prefix_pattern: Type.Optional(
            Type.Union([Type.String(), Type.Null()], {
              description:
                'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
            }),
          ),
          task_id_pattern: Type.Optional(
            Type.Union([Type.String(), Type.Null()], {
              description:
                'Case-insensitive substring match (SQL `ILIKE`). Slower than `task_id_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
            }),
          ),
          task_id_prefix_pattern: Type.Optional(
            Type.Union([Type.String(), Type.Null()], {
              description:
                'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
            }),
          ),
          map_index_filter: Type.Optional(
            Type.Union([
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
              Type.Null(),
            ]),
          ),
          logical_date_gte: Type.Optional(
            Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
          ),
          logical_date_gt: Type.Optional(
            Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
          ),
          logical_date_lte: Type.Optional(
            Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
          ),
          logical_date_lt: Type.Optional(
            Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
          ),
          run_after_gte: Type.Optional(
            Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
          ),
          run_after_gt: Type.Optional(
            Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
          ),
          run_after_lte: Type.Optional(
            Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
          ),
          run_after_lt: Type.Optional(
            Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
          ),
          teams: Type.Optional(Type.Array(Type.String())),
          order_by: Type.Optional(
            Type.Array(Type.String(), {
              description:
                'Attributes to order by, multi criteria sort is supported. Prefix with `-` for descending order. Supported attributes: `key, dag_id, run_id, task_id, map_index, region_id, region_index, timestamp, run_after`',
              default: ['dag_id', 'task_id', 'run_id', 'region_id', 'region_index', 'key'],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/dags/:dag_id/dagRuns/:dag_run_id/taskInstances/:task_id/xcomEntries',
    describeRoute({
      tags: ['XCom'],
      summary: 'Create Xcom Entry',
      description: 'Create an XCom entry.',
      operationId: 'create_xcom_entry',
      security: [{ OAuth2PasswordBearer: [] }, { HTTPBearer: [] }],
      responses: {
        '201': {
          description: 'Successful Response',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(XComResponseNativeSchema)) },
          },
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Bad Request',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Not Found',
        },
        '409': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Conflict',
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HTTPValidationErrorSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ dag_id: Type.String(), task_id: Type.String(), dag_run_id: Type.String() }),
      ),
    ),
    validator('json', toStandardSchemaV1(XComCreateBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/dags/:dag_id/dagRuns/:dag_run_id/taskInstances/:task_id',
    describeRoute({
      tags: ['Task Instance'],
      summary: 'Get Task Instance',
      description: 'Get task instance.',
      operationId: 'get_task_instance',
      security: [{ OAuth2PasswordBearer: [] }, { HTTPBearer: [] }],
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TaskInstanceResponseSchema)),
            },
          },
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Bad Request',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Not Found',
        },
        '409': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Conflict',
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HTTPValidationErrorSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ dag_id: Type.String(), dag_run_id: Type.String(), task_id: Type.String() }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          region_id: Type.Optional(Type.Union([Type.String({ format: 'uuid' }), Type.Null()])),
          region_index: Type.Optional(
            Type.Union([
              Codec(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= -1,
                  () => 'must be >= -1',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
              Type.Null(),
            ]),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/dags/:dag_id/dagRuns/:dag_run_id/taskInstances/:task_id',
    describeRoute({
      tags: ['Task Instance'],
      summary: 'Delete Task Instance',
      description: 'Delete a task instance.',
      operationId: 'delete_task_instance',
      security: [{ OAuth2PasswordBearer: [] }, { HTTPBearer: [] }],
      responses: {
        '200': {
          description: 'Successful Response',
          content: { 'application/json': { schema: {} } },
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Bad Request',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Not Found',
        },
        '409': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Conflict',
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HTTPValidationErrorSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ dag_id: Type.String(), dag_run_id: Type.String(), task_id: Type.String() }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          map_index: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '-1' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          region_id: Type.Optional(Type.Union([Type.String({ format: 'uuid' }), Type.Null()])),
          region_index: Type.Optional(
            Type.Union([
              Codec(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= -1,
                  () => 'must be >= -1',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
              Type.Null(),
            ]),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/dags/:dag_id/dagRuns/:dag_run_id/taskInstances/:task_id',
    describeRoute({
      tags: ['Task Instance'],
      summary: 'Patch Task Instance',
      description: 'Update a task instance.',
      operationId: 'patch_task_instance',
      security: [{ OAuth2PasswordBearer: [] }, { HTTPBearer: [] }],
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TaskInstanceCollectionResponseSchema)),
            },
          },
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Bad Request',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Not Found',
        },
        '409': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Conflict',
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HTTPValidationErrorSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ dag_id: Type.String(), dag_run_id: Type.String(), task_id: Type.String() }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          map_index: Type.Optional(
            Type.Union([
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
              Type.Null(),
            ]),
          ),
          update_mask: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
          region_id: Type.Optional(Type.Union([Type.String({ format: 'uuid' }), Type.Null()])),
          region_index: Type.Optional(
            Type.Union([
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
              Type.Null(),
            ]),
          ),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(PatchTaskInstanceBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/dags/:dag_id/dagRuns/:dag_run_id/taskInstances/:task_id/listMapped',
    describeRoute({
      tags: ['Task Instance'],
      summary: 'Get Mapped Task Instances',
      description: 'Get list of mapped task instances.',
      operationId: 'get_mapped_task_instances',
      security: [{ OAuth2PasswordBearer: [] }, { HTTPBearer: [] }],
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TaskInstanceCollectionResponseSchema)),
            },
          },
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Bad Request',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Not Found',
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HTTPValidationErrorSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ dag_id: Type.String(), dag_run_id: Type.String(), task_id: Type.String() }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          region_id: Type.Optional(Type.Union([Type.String({ format: 'uuid' }), Type.Null()])),
          region_index: Type.Optional(
            Type.Union([
              Codec(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= -1,
                  () => 'must be >= -1',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
              Type.Null(),
            ]),
          ),
          run_after_gte: Type.Optional(
            Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
          ),
          run_after_gt: Type.Optional(
            Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
          ),
          run_after_lte: Type.Optional(
            Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
          ),
          run_after_lt: Type.Optional(
            Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
          ),
          logical_date_gte: Type.Optional(
            Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
          ),
          logical_date_gt: Type.Optional(
            Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
          ),
          logical_date_lte: Type.Optional(
            Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
          ),
          logical_date_lt: Type.Optional(
            Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
          ),
          start_date_gte: Type.Optional(
            Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
          ),
          start_date_gt: Type.Optional(
            Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
          ),
          start_date_lte: Type.Optional(
            Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
          ),
          start_date_lt: Type.Optional(
            Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
          ),
          end_date_gte: Type.Optional(
            Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
          ),
          end_date_gt: Type.Optional(
            Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
          ),
          end_date_lte: Type.Optional(
            Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
          ),
          end_date_lt: Type.Optional(
            Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
          ),
          updated_at_gte: Type.Optional(
            Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
          ),
          updated_at_gt: Type.Optional(
            Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
          ),
          updated_at_lte: Type.Optional(
            Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
          ),
          updated_at_lt: Type.Optional(
            Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
          ),
          duration_gte: Type.Optional(
            Type.Union([
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                  (value) => Number.isFinite(Number(value)),
                  () => 'must be a finite number',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
              Type.Null(),
            ]),
          ),
          duration_gt: Type.Optional(
            Type.Union([
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                  (value) => Number.isFinite(Number(value)),
                  () => 'must be a finite number',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
              Type.Null(),
            ]),
          ),
          duration_lte: Type.Optional(
            Type.Union([
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                  (value) => Number.isFinite(Number(value)),
                  () => 'must be a finite number',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
              Type.Null(),
            ]),
          ),
          duration_lt: Type.Optional(
            Type.Union([
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                  (value) => Number.isFinite(Number(value)),
                  () => 'must be a finite number',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
              Type.Null(),
            ]),
          ),
          state: Type.Optional(Type.Array(Type.String())),
          pool: Type.Optional(Type.Array(Type.String())),
          pool_name_pattern: Type.Optional(
            Type.Union([Type.String(), Type.Null()], {
              description:
                'Case-insensitive substring match (SQL `ILIKE`). Slower than `pool_name_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
            }),
          ),
          pool_name_prefix_pattern: Type.Optional(
            Type.Union([Type.String(), Type.Null()], {
              description:
                'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
            }),
          ),
          queue: Type.Optional(Type.Array(Type.String())),
          queue_name_pattern: Type.Optional(
            Type.Union([Type.String(), Type.Null()], {
              description:
                'Case-insensitive substring match (SQL `ILIKE`). Slower than `queue_name_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
            }),
          ),
          queue_name_prefix_pattern: Type.Optional(
            Type.Union([Type.String(), Type.Null()], {
              description:
                'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
            }),
          ),
          executor: Type.Optional(Type.Array(Type.String())),
          version_number: Type.Optional(
            Type.Array(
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
          ),
          try_number: Type.Optional(
            Type.Array(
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
          ),
          operator: Type.Optional(Type.Array(Type.String())),
          operator_name_pattern: Type.Optional(
            Type.Union([Type.String(), Type.Null()], {
              description:
                'Case-insensitive substring match (SQL `ILIKE`). Slower than `operator_name_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
            }),
          ),
          operator_name_prefix_pattern: Type.Optional(
            Type.Union([Type.String(), Type.Null()], {
              description:
                'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
            }),
          ),
          map_index: Type.Optional(
            Type.Array(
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
          ),
          rendered_map_index_pattern: Type.Optional(
            Type.Union([Type.String(), Type.Null()], {
              description:
                'Case-insensitive substring match (SQL `ILIKE`). Slower than `rendered_map_index_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
            }),
          ),
          rendered_map_index_prefix_pattern: Type.Optional(
            Type.Union([Type.String(), Type.Null()], {
              description:
                'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
            }),
          ),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '50' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          order_by: Type.Optional(
            Type.Array(Type.String(), {
              description:
                'Attributes to order by, multi criteria sort is supported. Prefix with `-` for descending order. Supported attributes: `id, state, duration, start_date, end_date, map_index, try_number, logical_date, run_after, data_interval_start, data_interval_end, rendered_map_index, operator`',
              default: ['map_index'],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/dags/:dag_id/dagRuns/:dag_run_id/taskInstances/:task_id/:map_index/dependencies',
    describeRoute({
      tags: ['Task Instance'],
      summary: 'Get Task Instance Dependencies',
      description: 'Get dependencies blocking task from getting scheduled.',
      operationId: 'get_task_instance_dependencies_by_map_index',
      security: [{ OAuth2PasswordBearer: [] }, { HTTPBearer: [] }],
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TaskDependencyCollectionResponseSchema)),
            },
          },
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Bad Request',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Not Found',
        },
        '409': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Conflict',
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HTTPValidationErrorSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          dag_id: Type.String(),
          dag_run_id: Type.String(),
          task_id: Type.String(),
          map_index: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          region_id: Type.Optional(Type.Union([Type.String({ format: 'uuid' }), Type.Null()])),
          region_index: Type.Optional(
            Type.Union([
              Codec(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= -1,
                  () => 'must be >= -1',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
              Type.Null(),
            ]),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/dags/:dag_id/dagRuns/:dag_run_id/taskInstances/:task_id/dependencies',
    describeRoute({
      tags: ['Task Instance'],
      summary: 'Get Task Instance Dependencies',
      description: 'Get dependencies blocking task from getting scheduled.',
      operationId: 'get_task_instance_dependencies',
      security: [{ OAuth2PasswordBearer: [] }, { HTTPBearer: [] }],
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TaskDependencyCollectionResponseSchema)),
            },
          },
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Bad Request',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Not Found',
        },
        '409': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Conflict',
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HTTPValidationErrorSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ dag_id: Type.String(), dag_run_id: Type.String(), task_id: Type.String() }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          map_index: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '-1' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          region_id: Type.Optional(Type.Union([Type.String({ format: 'uuid' }), Type.Null()])),
          region_index: Type.Optional(
            Type.Union([
              Codec(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= -1,
                  () => 'must be >= -1',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
              Type.Null(),
            ]),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/dags/:dag_id/dagRuns/:dag_run_id/taskInstances/:task_id/tries',
    describeRoute({
      tags: ['Task Instance'],
      summary: 'Get Task Instance Tries',
      description:
        'Get list of task instances history.\n\nTries recorded before the task had regions are not included once it has them.',
      operationId: 'get_task_instance_tries',
      security: [{ OAuth2PasswordBearer: [] }, { HTTPBearer: [] }],
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TaskInstanceHistoryCollectionResponseSchema)),
            },
          },
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Bad Request',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Not Found',
        },
        '409': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Conflict',
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HTTPValidationErrorSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ dag_id: Type.String(), dag_run_id: Type.String(), task_id: Type.String() }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          map_index: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '-1' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          region_id: Type.Optional(Type.Union([Type.String({ format: 'uuid' }), Type.Null()])),
          region_index: Type.Optional(
            Type.Union([
              Codec(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= -1,
                  () => 'must be >= -1',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
              Type.Null(),
            ]),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/dags/:dag_id/dagRuns/:dag_run_id/taskInstances/:task_id/:map_index/tries',
    describeRoute({
      tags: ['Task Instance'],
      summary: 'Get Mapped Task Instance Tries',
      description:
        'Get list of task instances history for a mapped task instance.\n\nTries recorded before the task had regions are not included once it has them.',
      operationId: 'get_mapped_task_instance_tries',
      security: [{ OAuth2PasswordBearer: [] }, { HTTPBearer: [] }],
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TaskInstanceHistoryCollectionResponseSchema)),
            },
          },
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Bad Request',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Not Found',
        },
        '409': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Conflict',
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HTTPValidationErrorSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          dag_id: Type.String(),
          dag_run_id: Type.String(),
          task_id: Type.String(),
          map_index: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          region_id: Type.Optional(Type.Union([Type.String({ format: 'uuid' }), Type.Null()])),
          region_index: Type.Optional(
            Type.Union([
              Codec(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= -1,
                  () => 'must be >= -1',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
              Type.Null(),
            ]),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/dags/:dag_id/dagRuns/:dag_run_id/taskInstances/:task_id/:map_index',
    describeRoute({
      tags: ['Task Instance'],
      summary: 'Get Mapped Task Instance',
      description: 'Get task instance.',
      operationId: 'get_mapped_task_instance',
      security: [{ OAuth2PasswordBearer: [] }, { HTTPBearer: [] }],
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TaskInstanceResponseSchema)),
            },
          },
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Bad Request',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Not Found',
        },
        '409': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Conflict',
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HTTPValidationErrorSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          dag_id: Type.String(),
          dag_run_id: Type.String(),
          task_id: Type.String(),
          map_index: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          region_id: Type.Optional(Type.Union([Type.String({ format: 'uuid' }), Type.Null()])),
          region_index: Type.Optional(
            Type.Union([
              Codec(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= -1,
                  () => 'must be >= -1',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
              Type.Null(),
            ]),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/dags/:dag_id/dagRuns/:dag_run_id/taskInstances/:task_id/:map_index',
    describeRoute({
      tags: ['Task Instance'],
      summary: 'Patch Task Instance',
      description: 'Update a task instance.',
      operationId: 'patch_task_instance_by_map_index',
      security: [{ OAuth2PasswordBearer: [] }, { HTTPBearer: [] }],
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TaskInstanceCollectionResponseSchema)),
            },
          },
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Bad Request',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Not Found',
        },
        '409': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Conflict',
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HTTPValidationErrorSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          dag_id: Type.String(),
          dag_run_id: Type.String(),
          task_id: Type.String(),
          map_index: Type.Union([
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            Type.Null(),
          ]),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          update_mask: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
          region_id: Type.Optional(Type.Union([Type.String({ format: 'uuid' }), Type.Null()])),
          region_index: Type.Optional(
            Type.Union([
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
              Type.Null(),
            ]),
          ),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(PatchTaskInstanceBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/dags/:dag_id/dagRuns/:dag_run_id/taskInstances',
    describeRoute({
      tags: ['Task Instance'],
      summary: 'Get Task Instances',
      description:
        'Get list of task instances.\n\nThis endpoint allows specifying `~` as the dag_id, dag_run_id\nto retrieve task instances for all Dags and Dag runs.\n\nSupports two pagination modes:\n\n**Offset (default):** use `limit` and `offset` query parameters. Returns `total_entries`.\n\n**Cursor:** pass `cursor` (empty string for the first page, then `next_cursor` from the response).\nWhen `cursor` is provided, `offset` is ignored and `total_entries` is capped at\n`total_entries_limit` (a value equal to that limit means at least that many task instances\nmatch). ``next_cursor`` is ``null`` when there are no more pages; ``previous_cursor`` is\n``null`` on the first page.',
      operationId: 'get_task_instances',
      security: [{ OAuth2PasswordBearer: [] }, { HTTPBearer: [] }],
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TaskInstanceCollectionResponseSchema)),
            },
          },
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Bad Request',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Not Found',
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HTTPValidationErrorSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ dag_id: Type.String(), dag_run_id: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          region_id: Type.Optional(Type.Union([Type.String({ format: 'uuid' }), Type.Null()])),
          region_index: Type.Optional(
            Type.Union([
              Codec(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= -1,
                  () => 'must be >= -1',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
              Type.Null(),
            ]),
          ),
          loop_id: Type.Optional(
            Type.Union([Type.String(), Type.Null()], {
              description: 'Task group id of a loop; matches every instance it produced.',
            }),
          ),
          iteration: Type.Optional(
            Type.Union(
              [
                Codec(
                  Type.Refine(
                    Type.Refine(
                      Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                      (value) => Number.isSafeInteger(Number(value)),
                      () => 'must be a safe integer',
                    ),
                    (value) => Number(value) >= 1,
                    () => 'must be >= 1',
                  ),
                )
                  .Decode((value) => Number(value))
                  .Encode((value) => String(value)),
                Type.Null(),
              ],
              {
                description:
                  'Narrow ``loop_id`` to a single pass of that loop. Iterations count from one.',
              },
            ),
          ),
          cursor: Type.Optional(
            Type.Union([Type.String(), Type.Null()], {
              description:
                'Cursor for keyset-based pagination. Pass an empty string for the first page, then use ``next_cursor`` from the response. When ``cursor`` is provided, ``offset`` is ignored.',
            }),
          ),
          task_id: Type.Optional(Type.Union([Type.String(), Type.Null()])),
          run_after_gte: Type.Optional(
            Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
          ),
          run_after_gt: Type.Optional(
            Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
          ),
          run_after_lte: Type.Optional(
            Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
          ),
          run_after_lt: Type.Optional(
            Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
          ),
          logical_date_gte: Type.Optional(
            Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
          ),
          logical_date_gt: Type.Optional(
            Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
          ),
          logical_date_lte: Type.Optional(
            Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
          ),
          logical_date_lt: Type.Optional(
            Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
          ),
          start_date_gte: Type.Optional(
            Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
          ),
          start_date_gt: Type.Optional(
            Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
          ),
          start_date_lte: Type.Optional(
            Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
          ),
          start_date_lt: Type.Optional(
            Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
          ),
          end_date_gte: Type.Optional(
            Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
          ),
          end_date_gt: Type.Optional(
            Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
          ),
          end_date_lte: Type.Optional(
            Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
          ),
          end_date_lt: Type.Optional(
            Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
          ),
          updated_at_gte: Type.Optional(
            Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
          ),
          updated_at_gt: Type.Optional(
            Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
          ),
          updated_at_lte: Type.Optional(
            Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
          ),
          updated_at_lt: Type.Optional(
            Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
          ),
          duration_gte: Type.Optional(
            Type.Union([
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                  (value) => Number.isFinite(Number(value)),
                  () => 'must be a finite number',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
              Type.Null(),
            ]),
          ),
          duration_gt: Type.Optional(
            Type.Union([
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                  (value) => Number.isFinite(Number(value)),
                  () => 'must be a finite number',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
              Type.Null(),
            ]),
          ),
          duration_lte: Type.Optional(
            Type.Union([
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                  (value) => Number.isFinite(Number(value)),
                  () => 'must be a finite number',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
              Type.Null(),
            ]),
          ),
          duration_lt: Type.Optional(
            Type.Union([
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                  (value) => Number.isFinite(Number(value)),
                  () => 'must be a finite number',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
              Type.Null(),
            ]),
          ),
          task_display_name_pattern: Type.Optional(
            Type.Union([Type.String(), Type.Null()], {
              description:
                'Case-insensitive substring match (SQL `ILIKE`). Slower than `task_display_name_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
            }),
          ),
          task_display_name_prefix_pattern: Type.Optional(
            Type.Union([Type.String(), Type.Null()], {
              description:
                'Case-sensitive prefix match on task display name (`_task_display_property_value` else `task_id`). Index-friendly alternative to `task_display_name_pattern`; on large databases combine with `dag_id_prefix_pattern` (or a specific Dag in the path) so composite indexes apply. See "Filtering with pattern parameters".',
            }),
          ),
          task_group_id: Type.Optional(
            Type.Union([Type.String(), Type.Null()], {
              description:
                'Filter by exact task group ID. Returns all tasks within the specified task group.',
            }),
          ),
          dag_id_pattern: Type.Optional(
            Type.Union([Type.String(), Type.Null()], {
              description:
                'Case-insensitive substring match (SQL `ILIKE`). Slower than `dag_id_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
            }),
          ),
          dag_id_prefix_pattern: Type.Optional(
            Type.Union([Type.String(), Type.Null()], {
              description:
                'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
            }),
          ),
          run_id_pattern: Type.Optional(
            Type.Union([Type.String(), Type.Null()], {
              description:
                'Case-insensitive substring match (SQL `ILIKE`). Slower than `run_id_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
            }),
          ),
          run_id_prefix_pattern: Type.Optional(
            Type.Union([Type.String(), Type.Null()], {
              description:
                'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
            }),
          ),
          state: Type.Optional(Type.Array(Type.String())),
          pool: Type.Optional(Type.Array(Type.String())),
          pool_name_pattern: Type.Optional(
            Type.Union([Type.String(), Type.Null()], {
              description:
                'Case-insensitive substring match (SQL `ILIKE`). Slower than `pool_name_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
            }),
          ),
          pool_name_prefix_pattern: Type.Optional(
            Type.Union([Type.String(), Type.Null()], {
              description:
                'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
            }),
          ),
          queue: Type.Optional(Type.Array(Type.String())),
          queue_name_pattern: Type.Optional(
            Type.Union([Type.String(), Type.Null()], {
              description:
                'Case-insensitive substring match (SQL `ILIKE`). Slower than `queue_name_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
            }),
          ),
          queue_name_prefix_pattern: Type.Optional(
            Type.Union([Type.String(), Type.Null()], {
              description:
                'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
            }),
          ),
          executor: Type.Optional(Type.Array(Type.String())),
          version_number: Type.Optional(
            Type.Array(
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
          ),
          teams: Type.Optional(Type.Array(Type.String())),
          try_number: Type.Optional(
            Type.Array(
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
          ),
          operator: Type.Optional(Type.Array(Type.String())),
          operator_name_pattern: Type.Optional(
            Type.Union([Type.String(), Type.Null()], {
              description:
                'Case-insensitive substring match (SQL `ILIKE`). Slower than `operator_name_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
            }),
          ),
          operator_name_prefix_pattern: Type.Optional(
            Type.Union([Type.String(), Type.Null()], {
              description:
                'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
            }),
          ),
          map_index: Type.Optional(
            Type.Array(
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
          ),
          rendered_map_index_pattern: Type.Optional(
            Type.Union([Type.String(), Type.Null()], {
              description:
                'Case-insensitive substring match (SQL `ILIKE`). Slower than `rendered_map_index_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
            }),
          ),
          rendered_map_index_prefix_pattern: Type.Optional(
            Type.Union([Type.String(), Type.Null()], {
              description:
                'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
            }),
          ),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '50' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          order_by: Type.Optional(
            Type.Array(Type.String(), {
              description:
                'Attributes to order by, multi criteria sort is supported. Prefix with `-` for descending order. Supported attributes: `id, state, duration, start_date, end_date, map_index, try_number, logical_date, run_after, data_interval_start, data_interval_end, rendered_map_index, operator`',
              default: ['map_index'],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/dags/:dag_id/dagRuns/:dag_run_id/taskInstances',
    describeRoute({
      tags: ['Task Instance'],
      summary: 'Bulk Task Instances',
      description: 'Bulk update, and delete task instances.',
      operationId: 'bulk_task_instances',
      security: [{ OAuth2PasswordBearer: [] }, { HTTPBearer: [] }],
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BulkResponseSchema)) },
          },
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Forbidden',
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HTTPValidationErrorSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ dag_id: Type.String(), dag_run_id: Type.String() })),
    ),
    validator('json', toStandardSchemaV1(BulkBodyBulkTaskInstanceBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/dags/:dag_id/dagRuns/:dag_run_id/taskInstances/list',
    describeRoute({
      tags: ['Task Instance'],
      summary: 'Get Task Instances Batch',
      description: 'Get list of task instances.',
      operationId: 'get_task_instances_batch',
      security: [{ OAuth2PasswordBearer: [] }, { HTTPBearer: [] }],
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TaskInstanceCollectionResponseSchema)),
            },
          },
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Not Found',
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HTTPValidationErrorSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ dag_id: Type.Literal('~'), dag_run_id: Type.Literal('~') })),
    ),
    validator('json', toStandardSchemaV1(TaskInstancesBatchBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/dags/:dag_id/dagRuns/:dag_run_id/taskInstances/:task_id/tries/:task_try_number',
    describeRoute({
      tags: ['Task Instance'],
      summary: 'Get Task Instance Try Details',
      description: 'Get task instance details by try number.',
      operationId: 'get_task_instance_try_details',
      security: [{ OAuth2PasswordBearer: [] }, { HTTPBearer: [] }],
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TaskInstanceHistoryResponseSchema)),
            },
          },
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Bad Request',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Not Found',
        },
        '409': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Conflict',
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HTTPValidationErrorSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          dag_id: Type.String(),
          dag_run_id: Type.String(),
          task_id: Type.String(),
          task_try_number: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          map_index: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '-1' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          region_id: Type.Optional(Type.Union([Type.String({ format: 'uuid' }), Type.Null()])),
          region_index: Type.Optional(
            Type.Union([
              Codec(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= -1,
                  () => 'must be >= -1',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
              Type.Null(),
            ]),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/dags/:dag_id/dagRuns/:dag_run_id/taskInstances/:task_id/:map_index/tries/:task_try_number',
    describeRoute({
      tags: ['Task Instance'],
      summary: 'Get Mapped Task Instance Try Details',
      operationId: 'get_mapped_task_instance_try_details',
      security: [{ OAuth2PasswordBearer: [] }, { HTTPBearer: [] }],
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TaskInstanceHistoryResponseSchema)),
            },
          },
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Bad Request',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Not Found',
        },
        '409': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Conflict',
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HTTPValidationErrorSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          dag_id: Type.String(),
          dag_run_id: Type.String(),
          task_id: Type.String(),
          task_try_number: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          map_index: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          region_id: Type.Optional(Type.Union([Type.String({ format: 'uuid' }), Type.Null()])),
          region_index: Type.Optional(
            Type.Union([
              Codec(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= -1,
                  () => 'must be >= -1',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
              Type.Null(),
            ]),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/dags/:dag_id/clearTaskInstances',
    describeRoute({
      tags: ['Task Instance'],
      summary: 'Post Clear Task Instances',
      description: 'Clear task instances.',
      operationId: 'post_clear_task_instances',
      security: [{ OAuth2PasswordBearer: [] }, { HTTPBearer: [] }],
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TaskInstanceCollectionResponseSchema)),
            },
          },
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Bad Request',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Not Found',
        },
        '409': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Conflict',
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HTTPValidationErrorSchema)) },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ dag_id: Type.String() }))),
    validator('json', toStandardSchemaV1(ClearTaskInstancesBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/dags/:dag_id/dagRuns/:dag_run_id/taskGroupInstances/:group_id',
    describeRoute({
      tags: ['Task Instance'],
      summary: 'Patch Task Group Instances',
      description: 'Update the state of all task instances in a task group.',
      operationId: 'patch_task_group_instances',
      security: [{ OAuth2PasswordBearer: [] }, { HTTPBearer: [] }],
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TaskInstanceCollectionResponseSchema)),
            },
          },
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Bad Request',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Not Found',
        },
        '409': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Conflict',
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HTTPValidationErrorSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ dag_id: Type.String(), dag_run_id: Type.String(), group_id: Type.String() }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          update_mask: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
          region_id: Type.Optional(Type.Union([Type.String({ format: 'uuid' }), Type.Null()])),
          region_index: Type.Optional(
            Type.Union([
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
              Type.Null(),
            ]),
          ),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(PatchTaskInstanceBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/dags/:dag_id/dagRuns/:dag_run_id/taskGroupInstances/:group_id/dry_run',
    describeRoute({
      tags: ['Task Instance'],
      summary: 'Patch Task Group Instances Dry Run',
      description: 'Dry-run of updating the state of all task instances in a task group.',
      operationId: 'patch_task_group_instances_dry_run',
      security: [{ OAuth2PasswordBearer: [] }, { HTTPBearer: [] }],
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TaskInstanceCollectionResponseSchema)),
            },
          },
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Bad Request',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Not Found',
        },
        '409': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Conflict',
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HTTPValidationErrorSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ dag_id: Type.String(), dag_run_id: Type.String(), group_id: Type.String() }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          region_id: Type.Optional(Type.Union([Type.String({ format: 'uuid' }), Type.Null()])),
          region_index: Type.Optional(
            Type.Union([
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
              Type.Null(),
            ]),
          ),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(PatchTaskInstanceBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/dags/:dag_id/dagRuns/:dag_run_id/taskInstances/:task_id/:map_index/dry_run',
    describeRoute({
      tags: ['Task Instance'],
      summary: 'Patch Task Instance Dry Run',
      description: 'Update a task instance dry_run mode.',
      operationId: 'patch_task_instance_dry_run_by_map_index',
      security: [{ OAuth2PasswordBearer: [] }, { HTTPBearer: [] }],
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TaskInstanceCollectionResponseSchema)),
            },
          },
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Bad Request',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Not Found',
        },
        '409': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Conflict',
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HTTPValidationErrorSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          dag_id: Type.String(),
          dag_run_id: Type.String(),
          task_id: Type.String(),
          map_index: Type.Union([
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            Type.Null(),
          ]),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          update_mask: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
          region_id: Type.Optional(Type.Union([Type.String({ format: 'uuid' }), Type.Null()])),
          region_index: Type.Optional(
            Type.Union([
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
              Type.Null(),
            ]),
          ),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(PatchTaskInstanceBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/dags/:dag_id/dagRuns/:dag_run_id/taskInstances/:task_id/dry_run',
    describeRoute({
      tags: ['Task Instance'],
      summary: 'Patch Task Instance Dry Run',
      description: 'Update a task instance dry_run mode.',
      operationId: 'patch_task_instance_dry_run',
      security: [{ OAuth2PasswordBearer: [] }, { HTTPBearer: [] }],
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TaskInstanceCollectionResponseSchema)),
            },
          },
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Bad Request',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Not Found',
        },
        '409': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Conflict',
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HTTPValidationErrorSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ dag_id: Type.String(), dag_run_id: Type.String(), task_id: Type.String() }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          map_index: Type.Optional(
            Type.Union([
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
              Type.Null(),
            ]),
          ),
          update_mask: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
          region_id: Type.Optional(Type.Union([Type.String({ format: 'uuid' }), Type.Null()])),
          region_index: Type.Optional(
            Type.Union([
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
              Type.Null(),
            ]),
          ),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(PatchTaskInstanceBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/dags/:dag_id/tasks',
    describeRoute({
      tags: ['Task'],
      summary: 'Get Tasks',
      description: 'Get tasks for Dag.',
      operationId: 'get_tasks',
      security: [{ OAuth2PasswordBearer: [] }, { HTTPBearer: [] }],
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TaskCollectionResponseSchema)),
            },
          },
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Bad Request',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Not Found',
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HTTPValidationErrorSchema)) },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ dag_id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({ order_by: Type.Optional(Type.String({ default: 'task_id' })) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/dags/:dag_id/tasks/:task_id',
    describeRoute({
      tags: ['Task'],
      summary: 'Get Task',
      description:
        "Get simplified representation of a task.\n\nPass ``version_number`` (e.g. a task instance's ``dag_version.version_number``) to get the task\nas defined in that Dag version. Without it the latest version is used. Returns 404 if that\nversion of the Dag does not exist.",
      operationId: 'get_task',
      security: [{ OAuth2PasswordBearer: [] }, { HTTPBearer: [] }],
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(TaskResponseSchema)) },
          },
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Bad Request',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Not Found',
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HTTPValidationErrorSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ dag_id: Type.String(), task_id: Type.Any() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          version_number: Type.Optional(
            Type.Union([
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
              Type.Null(),
            ]),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/triggers',
    describeRoute({
      tags: ['Trigger'],
      summary: 'Get Triggers',
      description:
        'Get the triggers the caller can see, of every kind, and how each is doing.\n\nA trigger is visible to whoever can see what it is used by: the task instance or Dag run of its Dag, or\nan asset one of its watchers watches.',
      operationId: 'get_triggers',
      security: [{ OAuth2PasswordBearer: [] }, { HTTPBearer: [] }],
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TriggerCollectionResponseSchema)),
            },
          },
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Bad Request',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Forbidden',
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HTTPValidationErrorSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '50' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          order_by: Type.Optional(
            Type.Array(Type.String(), {
              description:
                'Attributes to order by, multi criteria sort is supported. Prefix with `-` for descending order. Supported attributes: `id, created_date, consecutive_failures, last_failed_at, last_event_at`',
              default: ['id'],
            }),
          ),
          kind: Type.Optional(
            Type.Array(TriggerKindSchema, { description: 'Return only triggers of these kinds.' }),
          ),
          status: Type.Optional(
            Type.Array(TriggerStatusSchema, {
              description: 'Return only triggers with one of these statuses.',
            }),
          ),
          triggerer_hostname: Type.Optional(
            Type.Union([Type.String(), Type.Null()], {
              description: 'Return only the triggers assigned to the triggerer on this host.',
            }),
          ),
          dag_id: Type.Optional(
            Type.Union([Type.String(), Type.Null()], {
              description: "Return only the triggers of this Dag's task instances and callbacks.",
            }),
          ),
          asset_id: Type.Optional(
            Type.Union(
              [
                Codec(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                )
                  .Decode((value) => Number(value))
                  .Encode((value) => String(value)),
                Type.Null(),
              ],
              { description: "Return only the triggers of this asset's watchers." },
            ),
          ),
          scheduled_dag_id: Type.Optional(
            Type.Union([Type.String(), Type.Null()], {
              description:
                'Return only the triggers of watchers on assets this Dag is scheduled on, directly or by an asset name or URI reference.',
            }),
          ),
          teams: Type.Optional(
            Type.Array(Type.String(), { description: 'Return only the triggers of these teams.' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/triggers/:trigger_id',
    describeRoute({
      tags: ['Trigger'],
      summary: 'Get Trigger',
      description: 'Get a trigger, who it runs for, and how it is doing.',
      operationId: 'get_trigger',
      security: [{ OAuth2PasswordBearer: [] }, { HTTPBearer: [] }],
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TriggerDetailResponseSchema)),
            },
          },
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Not Found',
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HTTPValidationErrorSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          trigger_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/variables/:variable_key',
    describeRoute({
      tags: ['Variable'],
      summary: 'Get Variable',
      description: 'Get a variable entry.',
      operationId: 'get_variable',
      security: [{ OAuth2PasswordBearer: [] }, { HTTPBearer: [] }],
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(VariableResponseSchema)) },
          },
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Not Found',
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HTTPValidationErrorSchema)) },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ variable_key: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/variables/:variable_key',
    describeRoute({
      tags: ['Variable'],
      summary: 'Delete Variable',
      description: 'Delete a variable entry.',
      operationId: 'delete_variable',
      security: [{ OAuth2PasswordBearer: [] }, { HTTPBearer: [] }],
      responses: {
        '204': { description: 'Successful Response' },
        '401': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Not Found',
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HTTPValidationErrorSchema)) },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ variable_key: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/variables/:variable_key',
    describeRoute({
      tags: ['Variable'],
      summary: 'Patch Variable',
      description: 'Update a variable by key.',
      operationId: 'patch_variable',
      security: [{ OAuth2PasswordBearer: [] }, { HTTPBearer: [] }],
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(VariableResponseSchema)) },
          },
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Bad Request',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Not Found',
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HTTPValidationErrorSchema)) },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ variable_key: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          update_mask: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(VariableBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/variables',
    describeRoute({
      tags: ['Variable'],
      summary: 'Get Variables',
      description: 'Get all Variables entries.',
      operationId: 'get_variables',
      security: [{ OAuth2PasswordBearer: [] }, { HTTPBearer: [] }],
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(VariableCollectionResponseSchema)),
            },
          },
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Forbidden',
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HTTPValidationErrorSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '50' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          order_by: Type.Optional(
            Type.Array(Type.String(), {
              description:
                'Attributes to order by, multi criteria sort is supported. Prefix with `-` for descending order. Supported attributes: `key, id, _val, description, is_encrypted, team_name`',
              default: ['id'],
            }),
          ),
          variable_key_pattern: Type.Optional(
            Type.Union([Type.String(), Type.Null()], {
              description:
                'Case-insensitive substring match (SQL `ILIKE`). Slower than `variable_key_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
            }),
          ),
          variable_key_prefix_pattern: Type.Optional(
            Type.Union([Type.String(), Type.Null()], {
              description:
                'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/variables',
    describeRoute({
      tags: ['Variable'],
      summary: 'Post Variable',
      description: 'Create a variable.',
      operationId: 'post_variable',
      security: [{ OAuth2PasswordBearer: [] }, { HTTPBearer: [] }],
      responses: {
        '201': {
          description: 'Successful Response',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(VariableResponseSchema)) },
          },
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Not Found',
        },
        '409': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Conflict',
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HTTPValidationErrorSchema)) },
          },
        },
      },
    }),
    validator('json', toStandardSchemaV1(VariableBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/variables',
    describeRoute({
      tags: ['Variable'],
      summary: 'Bulk Variables',
      description: 'Bulk create, update, and delete variables.',
      operationId: 'bulk_variables',
      security: [{ OAuth2PasswordBearer: [] }, { HTTPBearer: [] }],
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BulkResponseSchema)) },
          },
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Forbidden',
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HTTPValidationErrorSchema)) },
          },
        },
      },
    }),
    validator('json', toStandardSchemaV1(BulkBodyVariableBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/dags/:dag_id/dagRuns/:dag_run_id/taskInstances/:task_id/logs/:try_number',
    describeRoute({
      tags: ['Task Instance'],
      summary: 'Get Log',
      description: 'Get logs for a specific task instance.',
      operationId: 'get_log',
      security: [{ OAuth2PasswordBearer: [] }, { HTTPBearer: [] }],
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TaskInstancesLogResponseSchema)),
            },
            'application/x-ndjson': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.String({ examples: ['{"content": "content"}\n{"content": "content"}\n'] }),
                ),
              ),
            },
          },
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Bad Request',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Not Found',
        },
        '409': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Conflict',
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HTTPValidationErrorSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          dag_id: Type.String(),
          dag_run_id: Type.String(),
          task_id: Type.String(),
          try_number: Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          full_content: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          token: Type.Optional(Type.Union([Type.String(), Type.Null()])),
          map_index: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '-1' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          region_id: Type.Optional(Type.Union([Type.String({ format: 'uuid' }), Type.Null()])),
          region_index: Type.Optional(
            Type.Union([
              Codec(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= -1,
                  () => 'must be >= -1',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
              Type.Null(),
            ]),
          ),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          accept: Type.Optional(
            Type.Union(
              [
                Type.Literal('application/json'),
                Type.Literal('application/x-ndjson'),
                Type.Literal('*/*'),
              ],
              { default: '*/*' },
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/dags/:dag_id/dagRuns/:dag_run_id/taskInstances/:task_id/externalLogUrl/:try_number',
    describeRoute({
      tags: ['Task Instance'],
      summary: 'Get External Log Url',
      description: 'Get external log URL for a specific task instance.',
      operationId: 'get_external_log_url',
      security: [{ OAuth2PasswordBearer: [] }, { HTTPBearer: [] }],
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ExternalLogUrlResponseSchema)),
            },
          },
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Bad Request',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Not Found',
        },
        '409': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Conflict',
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HTTPValidationErrorSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          dag_id: Type.String(),
          dag_run_id: Type.String(),
          task_id: Type.String(),
          try_number: Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) > 0,
              () => 'must be > 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          map_index: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '-1' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          region_id: Type.Optional(Type.Union([Type.String({ format: 'uuid' }), Type.Null()])),
          region_index: Type.Optional(
            Type.Union([
              Codec(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= -1,
                  () => 'must be >= -1',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
              Type.Null(),
            ]),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/parseDagFile/:file_token',
    describeRoute({
      tags: ['DAG Parsing'],
      summary: 'Reparse Dag File',
      description: 'Request re-parsing a Dag file.',
      operationId: 'reparse_dag_file',
      security: [{ OAuth2PasswordBearer: [] }, { HTTPBearer: [] }],
      responses: {
        '201': {
          description: 'Successful Response',
          content: { 'application/json': { schema: {} } },
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Not Found',
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HTTPValidationErrorSchema)) },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ file_token: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/dagTags',
    describeRoute({
      tags: ['DAG'],
      summary: 'Get Dag Tags',
      description: 'Get all Dag tags.',
      operationId: 'get_dag_tags',
      security: [{ OAuth2PasswordBearer: [] }, { HTTPBearer: [] }],
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DAGTagCollectionResponseSchema)),
            },
          },
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Forbidden',
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HTTPValidationErrorSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '50' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          order_by: Type.Optional(
            Type.Array(Type.String(), {
              description:
                'Attributes to order by, multi criteria sort is supported. Prefix with `-` for descending order. Supported attributes: `name`',
              default: ['name'],
            }),
          ),
          tag_name_pattern: Type.Optional(
            Type.Union([Type.String(), Type.Null()], {
              description:
                'Case-insensitive substring match (SQL `ILIKE`). Slower than `tag_name_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
            }),
          ),
          tag_name_prefix_pattern: Type.Optional(
            Type.Union([Type.String(), Type.Null()], {
              description:
                'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/dags/:dag_id/dagVersions/diff',
    describeRoute({
      tags: ['DagVersion', 'experimental'],
      summary: 'Experimental: Compare what two stored versions of a Dag currently hold.',
      description:
        "🚧 This is an experimental endpoint and may change or be removed without notice.\n\nReports observed state — what the two stored versions currently hold — not why a version was created. Version access returns the changed structure with identifying path components masked; the raw values behind those changes, and the paths that name them, are disclosed only to a caller who may also read the Dag's code.",
      operationId: 'get_dag_version_diff',
      security: [{ OAuth2PasswordBearer: [] }, { HTTPBearer: [] }],
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DagVersionDiffResponseSchema)),
            },
          },
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Bad Request',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Not Found',
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HTTPValidationErrorSchema)) },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ dag_id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          base_version_number: Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) > 0,
              () => 'must be > 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          target_version_number: Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) > 0,
              () => 'must be > 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          max_changes: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '500' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) > 0,
                  () => 'must be > 0',
                ),
                (value) => Number(value) <= 5000,
                () => 'must be <= 5000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/dags/:dag_id/dagVersions/:version_number',
    describeRoute({
      tags: ['DagVersion'],
      summary: 'Get Dag Version',
      description: 'Get one Dag Version.',
      operationId: 'get_dag_version',
      security: [{ OAuth2PasswordBearer: [] }, { HTTPBearer: [] }],
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(DagVersionResponseSchema)) },
          },
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Not Found',
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HTTPValidationErrorSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          dag_id: Type.String(),
          version_number: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/dags/:dag_id/dagVersions',
    describeRoute({
      tags: ['DagVersion'],
      summary: 'Get Dag Versions',
      description:
        'Get all Dag Versions.\n\nThis endpoint allows specifying `~` as the dag_id to retrieve Dag Versions for all Dags.',
      operationId: 'get_dag_versions',
      security: [{ OAuth2PasswordBearer: [] }, { HTTPBearer: [] }],
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DAGVersionCollectionResponseSchema)),
            },
          },
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Not Found',
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HTTPValidationErrorSchema)) },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ dag_id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '50' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          version_number: Type.Optional(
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
          bundle_name: Type.Optional(Type.String()),
          bundle_version: Type.Optional(Type.Union([Type.String(), Type.Null()])),
          order_by: Type.Optional(
            Type.Array(Type.String(), {
              description:
                'Attributes to order by, multi criteria sort is supported. Prefix with `-` for descending order. Supported attributes: `id, version_number, bundle_name, bundle_version`',
              default: ['id'],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/dags/:dag_id/dagRuns/:dag_run_id/taskInstances/:task_id/:map_index/hitlDetails',
    describeRoute({
      tags: ['Task Instance'],
      summary: 'Get Hitl Detail',
      description: 'Get a Human-in-the-loop detail of a specific task instance.',
      operationId: 'get_hitl_detail',
      security: [{ OAuth2PasswordBearer: [] }, { HTTPBearer: [] }],
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HITLDetailSchema)) },
          },
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Bad Request',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Not Found',
        },
        '409': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Conflict',
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HTTPValidationErrorSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          dag_id: Type.String(),
          dag_run_id: Type.String(),
          task_id: Type.String(),
          map_index: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          region_id: Type.Optional(Type.Union([Type.String({ format: 'uuid' }), Type.Null()])),
          region_index: Type.Optional(
            Type.Union([
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
              Type.Null(),
            ]),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/dags/:dag_id/dagRuns/:dag_run_id/taskInstances/:task_id/:map_index/hitlDetails',
    describeRoute({
      tags: ['Task Instance'],
      summary: 'Update Hitl Detail',
      description: 'Update a Human-in-the-loop detail.',
      operationId: 'update_hitl_detail',
      security: [{ OAuth2PasswordBearer: [] }, { HTTPBearer: [] }],
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HITLDetailResponseSchema)) },
          },
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Bad Request',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Not Found',
        },
        '409': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Conflict',
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HTTPValidationErrorSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          dag_id: Type.String(),
          dag_run_id: Type.String(),
          task_id: Type.String(),
          map_index: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          region_id: Type.Optional(Type.Union([Type.String({ format: 'uuid' }), Type.Null()])),
          region_index: Type.Optional(
            Type.Union([
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
              Type.Null(),
            ]),
          ),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(UpdateHITLDetailPayloadSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/dags/:dag_id/dagRuns/:dag_run_id/taskInstances/:task_id/:map_index/hitlDetails/tries/:try_number',
    describeRoute({
      tags: ['Task Instance'],
      summary: 'Get Hitl Detail Try Detail',
      description: 'Get a Human-in-the-loop detail of a specific task instance.',
      operationId: 'get_hitl_detail_try_detail',
      security: [{ OAuth2PasswordBearer: [] }, { HTTPBearer: [] }],
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HITLDetailHistorySchema)) },
          },
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Bad Request',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Not Found',
        },
        '409': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Conflict',
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HTTPValidationErrorSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          dag_id: Type.String(),
          dag_run_id: Type.String(),
          task_id: Type.String(),
          map_index: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          try_number: Type.Union([
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            Type.Null(),
          ]),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          region_id: Type.Optional(Type.Union([Type.String({ format: 'uuid' }), Type.Null()])),
          region_index: Type.Optional(
            Type.Union([
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
              Type.Null(),
            ]),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/dags/:dag_id/dagRuns/:dag_run_id/hitlDetails',
    describeRoute({
      tags: ['Task Instance'],
      summary: 'Get Hitl Details',
      description: 'Get Human-in-the-loop details.',
      operationId: 'get_hitl_details',
      security: [{ OAuth2PasswordBearer: [] }, { HTTPBearer: [] }],
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HITLDetailCollectionSchema)),
            },
          },
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Bad Request',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Forbidden',
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HTTPValidationErrorSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ dag_id: Type.String(), dag_run_id: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          region_id: Type.Optional(Type.Union([Type.String({ format: 'uuid' }), Type.Null()])),
          region_index: Type.Optional(
            Type.Union([
              Codec(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= -1,
                  () => 'must be >= -1',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
              Type.Null(),
            ]),
          ),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '50' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          order_by: Type.Optional(
            Type.Array(Type.String(), {
              description:
                'Attributes to order by, multi criteria sort is supported. Prefix with `-` for descending order. Supported attributes: `ti_id, subject, responded_at, created_at, responded_by_user_id, responded_by_user_name, dag_id, run_id, task_display_name, run_after, rendered_map_index, task_instance_operator, task_instance_state`',
              default: ['ti_id'],
            }),
          ),
          dag_id_pattern: Type.Optional(
            Type.Union([Type.String(), Type.Null()], {
              description:
                'Case-insensitive substring match (SQL `ILIKE`). Slower than `dag_id_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
            }),
          ),
          dag_id_prefix_pattern: Type.Optional(
            Type.Union([Type.String(), Type.Null()], {
              description:
                'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
            }),
          ),
          task_id: Type.Optional(Type.Union([Type.String(), Type.Null()])),
          task_id_pattern: Type.Optional(
            Type.Union([Type.String(), Type.Null()], {
              description:
                'Case-insensitive substring match (SQL `ILIKE`). Slower than `task_id_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
            }),
          ),
          task_id_prefix_pattern: Type.Optional(
            Type.Union([Type.String(), Type.Null()], {
              description:
                'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
            }),
          ),
          map_index: Type.Optional(
            Type.Union([
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
              Type.Null(),
            ]),
          ),
          state: Type.Optional(Type.Array(Type.String())),
          teams: Type.Optional(Type.Array(Type.String())),
          response_received: Type.Optional(
            Type.Union([
              Codec(
                Type.String({
                  pattern:
                    '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                }),
              )
                .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                .Encode((value) => (value ? 'true' : 'false')),
              Type.Null(),
            ]),
          ),
          responded_by_user_id: Type.Optional(Type.Array(Type.String())),
          responded_by_user_name: Type.Optional(Type.Array(Type.String())),
          subject_search: Type.Optional(
            Type.Union([Type.String(), Type.Null()], {
              description:
                'Case-insensitive substring match (SQL `ILIKE`). Slower than `subject_search` on large tables — see "Filtering with pattern parameters".',
            }),
          ),
          body_search: Type.Optional(
            Type.Union([Type.String(), Type.Null()], {
              description:
                'Case-insensitive substring match (SQL `ILIKE`). Slower than `body_search` on large tables — see "Filtering with pattern parameters".',
            }),
          ),
          created_at_gte: Type.Optional(
            Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
          ),
          created_at_gt: Type.Optional(
            Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
          ),
          created_at_lte: Type.Optional(
            Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
          ),
          created_at_lt: Type.Optional(
            Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/monitor/health',
    describeRoute({
      tags: ['Monitor'],
      summary: 'Get Health',
      operationId: 'get_health',
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HealthInfoResponseSchema)) },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/version',
    describeRoute({
      tags: ['Version'],
      summary: 'Get Version',
      description: 'Get version information.',
      operationId: 'get_version',
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(VersionInfoSchema)) },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/auth/login',
    describeRoute({
      tags: ['Login'],
      summary: 'Login',
      description: 'Redirect to the login URL depending on the AuthManager configured.',
      operationId: 'login',
      responses: {
        '200': {
          description: 'Successful Response',
          content: { 'application/json': { schema: {} } },
        },
        '307': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Temporary Redirect',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
          description: 'Bad Request',
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HTTPValidationErrorSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({ next: Type.Optional(Type.Union([Type.String(), Type.Null()])) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/auth/cli/metadata',
    describeRoute({
      tags: ['Login'],
      summary: 'Get Cli Login Metadata',
      description:
        'Return the login methods the AuthManager configured offers to command-line clients.',
      operationId: 'get_cli_login_metadata',
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(CliLoginMetadataResponseSchema)),
            },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/auth/logout',
    describeRoute({
      tags: ['Login'],
      summary: 'Logout',
      description: 'Logout the user.',
      operationId: 'logout',
      responses: {
        '200': {
          description: 'Successful Response',
          content: { 'application/json': { schema: {} } },
        },
        '307': {
          description: 'Temporary Redirect',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HTTPExceptionResponseSchema)),
            },
          },
        },
      },
      security: [{ OAuth2PasswordBearer: [] }, { HTTPBearer: [] }],
    }),
    (c) => { throw new Error('Not implemented') },
  )
