import { t } from 'elysia'
import {
  EventEnrichmentAssociationSchema,
  EventEnrichmentOrchestrationPathSchema,
  EventEnrichmentReferenceSchema,
  EventEnrichmentSchema,
  OrchestrationCacheVariableExternalDataSchema,
  OrchestrationCacheVariableRecentValueSchema,
  OrchestrationCacheVariableTriggerEventCountSchema,
  RecommendedRuleDecisionSchema,
  ServiceNowCredentialsInputSchema,
  ServiceNowCredentialsSchema,
  ServiceNowTableInputSchema,
} from './schemas'

export const OrchestrationCacheVariablePostRequestRequestBodySchema = t.Object({
  cache_variable: t.Union([
    OrchestrationCacheVariableRecentValueSchema,
    OrchestrationCacheVariableTriggerEventCountSchema,
    OrchestrationCacheVariableExternalDataSchema,
  ]),
})

export const OrchestrationCacheVariablePutRequestRequestBodySchema = t.Object({
  cache_variable: t.Union([
    OrchestrationCacheVariableRecentValueSchema,
    OrchestrationCacheVariableTriggerEventCountSchema,
    OrchestrationCacheVariableExternalDataSchema,
  ]),
})

export const OrchestrationCacheVariableDataPutRequestRequestBodySchema = t.Union([
  t.Unknown(),
  t.Unknown(),
  t.Unknown(),
])

export const OrchestrationCacheVariableDataPutResponseRequestBodySchema = t.Union([
  t.Unknown(),
  t.Unknown(),
  t.Unknown(),
])

export const CreateWorkflowIntegrationConnectionRequestBodySchema = t.Object(
  {
    id: t.ReadonlyOptional(t.String({ description: 'The ID of the connection', readOnly: true })),
    type: t.ReadonlyOptional(
      t.String({ description: 'The type of the connection', readOnly: true }),
    ),
    integration_id: t.ReadonlyOptional(
      t.String({
        description: 'The integration ID that this connection is associated with',
        readOnly: true,
      }),
    ),
    name: t.String({ description: 'The name given to the connection' }),
    service_url: t.Optional(
      t.String({ description: 'The URL of the service that this connection is associated with' }),
    ),
    external_id: t.Optional(
      t.String({
        description: 'The ID of the external system that this connection is used to connect to',
      }),
    ),
    external_id_label: t.Optional(
      t.String({
        description: 'The label of the external system that this connection is used to connect to',
      }),
    ),
    scopes: t.Optional(
      t.Array(t.String({ description: 'The scopes that this connection has access to' })),
    ),
    is_default: t.Optional(
      t.Boolean({
        description:
          'Whether or not this connection is the default connection for this integration',
      }),
    ),
    health: t.ReadonlyOptional(
      t.Object(
        {
          is_healthy: t.ReadonlyOptional(
            t.Boolean({ description: 'Whether or not the connection is healthy', readOnly: true }),
          ),
          health_message: t.ReadonlyOptional(
            t.String({
              description: 'A message describing the health of the connection',
              readOnly: true,
            }),
          ),
          last_checked_at: t.ReadonlyOptional(
            t.Date({ description: 'The timestamp of the last health check', readOnly: true }),
          ),
        },
        { readOnly: true },
      ),
    ),
    configuration: t.Optional(
      t.Object(
        {},
        {
          description:
            "The configuration for this connection.\nThe configuration schema is defined in the Workflow Integration's `configuration_schema` property.\nIt is dynamic based on the specific Workflow Integration.\n",
        },
      ),
    ),
    secrets: t.Object(
      {},
      {
        description:
          "The secrets for this connection.\nThe secrets schema is defined in the Workflow Integration's `secrets_schema` property.\nIt is dynamic based on the specific Workflow Integration.\nThis field is write-only and will always be `null` on a response so that secrets are not leaked.\n",
      },
    ),
    teams: t.Optional(
      t.Array(
        t.Object({
          team_id: t.Optional(t.String({ description: 'The ID of the team' })),
          type: t.Optional(t.Literal('team_reference')),
        }),
        { description: 'The teams whose managers are allowed to use or edit this connection' },
      ),
    ),
    apps: t.Optional(
      t.Array(
        t.Object({
          app_id: t.Optional(t.String({ description: 'The ID of the app' })),
          type: t.Optional(t.Literal('pd_app_reference')),
        }),
        { description: 'The app IDs for this connection' },
      ),
    ),
  },
  { description: 'Create a new connection for a Workflow Integration' },
)

export const UpdateWorkflowIntegrationConnectionRequestBodySchema = t.Object(
  {
    id: t.ReadonlyOptional(t.String({ description: 'The ID of the connection', readOnly: true })),
    type: t.ReadonlyOptional(
      t.String({ description: 'The type of the connection', readOnly: true }),
    ),
    integration_id: t.ReadonlyOptional(
      t.String({
        description: 'The integration ID that this connection is associated with',
        readOnly: true,
      }),
    ),
    name: t.String({ description: 'The name given to the connection' }),
    service_url: t.Optional(
      t.String({ description: 'The URL of the service that this connection is associated with' }),
    ),
    external_id: t.Optional(
      t.String({
        description: 'The ID of the external system that this connection is used to connect to',
      }),
    ),
    external_id_label: t.Optional(
      t.String({
        description: 'The label of the external system that this connection is used to connect to',
      }),
    ),
    scopes: t.Optional(
      t.Array(t.String({ description: 'The scopes that this connection has access to' })),
    ),
    is_default: t.Optional(
      t.Boolean({
        description:
          'Whether or not this connection is the default connection for this integration',
      }),
    ),
    health: t.ReadonlyOptional(
      t.Object(
        {
          is_healthy: t.ReadonlyOptional(
            t.Boolean({ description: 'Whether or not the connection is healthy', readOnly: true }),
          ),
          health_message: t.ReadonlyOptional(
            t.String({
              description: 'A message describing the health of the connection',
              readOnly: true,
            }),
          ),
          last_checked_at: t.ReadonlyOptional(
            t.Date({ description: 'The timestamp of the last health check', readOnly: true }),
          ),
        },
        { readOnly: true },
      ),
    ),
    configuration: t.Optional(
      t.Object(
        {},
        {
          description:
            "The configuration for this connection.\nThe configuration schema is defined in the Workflow Integration's `configuration_schema` property.\nIt is dynamic based on the specific Workflow Integration.\n",
        },
      ),
    ),
    secrets: t.Object(
      {},
      {
        description:
          "The secrets for this connection.\nThe secrets schema is defined in the Workflow Integration's `secrets_schema` property.\nIt is dynamic based on the specific Workflow Integration.\nThis field is write-only and will always be `null` on a response so that secrets are not leaked.\n",
      },
    ),
    teams: t.Optional(
      t.Array(
        t.Object({
          team_id: t.Optional(t.String({ description: 'The ID of the team' })),
          type: t.Optional(t.Literal('team_reference')),
        }),
        { description: 'The teams whose managers are allowed to use or edit this connection' },
      ),
    ),
    apps: t.Optional(
      t.Array(
        t.Object({
          app_id: t.Optional(t.String({ description: 'The ID of the app' })),
          type: t.Optional(t.Literal('pd_app_reference')),
        }),
        { description: 'The app IDs for this connection' },
      ),
    ),
  },
  { description: 'Update a connection for a Workflow Integration' },
)

export const RecommendationDismissRequestRequestBodySchema = RecommendedRuleDecisionSchema

export const EventEnrichmentPostRequestRequestBodySchema = t.Object({
  event_enrichment: EventEnrichmentSchema,
})

export const EventEnrichmentPutRequestRequestBodySchema = t.Object({
  event_enrichment: EventEnrichmentSchema,
})

export const EventEnrichmentDefaultPutRequestRequestBodySchema = t.Object({
  default: t.Optional(t.Union([EventEnrichmentReferenceSchema, t.Null()])),
})

export const EventEnrichmentRulesPutRequestRequestBodySchema = t.Object({
  orchestration_path: EventEnrichmentOrchestrationPathSchema,
})

export const EventEnrichmentAssociationPostRequestRequestBodySchema = t.Object({
  associations: t.Array(EventEnrichmentAssociationSchema),
})

export const EventEnrichmentAssociationDeleteRequestRequestBodySchema = t.Object({
  associations: t.Array(EventEnrichmentAssociationSchema),
})

export const EnrichmentSchemaPostRequestRequestBodySchema = t.Object({
  integration_type: t.Optional(
    t.Literal('CSV', {
      description:
        'The schema source. Only `CSV` is supported through the API; the schema is always recorded as `CSV` regardless of the value sent.',
    }),
  ),
  name: t.String({ maxLength: 50, description: 'Display name of the enrichment schema.' }),
  description: t.Optional(
    t.String({ maxLength: 2048, description: 'Description of this set of enrichment data.' }),
  ),
  fields: t.Array(
    t.Object({
      name: t.String({
        maxLength: 256,
        description: 'The name of the field. Must be unique within the schema (case-insensitive).',
      }),
      type: t.UnionEnum(['query', 'enriched'], {
        description:
          'How the field is used. `query` fields match incoming events to records (case-insensitive); `enriched` fields carry the data added to a matched event.',
        default: undefined,
      }),
    }),
    {
      minItems: 2,
      maxItems: 25,
      description:
        'The schema fields. Must include 1-3 query fields and at least one enriched field, up to 25 fields total. Field names must be unique (case-insensitive).',
    },
  ),
})

export const EnrichmentSchemaPutRequestRequestBodySchema = t.Object({
  schema: t.Object({
    name: t.Optional(
      t.String({ maxLength: 50, description: 'Display name of the enrichment schema.' }),
    ),
    description: t.Optional(
      t.String({ maxLength: 2048, description: 'Description of this set of enrichment data.' }),
    ),
  }),
})

export const EnrichmentRecordsCsvUploadRequestRequestBodySchema = t.Unknown()

export const EnrichmentQueryPostRequestRequestBodySchema = t.Object({
  schema_id: t.String({ format: 'uuid', description: 'The ID of the enrichment schema to query.' }),
  query: t.Array(
    t.Object({
      field: t.String({ description: 'The query field name.' }),
      value: t.String({ description: 'The value to match for this field.' }),
    }),
    {
      minItems: 1,
      maxItems: 3,
      description:
        'The query field values to match against. Up to 3 query fields may be supplied; all must match.',
    },
  ),
})

export const ServiceNowIntegrationPostRequestRequestBodySchema = t.Object({
  name: t.String({ maxLength: 100, description: 'The name of the integration.' }),
  description: t.Optional(
    t.String({ maxLength: 500, description: 'An optional description of the integration.' }),
  ),
  cmdb_tables: t.Array(ServiceNowTableInputSchema, {
    minItems: 1,
    maxItems: 8,
    description:
      'The ServiceNow CMDB table configurations. An integration must have between 1 and 8 tables.',
  }),
})

export const ServiceNowTablePostRequestRequestBodySchema = t.Object({
  cmdb_table: ServiceNowTableInputSchema,
})

export const ServiceNowTablePutRequestRequestBodySchema = t.Object({
  cmdb_table: ServiceNowTableInputSchema,
})

export const ServiceNowCredentialsPostRequestRequestBodySchema = t.Object({
  credentials: ServiceNowCredentialsInputSchema,
})

export const ServiceNowCredentialsPutRequestRequestBodySchema = t.Object({
  credentials: ServiceNowCredentialsSchema,
})
