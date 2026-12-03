import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  TypesIdSchema,
  TypesAcknowledgedResponseBaseSchema,
  TypesDurationSchema,
  TypesMetadataSchema,
  TypesIndexNameSchema,
  TypesIndicesSchema,
  TypesNamesSchema,
  SpecUtilsNullValueSchema,
  TypesResultSchema,
  ConnectorTypesConnectorSchema,
  ConnectorTypesConnectorConfigurationSchema,
  ConnectorTypesConnectorFeaturesSchema,
  ConnectorTypesFilteringConfigSchema,
  ConnectorTypesFilteringAdvancedSnippetSchema,
  ConnectorTypesFilteringRuleSchema,
  ConnectorTypesFilteringRulesValidationSchema,
  ConnectorTypesSyncStatusSchema,
  ConnectorTypesIngestPipelineParamsSchema,
  ConnectorTypesSchedulingConfigurationSchema,
  ConnectorTypesConnectorStatusSchema,
  ConnectorTypesConnectorSyncJobSchema,
  ConnectorTypesSyncJobTypeSchema,
  ConnectorTypesSyncJobTriggerMethodSchema,
  ConnectorPut200Response,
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

export const connectorHandler = new Hono()
  .put(
    '/_connector/:connector_id/_check_in',
    describeRoute({
      tags: ['connector'],
      summary: 'Check in a connector',
      description:
        'Update the `last_seen` field in the connector and set it to the current timestamp.',
      operationId: 'connector-check-in',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Object({ result: TypesResultSchema }))),
              examples: {
                ConnectorCheckInResponseExample1: { value: '{\n    "result": "updated"\n}' },
              },
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ connector_id: TypesIdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_connector/:connector_id',
    describeRoute({
      tags: ['connector'],
      summary: 'Get a connector',
      description: 'Get the details about a connector.',
      operationId: 'connector-get',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ConnectorTypesConnectorSchema)),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ connector_id: TypesIdSchema }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          include_deleted: Type.Optional(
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
  .put(
    '/_connector/:connector_id',
    describeRoute({
      tags: ['connector'],
      summary: 'Create or update a connector',
      operationId: 'connector-put',
      responses: { '200': ConnectorPut200Response },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ connector_id: TypesIdSchema }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          description: Type.Optional(Type.String()),
          index_name: Type.Optional(TypesIndexNameSchema),
          is_native: Type.Optional(Type.Boolean()),
          language: Type.Optional(Type.String()),
          name: Type.Optional(Type.String()),
          service_type: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/_connector/:connector_id',
    describeRoute({
      tags: ['connector'],
      summary: 'Delete a connector',
      description:
        'Removes a connector and associated sync jobs.\nThis is a destructive action that is not recoverable.\nNOTE: This action doesn’t delete any API keys, ingest pipelines, or data indices associated with the connector.\nThese need to be removed manually.',
      operationId: 'connector-delete',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TypesAcknowledgedResponseBaseSchema)),
              examples: {
                ConnectorDeleteResponseExample1: { value: '{\n    "acknowledged": true\n}' },
              },
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ connector_id: TypesIdSchema }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          delete_sync_jobs: Type.Optional(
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
          hard: Type.Optional(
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
    '/_connector',
    describeRoute({
      tags: ['connector'],
      summary: 'Get all connectors',
      description: 'Get information about all connectors.',
      operationId: 'connector-list',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    count: Type.Number(),
                    results: Type.Array(ConnectorTypesConnectorSchema),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          from: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({
                  pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                  default: '0',
                }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          size: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({
                  pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                  default: '100',
                }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          index_name: Type.Optional(TypesIndicesSchema),
          connector_name: Type.Optional(TypesNamesSchema),
          service_type: Type.Optional(TypesNamesSchema),
          include_deleted: Type.Optional(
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
          query: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_connector',
    describeRoute({
      tags: ['connector'],
      summary: 'Create or update a connector',
      operationId: 'connector-put-1',
      responses: { '200': ConnectorPut200Response },
    }),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          description: Type.Optional(Type.String()),
          index_name: Type.Optional(TypesIndexNameSchema),
          is_native: Type.Optional(Type.Boolean()),
          language: Type.Optional(Type.String()),
          name: Type.Optional(Type.String()),
          service_type: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_connector',
    describeRoute({
      tags: ['connector'],
      summary: 'Create a connector',
      description:
        'Connectors are Elasticsearch integrations that bring content from third-party data sources, which can be deployed on Elastic Cloud or hosted on your own infrastructure.\nElastic managed connectors (Native connectors) are a managed service on Elastic Cloud.\nSelf-managed connectors (Connector clients) are self-managed on your infrastructure.',
      operationId: 'connector-post',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(Type.Object({ result: TypesResultSchema, id: TypesIdSchema })),
              ),
            },
          },
        },
      },
    }),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          description: Type.Optional(Type.String()),
          index_name: Type.Optional(TypesIndexNameSchema),
          is_native: Type.Optional(Type.Boolean()),
          language: Type.Optional(Type.String()),
          name: Type.Optional(Type.String()),
          service_type: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_connector/_sync_job/:connector_sync_job_id/_cancel',
    describeRoute({
      tags: ['connector'],
      summary: 'Cancel a connector sync job',
      description:
        'Cancel a connector sync job, which sets the status to cancelling and updates `cancellation_requested_at` to the current time.\nThe connector service is then responsible for setting the status of connector sync jobs to cancelled.',
      operationId: 'connector-sync-job-cancel',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Object({ result: TypesResultSchema }))),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ connector_sync_job_id: TypesIdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_connector/_sync_job/:connector_sync_job_id/_check_in',
    describeRoute({
      tags: ['connector'],
      summary: 'Check in a connector sync job',
      description:
        'Check in a connector sync job and set the `last_seen` field to the current time before updating it in the internal index.\n\nTo sync data using self-managed connectors, you need to deploy the Elastic connector service on your own infrastructure.\nThis service runs automatically on Elastic Cloud for Elastic managed connectors.',
      operationId: 'connector-sync-job-check-in',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Object({}))) },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ connector_sync_job_id: TypesIdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_connector/_sync_job/:connector_sync_job_id/_claim',
    describeRoute({
      tags: ['connector'],
      summary: 'Claim a connector sync job',
      description:
        'This action updates the job status to `in_progress` and sets the `last_seen` and `started_at` timestamps to the current time.\nAdditionally, it can set the `sync_cursor` property for the sync job.\n\nThis API is not intended for direct connector management by users.\nIt supports the implementation of services that utilize the connector protocol to communicate with Elasticsearch.\n\nTo sync data using self-managed connectors, you need to deploy the Elastic connector service on your own infrastructure.\nThis service runs automatically on Elastic Cloud for Elastic managed connectors.',
      operationId: 'connector-sync-job-claim',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Object({}))) },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ connector_sync_job_id: TypesIdSchema }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          sync_cursor: Type.Optional(
            Type.Object(
              {},
              {
                description:
                  'The cursor object from the last incremental sync job.\nThis should reference the `sync_cursor` field in the connector state for which the job runs.',
              },
            ),
          ),
          worker_hostname: Type.String({
            description: 'The host name of the current system that will run the job.',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_connector/_sync_job/:connector_sync_job_id',
    describeRoute({
      tags: ['connector'],
      summary: 'Get a connector sync job',
      operationId: 'connector-sync-job-get',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ConnectorTypesConnectorSyncJobSchema)),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ connector_sync_job_id: TypesIdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/_connector/_sync_job/:connector_sync_job_id',
    describeRoute({
      tags: ['connector'],
      summary: 'Delete a connector sync job',
      description:
        'Remove a connector sync job and its associated data.\nThis is a destructive action that is not recoverable.',
      operationId: 'connector-sync-job-delete',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TypesAcknowledgedResponseBaseSchema)),
              examples: {
                SyncJobDeleteResponseExample1: { value: '{\n  "acknowledged": true\n}' },
              },
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ connector_sync_job_id: TypesIdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_connector/_sync_job/:connector_sync_job_id/_error',
    describeRoute({
      tags: ['connector'],
      summary: 'Set a connector sync job error',
      description:
        'Set the `error` field for a connector sync job and set its `status` to `error`.\n\nTo sync data using self-managed connectors, you need to deploy the Elastic connector service on your own infrastructure.\nThis service runs automatically on Elastic Cloud for Elastic managed connectors.',
      operationId: 'connector-sync-job-error',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Object({}))) },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ connector_sync_job_id: TypesIdSchema }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          error: Type.String({ description: 'The error for the connector sync job error field.' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_connector/_sync_job',
    describeRoute({
      tags: ['connector'],
      summary: 'Get all connector sync jobs',
      description:
        'Get information about all stored connector sync jobs listed by their creation date in ascending order.',
      operationId: 'connector-sync-job-list',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    count: Type.Number(),
                    results: Type.Array(ConnectorTypesConnectorSyncJobSchema),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          from: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({
                  pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                  default: '0',
                }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          size: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({
                  pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                  default: '100',
                }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          status: Type.Optional(ConnectorTypesSyncStatusSchema),
          connector_id: Type.Optional(TypesIdSchema),
          job_type: Type.Optional(
            Type.Union([
              ConnectorTypesSyncJobTypeSchema,
              Type.Array(ConnectorTypesSyncJobTypeSchema),
            ]),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_connector/_sync_job',
    describeRoute({
      tags: ['connector'],
      summary: 'Create a connector sync job',
      description:
        'Create a connector sync job document in the internal index and initialize its counters and timestamps with default values.',
      operationId: 'connector-sync-job-post',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Object({ id: TypesIdSchema }))),
            },
          },
        },
      },
    }),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          id: TypesIdSchema,
          job_type: Type.Optional(ConnectorTypesSyncJobTypeSchema),
          trigger_method: Type.Optional(ConnectorTypesSyncJobTriggerMethodSchema),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_connector/_sync_job/:connector_sync_job_id/_stats',
    describeRoute({
      tags: ['connector'],
      summary: 'Set the connector sync job stats',
      description:
        'Stats include: `deleted_document_count`, `indexed_document_count`, `indexed_document_volume`, and `total_document_count`.\nYou can also update `last_seen`.\nThis API is mainly used by the connector service for updating sync job information.\n\nTo sync data using self-managed connectors, you need to deploy the Elastic connector service on your own infrastructure.\nThis service runs automatically on Elastic Cloud for Elastic managed connectors.',
      operationId: 'connector-sync-job-update-stats',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Object({}))) },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ connector_sync_job_id: TypesIdSchema }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          deleted_document_count: Type.Number({
            description: 'The number of documents the sync job deleted.',
          }),
          indexed_document_count: Type.Number({
            description: 'The number of documents the sync job indexed.',
          }),
          indexed_document_volume: Type.Number({
            description: 'The total size of the data (in MiB) the sync job indexed.',
          }),
          last_seen: Type.Optional(TypesDurationSchema),
          metadata: Type.Optional(TypesMetadataSchema),
          total_document_count: Type.Optional(
            Type.Number({
              description:
                'The total number of documents in the target index after the sync job finished.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_connector/:connector_id/_filtering/_activate',
    describeRoute({
      tags: ['connector'],
      summary: 'Activate the connector draft filter',
      description: 'Activates the valid draft filtering for a connector.',
      operationId: 'connector-update-active-filtering',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Object({ result: TypesResultSchema }))),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ connector_id: TypesIdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_connector/:connector_id/_api_key_id',
    describeRoute({
      tags: ['connector'],
      summary: 'Update the connector API key ID',
      description:
        'Update the `api_key_id` and `api_key_secret_id` fields of a connector.\nYou can specify the ID of the API key used for authorization and the ID of the connector secret where the API key is stored.\nThe connector secret ID is required only for Elastic managed (native) connectors.\nSelf-managed connectors (connector clients) do not use this field.',
      operationId: 'connector-update-api-key-id',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Object({ result: TypesResultSchema }))),
              examples: {
                ConnectorUpdateAPIKeyIDResponseExample1: { value: '{\n  "result": "updated"\n}' },
              },
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ connector_id: TypesIdSchema }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          api_key_id: Type.Optional(Type.String()),
          api_key_secret_id: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_connector/:connector_id/_configuration',
    describeRoute({
      tags: ['connector'],
      summary: 'Update the connector configuration',
      description: 'Update the configuration field in the connector document.',
      operationId: 'connector-update-configuration',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Object({ result: TypesResultSchema }))),
              examples: {
                ConnectorUpdateConfigurationResponseExample1: {
                  value: '{\n  "result": "updated"\n}',
                },
              },
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ connector_id: TypesIdSchema }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          configuration: Type.Optional(ConnectorTypesConnectorConfigurationSchema),
          values: Type.Optional(Type.Record(Type.String(), Type.Object({}))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_connector/:connector_id/_error',
    describeRoute({
      tags: ['connector'],
      summary: 'Update the connector error field',
      description:
        'Set the error field for the connector.\nIf the error provided in the request body is non-null, the connector’s status is updated to error.\nOtherwise, if the error is reset to null, the connector status is updated to connected.',
      operationId: 'connector-update-error',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Object({ result: TypesResultSchema }))),
              examples: {
                ConnectorUpdateErrorResponseExample1: { value: '{\n  "result": "updated"\n}' },
              },
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ connector_id: TypesIdSchema }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({ error: Type.Union([Type.String(), SpecUtilsNullValueSchema]) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_connector/:connector_id/_features',
    describeRoute({
      tags: ['connector'],
      summary: 'Update the connector features',
      description:
        'Update the connector features in the connector document.\nThis API can be used to control the following aspects of a connector:\n\n* document-level security\n* incremental syncs\n* advanced sync rules\n* basic sync rules\n\nNormally, the running connector service automatically manages these features.\nHowever, you can use this API to override the default behavior.\n\nTo sync data using self-managed connectors, you need to deploy the Elastic connector service on your own infrastructure.\nThis service runs automatically on Elastic Cloud for Elastic managed connectors.',
      operationId: 'connector-update-features',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Object({ result: TypesResultSchema }))),
              examples: {
                ConnectorUpdateFeaturesResponseExample1: { value: '{\n  "result": "updated"\n}' },
              },
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ connector_id: TypesIdSchema }))),
    validator(
      'json',
      toStandardSchemaV1(Type.Object({ features: ConnectorTypesConnectorFeaturesSchema })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_connector/:connector_id/_filtering',
    describeRoute({
      tags: ['connector'],
      summary: 'Update the connector filtering',
      description:
        'Update the draft filtering configuration of a connector and marks the draft validation state as edited.\nThe filtering draft is activated once validated by the running Elastic connector service.\nThe filtering property is used to configure sync rules (both basic and advanced) for a connector.',
      operationId: 'connector-update-filtering',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Object({ result: TypesResultSchema }))),
              examples: {
                ConnectorUpdateFilteringResponseExample1: { value: '{\n  "result": "updated"\n}' },
              },
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ connector_id: TypesIdSchema }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          filtering: Type.Optional(Type.Array(ConnectorTypesFilteringConfigSchema)),
          rules: Type.Optional(Type.Array(ConnectorTypesFilteringRuleSchema)),
          advanced_snippet: Type.Optional(ConnectorTypesFilteringAdvancedSnippetSchema),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_connector/:connector_id/_filtering/_validation',
    describeRoute({
      tags: ['connector'],
      summary: 'Update the connector draft filtering validation',
      description: 'Update the draft filtering validation info for a connector.',
      operationId: 'connector-update-filtering-validation',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Object({ result: TypesResultSchema }))),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ connector_id: TypesIdSchema }))),
    validator(
      'json',
      toStandardSchemaV1(Type.Object({ validation: ConnectorTypesFilteringRulesValidationSchema })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_connector/:connector_id/_index_name',
    describeRoute({
      tags: ['connector'],
      summary: 'Update the connector index name',
      description:
        'Update the `index_name` field of a connector, specifying the index where the data ingested by the connector is stored.',
      operationId: 'connector-update-index-name',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Object({ result: TypesResultSchema }))),
              examples: {
                ConnectorUpdateIndexNameResponseExample1: { value: '{\n  "result": "updated"\n}' },
              },
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ connector_id: TypesIdSchema }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({ index_name: Type.Union([TypesIndexNameSchema, SpecUtilsNullValueSchema]) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_connector/:connector_id/_name',
    describeRoute({
      tags: ['connector'],
      summary: 'Update the connector name and description',
      operationId: 'connector-update-name',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Object({ result: TypesResultSchema }))),
              examples: {
                ConnectorUpdateNameResponseExample1: { value: '{\n  "result": "updated"\n}' },
              },
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ connector_id: TypesIdSchema }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          name: Type.Optional(Type.String()),
          description: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_connector/:connector_id/_native',
    describeRoute({
      tags: ['connector'],
      summary: 'Update the connector is_native flag',
      operationId: 'connector-update-native',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Object({ result: TypesResultSchema }))),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ connector_id: TypesIdSchema }))),
    validator('json', toStandardSchemaV1(Type.Object({ is_native: Type.Boolean() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_connector/:connector_id/_pipeline',
    describeRoute({
      tags: ['connector'],
      summary: 'Update the connector pipeline',
      description:
        'When you create a new connector, the configuration of an ingest pipeline is populated with default settings.',
      operationId: 'connector-update-pipeline',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Object({ result: TypesResultSchema }))),
              examples: {
                ConnectorUpdatePipelineResponseExample1: { value: '{\n  "result": "updated"\n}' },
              },
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ connector_id: TypesIdSchema }))),
    validator(
      'json',
      toStandardSchemaV1(Type.Object({ pipeline: ConnectorTypesIngestPipelineParamsSchema })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_connector/:connector_id/_scheduling',
    describeRoute({
      tags: ['connector'],
      summary: 'Update the connector scheduling',
      operationId: 'connector-update-scheduling',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Object({ result: TypesResultSchema }))),
              examples: {
                ConnectorUpdateSchedulingResponseExample1: { value: '{\n  "result": "updated"\n}' },
              },
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ connector_id: TypesIdSchema }))),
    validator(
      'json',
      toStandardSchemaV1(Type.Object({ scheduling: ConnectorTypesSchedulingConfigurationSchema })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_connector/:connector_id/_service_type',
    describeRoute({
      tags: ['connector'],
      summary: 'Update the connector service type',
      operationId: 'connector-update-service-type',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Object({ result: TypesResultSchema }))),
              examples: {
                ConnectorUpdateServiceTypeResponseExample1: {
                  value: '{\n  "result": "updated"\n}',
                },
              },
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ connector_id: TypesIdSchema }))),
    validator('json', toStandardSchemaV1(Type.Object({ service_type: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_connector/:connector_id/_status',
    describeRoute({
      tags: ['connector'],
      summary: 'Update the connector status',
      operationId: 'connector-update-status',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Object({ result: TypesResultSchema }))),
              examples: {
                ConnectorUpdateStatusResponseExample1: { value: '{\n  "result": "updated"\n}' },
              },
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ connector_id: TypesIdSchema }))),
    validator(
      'json',
      toStandardSchemaV1(Type.Object({ status: ConnectorTypesConnectorStatusSchema })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
