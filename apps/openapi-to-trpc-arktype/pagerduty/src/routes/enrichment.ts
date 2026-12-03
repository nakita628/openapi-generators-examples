import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  EnrichmentRecordSchema,
  EnrichmentSchemaSchema,
  EventEnrichmentAssociationSchema,
  EventEnrichmentDefaultSchema,
  EventEnrichmentOrchestrationPathSchema,
  EventEnrichmentReferenceSchema,
  EventEnrichmentSchema,
  EventEnrichmentsSchema,
  ServiceNowCredentialsInputSchema,
  ServiceNowCredentialsSchema,
  ServiceNowIntegrationSchema,
  ServiceNowTableInputSchema,
  ServiceNowTableSchema,
} from '../components'

const t = initTRPC.create()

export const enrichmentRouter = t.router({
  getEnrichmentIntegrationsServicenow: t.procedure
    .output(
      type({
        'integrations?': type(ServiceNowIntegrationSchema)
          .array()
          .describe('The list of ServiceNow enrichment integrations.'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEnrichmentIntegrationsServicenow: t.procedure
    .input(
      type({
        name: type('string')
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
          .describe('The name of the integration.'),
        'description?': type('string')
          .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))
          .describe('An optional description of the integration.'),
        cmdb_tables: type(type(ServiceNowTableInputSchema).array())
          .and(type('1 <= unknown[] <= 8'))
          .describe(
            'The ServiceNow CMDB table configurations. An integration must have between 1 and 8 tables.',
          ),
      }),
    )
    .output(type({ 'integration?': ServiceNowIntegrationSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEnrichmentIntegrationsServicenowIntegrationId: t.procedure
    .input(type({ integration_id: 'string' }))
    .output(type({ 'integration?': ServiceNowIntegrationSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEnrichmentIntegrationsServicenowIntegrationId: t.procedure
    .input(type({ integration_id: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEnrichmentIntegrationsServicenowIntegrationIdTables: t.procedure
    .input(type({ integration_id: 'string', cmdb_table: ServiceNowTableInputSchema }))
    .output(type({ 'cmdb_table?': ServiceNowTableSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEnrichmentIntegrationsServicenowIntegrationIdTablesTableId: t.procedure
    .input(
      type({
        integration_id: 'string',
        table_id: 'string',
        cmdb_table: ServiceNowTableInputSchema,
      }),
    )
    .output(type({ 'cmdb_table?': ServiceNowTableSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEnrichmentIntegrationsServicenowIntegrationIdTablesTableId: t.procedure
    .input(type({ integration_id: 'string', table_id: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEnrichmentIntegrationsServicenowIntegrationIdTablesTableIdEnable: t.procedure
    .input(type({ integration_id: 'string', table_id: 'string' }))
    .output(
      type({
        'status?': type('string').describe('The outcome of the enable operation.'),
        'message?': type('string').describe('A human-readable message describing the result.'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEnrichmentIntegrationsServicenowIntegrationIdTablesTableIdTest: t.procedure
    .input(type({ integration_id: 'string', table_id: 'string' }))
    .output(
      type({
        'enrichment_data?': type(type({ '[string]': 'string' }))
          .array()
          .describe(
            'Sample records retrieved from ServiceNow, each keyed by ServiceNow field name.',
          ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEnrichmentIntegrationsServicenowCredentials: t.procedure
    .input(type({ credentials: ServiceNowCredentialsInputSchema }))
    .output(type({ 'credentials?': ServiceNowCredentialsSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEnrichmentIntegrationsServicenowCredentialsCredentialsId: t.procedure
    .input(type({ credentials_id: 'string' }))
    .output(type({ 'credentials?': ServiceNowCredentialsSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEnrichmentIntegrationsServicenowCredentialsCredentialsId: t.procedure
    .input(type({ credentials_id: 'string', credentials: ServiceNowCredentialsSchema }))
    .output(type({ 'credentials?': ServiceNowCredentialsSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEnrichmentIntegrationsServicenowCredentialsCredentialsId: t.procedure
    .input(type({ credentials_id: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEnrichmentQuery: t.procedure
    .input(
      type({
        schema_id: type('string.uuid').describe('The ID of the enrichment schema to query.'),
        query: type(
          type(
            type({
              field: type('string').describe('The query field name.'),
              value: type('string').describe('The value to match for this field.'),
            }),
          ).array(),
        )
          .and(type('1 <= unknown[] <= 3'))
          .describe(
            'The query field values to match against. Up to 3 query fields may be supplied; all must match.',
          ),
      }),
    )
    .output(
      type({
        'records?': type(EnrichmentRecordSchema)
          .array()
          .describe('The enrichment records matching the query.'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEnrichmentSchemas: t.procedure
    .output(
      type({
        'schemas?': type(EnrichmentSchemaSchema)
          .array()
          .describe('The list of enrichment schemas.'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEnrichmentSchemas: t.procedure
    .input(
      type({
        'filename?': 'string',
        'integration_type?': type("'CSV'").describe(
          'The schema source. Only `CSV` is supported through the API; the schema is always recorded as `CSV` regardless of the value sent.',
        ),
        name: type('string')
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
          .describe('Display name of the enrichment schema.'),
        'description?': type('string')
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
          .describe('Description of this set of enrichment data.'),
        fields: type(
          type(
            type({
              name: type('string')
                .narrow(
                  (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
                )
                .describe(
                  'The name of the field. Must be unique within the schema (case-insensitive).',
                ),
              type: type("'query' | 'enriched'").describe(
                'How the field is used. `query` fields match incoming events to records (case-insensitive); `enriched` fields carry the data added to a matched event.',
              ),
            }),
          ).array(),
        )
          .and(type('2 <= unknown[] <= 25'))
          .describe(
            'The schema fields. Must include 1-3 query fields and at least one enriched field, up to 25 fields total. Field names must be unique (case-insensitive).',
          ),
      }),
    )
    .output(type({ 'schema?': EnrichmentSchemaSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEnrichmentSchemasSchemaId: t.procedure
    .input(type({ schema_id: 'string.uuid' }))
    .output(type({ 'schema?': EnrichmentSchemaSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEnrichmentSchemasSchemaId: t.procedure
    .input(
      type({
        schema_id: 'string.uuid',
        schema: type({
          'name?': type('string')
            .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
            .describe('Display name of the enrichment schema.'),
          'description?': type('string')
            .narrow(
              (data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'),
            )
            .describe('Description of this set of enrichment data.'),
        }),
      }),
    )
    .output(type({ 'schema?': EnrichmentSchemaSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEnrichmentSchemasSchemaId: t.procedure
    .input(type({ schema_id: 'string.uuid' }))
    .output(type({ 'schema?': EnrichmentSchemaSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEnrichmentSchemasSchemaIdRecords: t.procedure
    .input(
      type({
        schema_id: 'string.uuid',
        'limit?': 'number.integer >= 1 & number.integer <= 100',
        'cursor?': 'string',
      }),
    )
    .output(
      type({
        'schema_id?': type('string.uuid').describe('The schema the records belong to.'),
        'records?': type(EnrichmentRecordSchema)
          .array()
          .describe('The page of enrichment records.'),
        'next_cursor?': type('string | null').describe(
          'Cursor for fetching the next page, or `null` if there are no more pages.',
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEnrichmentSchemasSchemaIdRecords: t.procedure
    .input(type({ schema_id: 'string.uuid', 'filename?': 'string' }))
    .output(
      type({
        'upload_id?': type('string.uuid').describe(
          'Unique identifier for the CSV upload operation.',
        ),
        'schema_id?': type('string.uuid').describe('The schema the CSV data is being uploaded to.'),
        'filename?': type('string | null').describe('Original filename of the uploaded CSV file.'),
        'size_bytes?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('Size of the uploaded file in bytes.'),
        'status?': type('string').describe('Status of the upload operation.'),
        'accepted_at?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('Timestamp when the upload was accepted.'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEnrichmentSchemasSchemaIdRecordsRecordId: t.procedure
    .input(type({ schema_id: 'string.uuid', record_id: 'string' }))
    .output(type({ 'record?': EnrichmentRecordSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEnrichmentEventEnrichments: t.procedure
    .input(
      type({
        'limit?': 'number.integer',
        'offset?': 'number.integer',
        'include[]?': "'privileges'[]",
      }),
    )
    .output(EventEnrichmentsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEnrichmentEventEnrichments: t.procedure
    .input(type({ event_enrichment: EventEnrichmentSchema }))
    .output(type({ 'event_enrichment?': EventEnrichmentSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEnrichmentEventEnrichmentsDefault: t.procedure
    .output(EventEnrichmentDefaultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEnrichmentEventEnrichmentsDefault: t.procedure
    .input(type({ 'default?': type(EventEnrichmentReferenceSchema).or('null') }))
    .output(EventEnrichmentDefaultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEnrichmentEventEnrichmentsId: t.procedure
    .input(type({ id: 'string', 'include[]?': "'privileges'[]" }))
    .output(type({ 'event_enrichment?': EventEnrichmentSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEnrichmentEventEnrichmentsId: t.procedure
    .input(type({ id: 'string', event_enrichment: EventEnrichmentSchema }))
    .output(type({ 'event_enrichment?': EventEnrichmentSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEnrichmentEventEnrichmentsId: t.procedure.input(type({ id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getEnrichmentEventEnrichmentsIdAssociations: t.procedure
    .input(
      type({
        id: 'string',
        'association_type?': "'service' | 'event_orchestration'",
        'limit?': 'number.integer',
        'offset?': 'number.integer',
      }),
    )
    .output(
      type({
        'associations?': type(EventEnrichmentAssociationSchema).array(),
        'limit?': 'number.integer',
        'offset?': 'number.integer',
        'more?': 'boolean',
        'total?': 'number.integer | null',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEnrichmentEventEnrichmentsIdAssociations: t.procedure
    .input(type({ id: 'string', associations: type(EventEnrichmentAssociationSchema).array() }))
    .output(type({ 'status?': "'created'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEnrichmentEventEnrichmentsIdAssociations: t.procedure
    .input(type({ id: 'string', associations: type(EventEnrichmentAssociationSchema).array() }))
    .output(type({ 'status?': "'ok'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEnrichmentEventEnrichmentsIdRules: t.procedure
    .input(type({ id: 'string' }))
    .output(type({ 'orchestration_path?': EventEnrichmentOrchestrationPathSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEnrichmentEventEnrichmentsIdRules: t.procedure
    .input(type({ id: 'string', orchestration_path: EventEnrichmentOrchestrationPathSchema }))
    .output(type({ 'orchestration_path?': EventEnrichmentOrchestrationPathSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
