import { t, type UnwrapSchema } from 'elysia'
import {
  EnrichmentRecordSchema,
  EnrichmentSchemaSchema,
  EventEnrichmentSchema,
  EventEnrichmentAssociationSchema,
  EventEnrichmentOrchestrationPathSchema,
  EventEnrichmentReferenceSchema,
  ServiceNowCredentialsSchema,
  ServiceNowCredentialsInputSchema,
  ServiceNowIntegrationSchema,
  ServiceNowTableSchema,
  ServiceNowTableInputSchema,
} from '../../components/schemas'

export const EnrichmentModel = {
  listServiceNowIntegrationsHeaders: t.Object({
    accept: t.String({ default: 'application/vnd.pagerduty+json;version=2' }),
  }),
  listServiceNowIntegrationsResponse200: t.Object({
    integrations: t.Optional(
      t.Array(ServiceNowIntegrationSchema, {
        description: 'The list of ServiceNow enrichment integrations.',
      }),
    ),
  }),
  listServiceNowIntegrationsResponse401: t.Unknown(),
  listServiceNowIntegrationsResponse403: t.Unknown(),
  listServiceNowIntegrationsResponse429: t.Unknown(),
  listServiceNowIntegrationsResponse500: t.Unknown(),
  createServiceNowIntegrationHeaders: t.Object({
    accept: t.String({ default: 'application/vnd.pagerduty+json;version=2' }),
    'content-type': t.Literal('application/json', { default: 'application/json' }),
  }),
  createServiceNowIntegrationBody: t.Object({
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
  }),
  createServiceNowIntegrationResponse201: t.Object({
    integration: t.Optional(ServiceNowIntegrationSchema),
  }),
  createServiceNowIntegrationResponse400: t.Unknown(),
  createServiceNowIntegrationResponse401: t.Unknown(),
  createServiceNowIntegrationResponse403: t.Unknown(),
  createServiceNowIntegrationResponse429: t.Unknown(),
  createServiceNowIntegrationResponse500: t.Unknown(),
  getServiceNowIntegrationParams: t.Object({ integration_id: t.String() }),
  getServiceNowIntegrationHeaders: t.Object({
    accept: t.String({ default: 'application/vnd.pagerduty+json;version=2' }),
  }),
  getServiceNowIntegrationResponse200: t.Object({
    integration: t.Optional(ServiceNowIntegrationSchema),
  }),
  getServiceNowIntegrationResponse401: t.Unknown(),
  getServiceNowIntegrationResponse403: t.Unknown(),
  getServiceNowIntegrationResponse404: t.Unknown(),
  getServiceNowIntegrationResponse429: t.Unknown(),
  getServiceNowIntegrationResponse500: t.Unknown(),
  deleteServiceNowIntegrationParams: t.Object({ integration_id: t.String() }),
  deleteServiceNowIntegrationHeaders: t.Object({
    accept: t.String({ default: 'application/vnd.pagerduty+json;version=2' }),
  }),
  deleteServiceNowIntegrationResponse401: t.Unknown(),
  deleteServiceNowIntegrationResponse403: t.Unknown(),
  deleteServiceNowIntegrationResponse404: t.Unknown(),
  deleteServiceNowIntegrationResponse429: t.Unknown(),
  deleteServiceNowIntegrationResponse500: t.Unknown(),
  addServiceNowTableParams: t.Object({ integration_id: t.String() }),
  addServiceNowTableHeaders: t.Object({
    accept: t.String({ default: 'application/vnd.pagerduty+json;version=2' }),
    'content-type': t.Literal('application/json', { default: 'application/json' }),
  }),
  addServiceNowTableBody: t.Object({ cmdb_table: ServiceNowTableInputSchema }),
  addServiceNowTableResponse201: t.Object({ cmdb_table: t.Optional(ServiceNowTableSchema) }),
  addServiceNowTableResponse400: t.Unknown(),
  addServiceNowTableResponse401: t.Unknown(),
  addServiceNowTableResponse403: t.Unknown(),
  addServiceNowTableResponse404: t.Unknown(),
  addServiceNowTableResponse429: t.Unknown(),
  addServiceNowTableResponse500: t.Unknown(),
  updateServiceNowTableParams: t.Object({ integration_id: t.String(), table_id: t.String() }),
  updateServiceNowTableHeaders: t.Object({
    accept: t.String({ default: 'application/vnd.pagerduty+json;version=2' }),
    'content-type': t.Literal('application/json', { default: 'application/json' }),
  }),
  updateServiceNowTableBody: t.Object({ cmdb_table: ServiceNowTableInputSchema }),
  updateServiceNowTableResponse200: t.Object({ cmdb_table: t.Optional(ServiceNowTableSchema) }),
  updateServiceNowTableResponse400: t.Unknown(),
  updateServiceNowTableResponse401: t.Unknown(),
  updateServiceNowTableResponse403: t.Unknown(),
  updateServiceNowTableResponse404: t.Unknown(),
  updateServiceNowTableResponse429: t.Unknown(),
  updateServiceNowTableResponse500: t.Unknown(),
  deleteServiceNowTableParams: t.Object({ integration_id: t.String(), table_id: t.String() }),
  deleteServiceNowTableHeaders: t.Object({
    accept: t.String({ default: 'application/vnd.pagerduty+json;version=2' }),
  }),
  deleteServiceNowTableResponse401: t.Unknown(),
  deleteServiceNowTableResponse403: t.Unknown(),
  deleteServiceNowTableResponse404: t.Unknown(),
  deleteServiceNowTableResponse429: t.Unknown(),
  deleteServiceNowTableResponse500: t.Unknown(),
  enableServiceNowTableSyncParams: t.Object({ integration_id: t.String(), table_id: t.String() }),
  enableServiceNowTableSyncHeaders: t.Object({
    accept: t.String({ default: 'application/vnd.pagerduty+json;version=2' }),
  }),
  enableServiceNowTableSyncResponse200: t.Object({
    status: t.Optional(t.String({ description: 'The outcome of the enable operation.' })),
    message: t.Optional(
      t.String({ description: 'A human-readable message describing the result.' }),
    ),
  }),
  enableServiceNowTableSyncResponse401: t.Unknown(),
  enableServiceNowTableSyncResponse403: t.Unknown(),
  enableServiceNowTableSyncResponse404: t.Unknown(),
  enableServiceNowTableSyncResponse429: t.Unknown(),
  enableServiceNowTableSyncResponse500: t.Unknown(),
  testServiceNowTableParams: t.Object({ integration_id: t.String(), table_id: t.String() }),
  testServiceNowTableHeaders: t.Object({
    accept: t.String({ default: 'application/vnd.pagerduty+json;version=2' }),
  }),
  testServiceNowTableResponse200: t.Object({
    enrichment_data: t.Optional(
      t.Array(t.Record(t.String(), t.String()), {
        description:
          'Sample records retrieved from ServiceNow, each keyed by ServiceNow field name.',
      }),
    ),
  }),
  testServiceNowTableResponse400: t.Unknown(),
  testServiceNowTableResponse401: t.Unknown(),
  testServiceNowTableResponse403: t.Unknown(),
  testServiceNowTableResponse404: t.Unknown(),
  testServiceNowTableResponse429: t.Unknown(),
  testServiceNowTableResponse500: t.Unknown(),
  createServiceNowCredentialsHeaders: t.Object({
    accept: t.String({ default: 'application/vnd.pagerduty+json;version=2' }),
    'content-type': t.Literal('application/json', { default: 'application/json' }),
  }),
  createServiceNowCredentialsBody: t.Object({ credentials: ServiceNowCredentialsInputSchema }),
  createServiceNowCredentialsResponse201: t.Object({
    credentials: t.Optional(ServiceNowCredentialsSchema),
  }),
  createServiceNowCredentialsResponse400: t.Unknown(),
  createServiceNowCredentialsResponse401: t.Unknown(),
  createServiceNowCredentialsResponse403: t.Unknown(),
  createServiceNowCredentialsResponse429: t.Unknown(),
  createServiceNowCredentialsResponse500: t.Unknown(),
  getServiceNowCredentialsParams: t.Object({ credentials_id: t.String() }),
  getServiceNowCredentialsHeaders: t.Object({
    accept: t.String({ default: 'application/vnd.pagerduty+json;version=2' }),
  }),
  getServiceNowCredentialsResponse200: t.Object({
    credentials: t.Optional(ServiceNowCredentialsSchema),
  }),
  getServiceNowCredentialsResponse401: t.Unknown(),
  getServiceNowCredentialsResponse403: t.Unknown(),
  getServiceNowCredentialsResponse404: t.Unknown(),
  getServiceNowCredentialsResponse429: t.Unknown(),
  getServiceNowCredentialsResponse500: t.Unknown(),
  updateServiceNowCredentialsParams: t.Object({ credentials_id: t.String() }),
  updateServiceNowCredentialsHeaders: t.Object({
    accept: t.String({ default: 'application/vnd.pagerduty+json;version=2' }),
    'content-type': t.Literal('application/json', { default: 'application/json' }),
  }),
  updateServiceNowCredentialsBody: t.Object({ credentials: ServiceNowCredentialsSchema }),
  updateServiceNowCredentialsResponse200: t.Object({
    credentials: t.Optional(ServiceNowCredentialsSchema),
  }),
  updateServiceNowCredentialsResponse400: t.Unknown(),
  updateServiceNowCredentialsResponse401: t.Unknown(),
  updateServiceNowCredentialsResponse403: t.Unknown(),
  updateServiceNowCredentialsResponse404: t.Unknown(),
  updateServiceNowCredentialsResponse429: t.Unknown(),
  updateServiceNowCredentialsResponse500: t.Unknown(),
  deleteServiceNowCredentialsParams: t.Object({ credentials_id: t.String() }),
  deleteServiceNowCredentialsHeaders: t.Object({
    accept: t.String({ default: 'application/vnd.pagerduty+json;version=2' }),
  }),
  deleteServiceNowCredentialsResponse400: t.Unknown(),
  deleteServiceNowCredentialsResponse401: t.Unknown(),
  deleteServiceNowCredentialsResponse403: t.Unknown(),
  deleteServiceNowCredentialsResponse404: t.Unknown(),
  deleteServiceNowCredentialsResponse429: t.Unknown(),
  deleteServiceNowCredentialsResponse500: t.Unknown(),
  queryEnrichmentDataHeaders: t.Object({
    accept: t.String({ default: 'application/vnd.pagerduty+json;version=2' }),
    'content-type': t.Literal('application/json', { default: 'application/json' }),
  }),
  queryEnrichmentDataBody: t.Object({
    schema_id: t.String({
      format: 'uuid',
      description: 'The ID of the enrichment schema to query.',
    }),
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
  }),
  queryEnrichmentDataResponse200: t.Object({
    records: t.Optional(
      t.Array(EnrichmentRecordSchema, {
        description: 'The enrichment records matching the query.',
      }),
    ),
  }),
  queryEnrichmentDataResponse400: t.Unknown(),
  queryEnrichmentDataResponse401: t.Unknown(),
  queryEnrichmentDataResponse403: t.Unknown(),
  queryEnrichmentDataResponse404: t.Unknown(),
  queryEnrichmentDataResponse429: t.Unknown(),
  queryEnrichmentDataResponse500: t.Unknown(),
  listEnrichmentSchemasHeaders: t.Object({
    accept: t.String({ default: 'application/vnd.pagerduty+json;version=2' }),
  }),
  listEnrichmentSchemasResponse200: t.Object({
    schemas: t.Optional(
      t.Array(EnrichmentSchemaSchema, { description: 'The list of enrichment schemas.' }),
    ),
  }),
  listEnrichmentSchemasResponse401: t.Unknown(),
  listEnrichmentSchemasResponse403: t.Unknown(),
  listEnrichmentSchemasResponse429: t.Unknown(),
  listEnrichmentSchemasResponse500: t.Unknown(),
  createEnrichmentSchemaQuery: t.Object({ filename: t.Optional(t.String()) }),
  createEnrichmentSchemaHeaders: t.Object({
    accept: t.String({ default: 'application/vnd.pagerduty+json;version=2' }),
    'content-type': t.Literal('application/json', { default: 'application/json' }),
  }),
  createEnrichmentSchemaBody: t.Object({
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
          description:
            'The name of the field. Must be unique within the schema (case-insensitive).',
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
  }),
  createEnrichmentSchemaResponse201: t.Object({ schema: t.Optional(EnrichmentSchemaSchema) }),
  createEnrichmentSchemaResponse202: t.Object({ schema: t.Optional(EnrichmentSchemaSchema) }),
  createEnrichmentSchemaResponse400: t.Unknown(),
  createEnrichmentSchemaResponse401: t.Unknown(),
  createEnrichmentSchemaResponse403: t.Unknown(),
  createEnrichmentSchemaResponse429: t.Unknown(),
  createEnrichmentSchemaResponse500: t.Unknown(),
  getEnrichmentSchemaParams: t.Object({ schema_id: t.String({ format: 'uuid' }) }),
  getEnrichmentSchemaHeaders: t.Object({
    accept: t.String({ default: 'application/vnd.pagerduty+json;version=2' }),
  }),
  getEnrichmentSchemaResponse200: t.Object({ schema: t.Optional(EnrichmentSchemaSchema) }),
  getEnrichmentSchemaResponse401: t.Unknown(),
  getEnrichmentSchemaResponse403: t.Unknown(),
  getEnrichmentSchemaResponse404: t.Unknown(),
  getEnrichmentSchemaResponse429: t.Unknown(),
  getEnrichmentSchemaResponse500: t.Unknown(),
  updateEnrichmentSchemaParams: t.Object({ schema_id: t.String({ format: 'uuid' }) }),
  updateEnrichmentSchemaHeaders: t.Object({
    accept: t.String({ default: 'application/vnd.pagerduty+json;version=2' }),
    'content-type': t.Literal('application/json', { default: 'application/json' }),
  }),
  updateEnrichmentSchemaBody: t.Object({
    schema: t.Object({
      name: t.Optional(
        t.String({ maxLength: 50, description: 'Display name of the enrichment schema.' }),
      ),
      description: t.Optional(
        t.String({ maxLength: 2048, description: 'Description of this set of enrichment data.' }),
      ),
    }),
  }),
  updateEnrichmentSchemaResponse200: t.Object({ schema: t.Optional(EnrichmentSchemaSchema) }),
  updateEnrichmentSchemaResponse400: t.Unknown(),
  updateEnrichmentSchemaResponse401: t.Unknown(),
  updateEnrichmentSchemaResponse403: t.Unknown(),
  updateEnrichmentSchemaResponse404: t.Unknown(),
  updateEnrichmentSchemaResponse429: t.Unknown(),
  updateEnrichmentSchemaResponse500: t.Unknown(),
  deleteEnrichmentSchemaParams: t.Object({ schema_id: t.String({ format: 'uuid' }) }),
  deleteEnrichmentSchemaHeaders: t.Object({
    accept: t.String({ default: 'application/vnd.pagerduty+json;version=2' }),
  }),
  deleteEnrichmentSchemaResponse200: t.Object({ schema: t.Optional(EnrichmentSchemaSchema) }),
  deleteEnrichmentSchemaResponse400: t.Unknown(),
  deleteEnrichmentSchemaResponse401: t.Unknown(),
  deleteEnrichmentSchemaResponse403: t.Unknown(),
  deleteEnrichmentSchemaResponse404: t.Unknown(),
  deleteEnrichmentSchemaResponse429: t.Unknown(),
  deleteEnrichmentSchemaResponse500: t.Unknown(),
  listEnrichmentRecordsParams: t.Object({ schema_id: t.String({ format: 'uuid' }) }),
  listEnrichmentRecordsQuery: t.Object({
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 100, default: 100 })),
    cursor: t.Optional(t.String()),
  }),
  listEnrichmentRecordsHeaders: t.Object({
    accept: t.String({ default: 'application/vnd.pagerduty+json;version=2' }),
  }),
  listEnrichmentRecordsResponse200: t.Object({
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
  }),
  listEnrichmentRecordsResponse400: t.Unknown(),
  listEnrichmentRecordsResponse401: t.Unknown(),
  listEnrichmentRecordsResponse403: t.Unknown(),
  listEnrichmentRecordsResponse404: t.Unknown(),
  listEnrichmentRecordsResponse429: t.Unknown(),
  listEnrichmentRecordsResponse500: t.Unknown(),
  uploadEnrichmentCsvParams: t.Object({ schema_id: t.String({ format: 'uuid' }) }),
  uploadEnrichmentCsvQuery: t.Object({ filename: t.Optional(t.String()) }),
  uploadEnrichmentCsvHeaders: t.Object({
    accept: t.String({ default: 'application/vnd.pagerduty+json;version=2' }),
  }),
  uploadEnrichmentCsvBody: t.Form({
    file: t.File({ description: 'The CSV file to upload (max 10 MB).' }),
  }),
  uploadEnrichmentCsvResponse202: t.Object({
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
  }),
  uploadEnrichmentCsvResponse400: t.Unknown(),
  uploadEnrichmentCsvResponse401: t.Unknown(),
  uploadEnrichmentCsvResponse403: t.Unknown(),
  uploadEnrichmentCsvResponse404: t.Unknown(),
  uploadEnrichmentCsvResponse429: t.Unknown(),
  uploadEnrichmentCsvResponse500: t.Unknown(),
  deleteEnrichmentRecordParams: t.Object({
    schema_id: t.String({ format: 'uuid' }),
    record_id: t.String(),
  }),
  deleteEnrichmentRecordHeaders: t.Object({
    accept: t.String({ default: 'application/vnd.pagerduty+json;version=2' }),
  }),
  deleteEnrichmentRecordResponse200: t.Object({ record: t.Optional(EnrichmentRecordSchema) }),
  deleteEnrichmentRecordResponse401: t.Unknown(),
  deleteEnrichmentRecordResponse403: t.Unknown(),
  deleteEnrichmentRecordResponse404: t.Unknown(),
  deleteEnrichmentRecordResponse429: t.Unknown(),
  deleteEnrichmentRecordResponse500: t.Unknown(),
  listEventEnrichmentsQuery: t.Object({
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    'include[]': t.Optional(t.Array(t.Literal('privileges'))),
  }),
  listEventEnrichmentsHeaders: t.Object({
    accept: t.String({ default: 'application/vnd.pagerduty+json;version=2' }),
  }),
  listEventEnrichmentsResponse401: t.Unknown(),
  listEventEnrichmentsResponse403: t.Unknown(),
  listEventEnrichmentsResponse429: t.Unknown(),
  listEventEnrichmentsResponse500: t.Unknown(),
  createEventEnrichmentHeaders: t.Object({
    accept: t.String({ default: 'application/vnd.pagerduty+json;version=2' }),
    'content-type': t.Literal('application/json', { default: 'application/json' }),
  }),
  createEventEnrichmentBody: t.Object({ event_enrichment: EventEnrichmentSchema }),
  createEventEnrichmentResponse200: t.Object({
    event_enrichment: t.Optional(EventEnrichmentSchema),
  }),
  createEventEnrichmentResponse400: t.Unknown(),
  createEventEnrichmentResponse401: t.Unknown(),
  createEventEnrichmentResponse403: t.Unknown(),
  createEventEnrichmentResponse429: t.Unknown(),
  createEventEnrichmentResponse500: t.Unknown(),
  getAccountDefaultEventEnrichmentHeaders: t.Object({
    accept: t.String({ default: 'application/vnd.pagerduty+json;version=2' }),
  }),
  getAccountDefaultEventEnrichmentResponse401: t.Unknown(),
  getAccountDefaultEventEnrichmentResponse403: t.Unknown(),
  getAccountDefaultEventEnrichmentResponse429: t.Unknown(),
  getAccountDefaultEventEnrichmentResponse500: t.Unknown(),
  markEventEnrichmentAsDefaultHeaders: t.Object({
    accept: t.String({ default: 'application/vnd.pagerduty+json;version=2' }),
    'content-type': t.Literal('application/json', { default: 'application/json' }),
  }),
  markEventEnrichmentAsDefaultBody: t.Object({
    default: t.Optional(t.Union([EventEnrichmentReferenceSchema, t.Null()])),
  }),
  markEventEnrichmentAsDefaultResponse400: t.Unknown(),
  markEventEnrichmentAsDefaultResponse401: t.Unknown(),
  markEventEnrichmentAsDefaultResponse403: t.Unknown(),
  markEventEnrichmentAsDefaultResponse404: t.Unknown(),
  markEventEnrichmentAsDefaultResponse429: t.Unknown(),
  markEventEnrichmentAsDefaultResponse500: t.Unknown(),
  getEventEnrichmentParams: t.Object({ id: t.String() }),
  getEventEnrichmentQuery: t.Object({ 'include[]': t.Optional(t.Array(t.Literal('privileges'))) }),
  getEventEnrichmentHeaders: t.Object({
    accept: t.String({ default: 'application/vnd.pagerduty+json;version=2' }),
  }),
  getEventEnrichmentResponse200: t.Object({ event_enrichment: t.Optional(EventEnrichmentSchema) }),
  getEventEnrichmentResponse401: t.Unknown(),
  getEventEnrichmentResponse403: t.Unknown(),
  getEventEnrichmentResponse404: t.Unknown(),
  getEventEnrichmentResponse429: t.Unknown(),
  getEventEnrichmentResponse500: t.Unknown(),
  updateEventEnrichmentParams: t.Object({ id: t.String() }),
  updateEventEnrichmentHeaders: t.Object({
    accept: t.String({ default: 'application/vnd.pagerduty+json;version=2' }),
    'content-type': t.Literal('application/json', { default: 'application/json' }),
  }),
  updateEventEnrichmentBody: t.Object({ event_enrichment: EventEnrichmentSchema }),
  updateEventEnrichmentResponse200: t.Object({
    event_enrichment: t.Optional(EventEnrichmentSchema),
  }),
  updateEventEnrichmentResponse400: t.Unknown(),
  updateEventEnrichmentResponse401: t.Unknown(),
  updateEventEnrichmentResponse403: t.Unknown(),
  updateEventEnrichmentResponse404: t.Unknown(),
  updateEventEnrichmentResponse429: t.Unknown(),
  updateEventEnrichmentResponse500: t.Unknown(),
  deleteEventEnrichmentParams: t.Object({ id: t.String() }),
  deleteEventEnrichmentHeaders: t.Object({
    accept: t.String({ default: 'application/vnd.pagerduty+json;version=2' }),
  }),
  deleteEventEnrichmentResponse401: t.Unknown(),
  deleteEventEnrichmentResponse403: t.Unknown(),
  deleteEventEnrichmentResponse404: t.Unknown(),
  deleteEventEnrichmentResponse429: t.Unknown(),
  deleteEventEnrichmentResponse500: t.Unknown(),
  listEventEnrichmentAssociationsParams: t.Object({ id: t.String() }),
  listEventEnrichmentAssociationsQuery: t.Object({
    association_type: t.Optional(
      t.UnionEnum(['service', 'event_orchestration'], { default: undefined }),
    ),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  listEventEnrichmentAssociationsHeaders: t.Object({
    accept: t.String({ default: 'application/vnd.pagerduty+json;version=2' }),
  }),
  listEventEnrichmentAssociationsResponse200: t.Object({
    associations: t.Optional(t.Array(EventEnrichmentAssociationSchema)),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    more: t.Optional(t.Boolean()),
    total: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
  }),
  listEventEnrichmentAssociationsResponse401: t.Unknown(),
  listEventEnrichmentAssociationsResponse403: t.Unknown(),
  listEventEnrichmentAssociationsResponse404: t.Unknown(),
  listEventEnrichmentAssociationsResponse429: t.Unknown(),
  listEventEnrichmentAssociationsResponse500: t.Unknown(),
  addEventEnrichmentAssociationsParams: t.Object({ id: t.String() }),
  addEventEnrichmentAssociationsHeaders: t.Object({
    accept: t.String({ default: 'application/vnd.pagerduty+json;version=2' }),
    'content-type': t.Literal('application/json', { default: 'application/json' }),
  }),
  addEventEnrichmentAssociationsBody: t.Object({
    associations: t.Array(EventEnrichmentAssociationSchema),
  }),
  addEventEnrichmentAssociationsResponse201: t.Object({ status: t.Optional(t.Literal('created')) }),
  addEventEnrichmentAssociationsResponse207: t.Object({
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
  }),
  addEventEnrichmentAssociationsResponse400: t.Unknown(),
  addEventEnrichmentAssociationsResponse401: t.Unknown(),
  addEventEnrichmentAssociationsResponse403: t.Unknown(),
  addEventEnrichmentAssociationsResponse404: t.Unknown(),
  addEventEnrichmentAssociationsResponse429: t.Unknown(),
  addEventEnrichmentAssociationsResponse500: t.Unknown(),
  deleteEventEnrichmentAssociationsParams: t.Object({ id: t.String() }),
  deleteEventEnrichmentAssociationsHeaders: t.Object({
    accept: t.String({ default: 'application/vnd.pagerduty+json;version=2' }),
    'content-type': t.Literal('application/json', { default: 'application/json' }),
  }),
  deleteEventEnrichmentAssociationsBody: t.Object({
    associations: t.Array(EventEnrichmentAssociationSchema),
  }),
  deleteEventEnrichmentAssociationsResponse200: t.Object({ status: t.Optional(t.Literal('ok')) }),
  deleteEventEnrichmentAssociationsResponse207: t.Object({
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
  }),
  deleteEventEnrichmentAssociationsResponse400: t.Unknown(),
  deleteEventEnrichmentAssociationsResponse401: t.Unknown(),
  deleteEventEnrichmentAssociationsResponse403: t.Unknown(),
  deleteEventEnrichmentAssociationsResponse404: t.Unknown(),
  deleteEventEnrichmentAssociationsResponse429: t.Unknown(),
  deleteEventEnrichmentAssociationsResponse500: t.Unknown(),
  getEventEnrichmentRulesParams: t.Object({ id: t.String() }),
  getEventEnrichmentRulesHeaders: t.Object({
    accept: t.String({ default: 'application/vnd.pagerduty+json;version=2' }),
  }),
  getEventEnrichmentRulesResponse200: t.Object({
    orchestration_path: t.Optional(EventEnrichmentOrchestrationPathSchema),
  }),
  getEventEnrichmentRulesResponse401: t.Unknown(),
  getEventEnrichmentRulesResponse403: t.Unknown(),
  getEventEnrichmentRulesResponse404: t.Unknown(),
  getEventEnrichmentRulesResponse429: t.Unknown(),
  getEventEnrichmentRulesResponse500: t.Unknown(),
  updateEventEnrichmentRulesParams: t.Object({ id: t.String() }),
  updateEventEnrichmentRulesHeaders: t.Object({
    accept: t.String({ default: 'application/vnd.pagerduty+json;version=2' }),
    'content-type': t.Literal('application/json', { default: 'application/json' }),
  }),
  updateEventEnrichmentRulesBody: t.Object({
    orchestration_path: EventEnrichmentOrchestrationPathSchema,
  }),
  updateEventEnrichmentRulesResponse200: t.Object({
    orchestration_path: t.Optional(EventEnrichmentOrchestrationPathSchema),
  }),
  updateEventEnrichmentRulesResponse400: t.Unknown(),
  updateEventEnrichmentRulesResponse401: t.Unknown(),
  updateEventEnrichmentRulesResponse403: t.Unknown(),
  updateEventEnrichmentRulesResponse404: t.Unknown(),
  updateEventEnrichmentRulesResponse429: t.Unknown(),
  updateEventEnrichmentRulesResponse500: t.Unknown(),
} as const

export type EnrichmentModel = {
  [k in keyof typeof EnrichmentModel]: UnwrapSchema<(typeof EnrichmentModel)[k]>
}
