import { t } from 'elysia'
import {
  EnrichmentRecordSchema,
  EnrichmentSchemaSchema,
  EventEnrichmentAssociationSchema,
  EventEnrichmentDefaultSchema,
  EventEnrichmentOrchestrationPathSchema,
  EventEnrichmentSchema,
  EventEnrichmentsSchema,
  OrchestrationCacheVariableExternalDataSchema,
  OrchestrationCacheVariableRecentValueSchema,
  OrchestrationCacheVariableTriggerEventCountSchema,
  OrchestrationRouterSchema,
  OrchestrationUnroutedSchema,
  RecommendedRuleSchema,
  ServiceNowCredentialsSchema,
  ServiceNowIntegrationSchema,
  ServiceNowTableSchema,
  ServiceOrchestrationSchema,
  V3ErrorResponseSchema,
} from './schemas'

export const BadRequestResponseSchema = V3ErrorResponseSchema

export const ArgumentErrorResponseSchema = t.Unknown()

export const ConflictResponseSchema = t.Object(
  {
    error: t.Optional(
      t.Object(
        {
          code: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, readOnly: true })),
          message: t.ReadonlyOptional(
            t.String({ description: 'Error message string', readOnly: true }),
          ),
          errors: t.ReadonlyOptional(
            t.Array(t.String({ description: 'Human-readable error details', readOnly: true }), {
              readOnly: true,
            }),
          ),
        },
        { example: { message: 'Not Found', code: 2100 } },
      ),
    ),
  },
  { description: 'Generic error response from the PagerDuty API' },
)

export const ForbiddenResponseSchema = t.Unknown()

export const InternalServerErrorResponseSchema = t.Unknown()

export const NotAllowedResponseSchema = t.Unknown()

export const NotFoundResponseSchema = t.Unknown()

export const TooManyRequestsResponseSchema = t.Unknown()

export const PaymentRequiredResponseSchema = t.Unknown()

export const UnauthorizedResponseSchema = t.Unknown()

export const UnprocessableEntityResponseSchema = t.Unknown()

export const RequestEntityTooLargeResponseSchema = t.Unknown()

export const OrchestrationCacheVariableListResponseResponseSchema = t.Object({
  cache_variables: t.Optional(
    t.Array(
      t.Union([
        OrchestrationCacheVariableRecentValueSchema,
        OrchestrationCacheVariableTriggerEventCountSchema,
        OrchestrationCacheVariableExternalDataSchema,
      ]),
    ),
  ),
})

export const OrchestrationCacheVariableGetResponseResponseSchema = t.Object({
  cache_variable: t.Optional(
    t.Union([
      OrchestrationCacheVariableRecentValueSchema,
      OrchestrationCacheVariableTriggerEventCountSchema,
      OrchestrationCacheVariableExternalDataSchema,
    ]),
  ),
})

export const OrchestrationCacheVariableGetDataResponseResponseSchema = t.Union([
  t.Object(
    {
      cache_variable_data: t.String({
        example: 'Hello World!',
        description:
          'The string value to set on an external data cache variable configured with `data_type: string`.',
      }),
      updated_at: t.ReadonlyOptional(
        t.Date({
          description: 'The date/time the cache variable data was last updated.',
          readOnly: true,
        }),
      ),
    },
    { title: 'String Data' },
  ),
  t.Object(
    {
      cache_variable_data: t.Number({
        example: 45.678,
        description:
          'The number value to set on an external data cache variable configured with `data_type: number`.',
      }),
      updated_at: t.ReadonlyOptional(
        t.Date({
          description: 'The date/time the cache variable data was last updated.',
          readOnly: true,
        }),
      ),
    },
    { title: 'Number Data' },
  ),
  t.Object(
    {
      cache_variable_data: t.Boolean({
        example: true,
        description:
          'The boolean value to set on an external data cache variable configured with `data_type: boolean`.',
      }),
      updated_at: t.ReadonlyOptional(
        t.Date({
          description: 'The date/time the cache variable data was last updated.',
          readOnly: true,
        }),
      ),
    },
    { title: 'Boolean Data' },
  ),
])

export const OrchestrationCacheVariablePostResponseResponseSchema = t.Object({
  cache_variable: t.Optional(
    t.Union([
      OrchestrationCacheVariableRecentValueSchema,
      OrchestrationCacheVariableTriggerEventCountSchema,
      OrchestrationCacheVariableExternalDataSchema,
    ]),
  ),
})

export const OrchestrationCacheVariablePutResponseResponseSchema = t.Object({
  cache_variable: t.Optional(
    t.Union([
      OrchestrationCacheVariableRecentValueSchema,
      OrchestrationCacheVariableTriggerEventCountSchema,
      OrchestrationCacheVariableExternalDataSchema,
    ]),
  ),
})

export const OrchestrationPathRouterTypeResponseResponseSchema = OrchestrationRouterSchema

export const OrchestrationPathServiceTypeResponseResponseSchema = ServiceOrchestrationSchema

export const OrchestrationPathServiceActiveResponseResponseSchema = t.Object({
  active: t.Optional(t.Boolean({ description: 'The status of the service orchestration.' })),
})

export const OrchestrationPathUnroutedTypeResponseResponseSchema = OrchestrationUnroutedSchema

export const WebhookBadRequestResponseSchema = t.Void()

export const WebhookUnauthorizedResponseSchema = t.Void()

export const WebhookForbiddenResponseSchema = t.Void()

export const WebhookNotFoundResponseSchema = t.Void()

export const RecommendationListResponseResponseSchema = t.Object({
  recommended_rules: t.Optional(t.Array(RecommendedRuleSchema)),
  next_cursor: t.Optional(
    t.Union([
      t.String({
        description:
          'Cursor to retrieve the next page of results. Null if there are no more results.',
      }),
      t.Null(),
    ]),
  ),
})

export const RecommendationActionResponseResponseSchema = t.Object({
  status: t.Optional(t.Literal('ok')),
})

export const EventEnrichmentListResponseResponseSchema = EventEnrichmentsSchema

export const EventEnrichmentPostResponseResponseSchema = t.Object({
  event_enrichment: t.Optional(EventEnrichmentSchema),
})

export const EventEnrichmentGetResponseResponseSchema = t.Object({
  event_enrichment: t.Optional(EventEnrichmentSchema),
})

export const EventEnrichmentPutResponseResponseSchema = t.Object({
  event_enrichment: t.Optional(EventEnrichmentSchema),
})

export const EventEnrichmentDefaultGetResponseResponseSchema = EventEnrichmentDefaultSchema

export const EventEnrichmentDefaultPutResponseResponseSchema = EventEnrichmentDefaultSchema

export const EventEnrichmentRulesGetResponseResponseSchema = t.Object({
  orchestration_path: t.Optional(EventEnrichmentOrchestrationPathSchema),
})

export const EventEnrichmentRulesPutResponseResponseSchema = t.Object({
  orchestration_path: t.Optional(EventEnrichmentOrchestrationPathSchema),
})

export const EventEnrichmentAssociationListResponseResponseSchema = t.Object({
  associations: t.Optional(t.Array(EventEnrichmentAssociationSchema)),
  limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  more: t.Optional(t.Boolean()),
  total: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
})

export const EventEnrichmentAssociationPostResponseResponseSchema = t.Object({
  status: t.Optional(t.Literal('created')),
})

export const EventEnrichmentAssociationMultiStatusResponseResponseSchema = t.Object({
  associations: t.Optional(
    t.Array(
      t.Object({
        status: t.Optional(
          t.Integer({
            maximum: 9007199254740991,
            description: 'The HTTP status code for this individual association attempt.',
          }),
        ),
        errors: t.Optional(
          t.Array(t.String(), {
            description: 'Error messages for this association attempt, if any.',
          }),
        ),
        association: t.Optional(
          t.Object({
            type: t.Optional(
              t.UnionEnum(['service_reference', 'event_orchestration_reference'], {
                default: undefined,
              }),
            ),
            id: t.Optional(t.String()),
          }),
        ),
      }),
    ),
  ),
})

export const EventEnrichmentAssociationDeleteResponseResponseSchema = t.Object({
  status: t.Optional(t.Literal('ok')),
})

export const EnrichmentSchemaPostResponseResponseSchema = t.Object({
  schema: t.Optional(EnrichmentSchemaSchema),
})

export const EnrichmentSchemaCsvCreateResponseResponseSchema = t.Object({
  schema: t.Optional(EnrichmentSchemaSchema),
})

export const EnrichmentSchemaGetResponseResponseSchema = t.Object({
  schema: t.Optional(EnrichmentSchemaSchema),
})

export const EnrichmentSchemaListResponseResponseSchema = t.Object({
  schemas: t.Optional(
    t.Array(EnrichmentSchemaSchema, { description: 'The list of enrichment schemas.' }),
  ),
})

export const EnrichmentSchemaPutResponseResponseSchema = t.Object({
  schema: t.Optional(EnrichmentSchemaSchema),
})

export const EnrichmentSchemaDeleteResponseResponseSchema = t.Object({
  schema: t.Optional(EnrichmentSchemaSchema),
})

export const EnrichmentRecordsCsvUploadResponseResponseSchema = t.Object({
  upload_id: t.Optional(
    t.String({ format: 'uuid', description: 'Unique identifier for the CSV upload operation.' }),
  ),
  schema_id: t.Optional(
    t.String({ format: 'uuid', description: 'The schema the CSV data is being uploaded to.' }),
  ),
  filename: t.Optional(
    t.Union([t.String({ description: 'Original filename of the uploaded CSV file.' }), t.Null()]),
  ),
  size_bytes: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Size of the uploaded file in bytes.',
    }),
  ),
  status: t.Optional(t.String({ description: 'Status of the upload operation.' })),
  accepted_at: t.Optional(t.Date({ description: 'Timestamp when the upload was accepted.' })),
})

export const EnrichmentRecordsListResponseResponseSchema = t.Object({
  schema_id: t.Optional(
    t.String({ format: 'uuid', description: 'The schema the records belong to.' }),
  ),
  records: t.Optional(
    t.Array(EnrichmentRecordSchema, { description: 'The page of enrichment records.' }),
  ),
  next_cursor: t.Optional(
    t.Union([
      t.String({
        description: 'Cursor for fetching the next page, or `null` if there are no more pages.',
      }),
      t.Null(),
    ]),
  ),
})

export const EnrichmentRecordDeleteResponseResponseSchema = t.Object({
  record: t.Optional(EnrichmentRecordSchema),
})

export const EnrichmentQueryPostResponseResponseSchema = t.Object({
  records: t.Optional(
    t.Array(EnrichmentRecordSchema, { description: 'The enrichment records matching the query.' }),
  ),
})

export const ServiceNowIntegrationPostResponseResponseSchema = t.Object({
  integration: t.Optional(ServiceNowIntegrationSchema),
})

export const ServiceNowIntegrationGetResponseResponseSchema = t.Object({
  integration: t.Optional(ServiceNowIntegrationSchema),
})

export const ServiceNowIntegrationListResponseResponseSchema = t.Object({
  integrations: t.Optional(
    t.Array(ServiceNowIntegrationSchema, {
      description: 'The list of ServiceNow enrichment integrations.',
    }),
  ),
})

export const ServiceNowTablePostResponseResponseSchema = t.Object({
  cmdb_table: t.Optional(ServiceNowTableSchema),
})

export const ServiceNowTablePutResponseResponseSchema = t.Object({
  cmdb_table: t.Optional(ServiceNowTableSchema),
})

export const ServiceNowTableEnableResponseResponseSchema = t.Object({
  status: t.Optional(t.String({ description: 'The outcome of the enable operation.' })),
  message: t.Optional(t.String({ description: 'A human-readable message describing the result.' })),
})

export const ServiceNowTableTestResponseResponseSchema = t.Object({
  enrichment_data: t.Optional(
    t.Array(t.Record(t.String(), t.String()), {
      description: 'Sample records retrieved from ServiceNow, each keyed by ServiceNow field name.',
    }),
  ),
})

export const ServiceNowCredentialsPostResponseResponseSchema = t.Object({
  credentials: t.Optional(ServiceNowCredentialsSchema),
})

export const ServiceNowCredentialsGetResponseResponseSchema = t.Object({
  credentials: t.Optional(ServiceNowCredentialsSchema),
})

export const ServiceNowCredentialsPutResponseResponseSchema = t.Object({
  credentials: t.Optional(ServiceNowCredentialsSchema),
})
