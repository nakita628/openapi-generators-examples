import { Elysia, t } from 'elysia'
import {
  EnrichmentFieldSchema,
  EnrichmentRecordSchema,
  EnrichmentSchemaSchema,
  EventEnrichmentSchema,
  EventEnrichmentAssociationSchema,
  EventEnrichmentDefaultSchema,
  EventEnrichmentOrchestrationPathSchema,
  EventEnrichmentReferenceSchema,
  EventEnrichmentRuleSchema,
  EventEnrichmentsSchema,
  ServiceNowCredentialsSchema,
  ServiceNowCredentialsInputSchema,
  ServiceNowFieldMappingSchema,
  ServiceNowFieldMappingInputSchema,
  ServiceNowIntegrationSchema,
  ServiceNowTableSchema,
  ServiceNowTableInputSchema,
} from '../../components/schemas'
import { EnrichmentModel } from './model'

export const enrichment = new Elysia()
  .model({
    EnrichmentField: EnrichmentFieldSchema,
    EnrichmentRecord: EnrichmentRecordSchema,
    EnrichmentSchema: EnrichmentSchemaSchema,
    EventEnrichment: EventEnrichmentSchema,
    EventEnrichmentAssociation: EventEnrichmentAssociationSchema,
    EventEnrichmentDefault: EventEnrichmentDefaultSchema,
    EventEnrichmentOrchestrationPath: EventEnrichmentOrchestrationPathSchema,
    EventEnrichmentReference: EventEnrichmentReferenceSchema,
    EventEnrichmentRule: EventEnrichmentRuleSchema,
    EventEnrichments: EventEnrichmentsSchema,
    ServiceNowCredentials: ServiceNowCredentialsSchema,
    ServiceNowCredentialsInput: ServiceNowCredentialsInputSchema,
    ServiceNowFieldMapping: ServiceNowFieldMappingSchema,
    ServiceNowFieldMappingInput: ServiceNowFieldMappingInputSchema,
    ServiceNowIntegration: ServiceNowIntegrationSchema,
    ServiceNowTable: ServiceNowTableSchema,
    ServiceNowTableInput: ServiceNowTableInputSchema,
  })
  .get('/enrichment/integrations/servicenow', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: EnrichmentModel.listServiceNowIntegrationsHeaders,
    response: {
      200: EnrichmentModel.listServiceNowIntegrationsResponse200,
      401: EnrichmentModel.listServiceNowIntegrationsResponse401,
      403: EnrichmentModel.listServiceNowIntegrationsResponse403,
      429: EnrichmentModel.listServiceNowIntegrationsResponse429,
      500: EnrichmentModel.listServiceNowIntegrationsResponse500,
    },
    detail: {
      tags: ['Enrichment Integrations'],
      summary: 'List ServiceNow integrations',
      description:
        'Lists the ServiceNow enrichment integrations for the account, including their CMDB tables, field mappings, and credentials. Because only one integration is allowed per account, this returns at most one integration.\n\n<!-- theme: warning -->\n\n> ### Early Access\n> This API is in Early Access and may change at any time. Contact your PagerDuty account team to request access.\n\nScoped OAuth requires: `contextual_data.read`\n',
      operationId: 'listServiceNowIntegrations',
    },
  })
  .post('/enrichment/integrations/servicenow', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: EnrichmentModel.createServiceNowIntegrationHeaders,
    body: EnrichmentModel.createServiceNowIntegrationBody,
    response: {
      201: EnrichmentModel.createServiceNowIntegrationResponse201,
      400: EnrichmentModel.createServiceNowIntegrationResponse400,
      401: EnrichmentModel.createServiceNowIntegrationResponse401,
      403: EnrichmentModel.createServiceNowIntegrationResponse403,
      429: EnrichmentModel.createServiceNowIntegrationResponse429,
      500: EnrichmentModel.createServiceNowIntegrationResponse500,
    },
    detail: {
      tags: ['Enrichment Integrations'],
      summary: 'Create a ServiceNow integration',
      description:
        'Creates a ServiceNow enrichment integration with one or more CMDB table configurations. Only one integration is allowed per account. Each CMDB table must define between 2 and 20 field mappings, and an integration may contain at most 8 tables. Credentials are managed separately through the credentials endpoints.\n\n<!-- theme: warning -->\n\n> ### Early Access\n> This API is in Early Access and may change at any time. Contact your PagerDuty account team to request access.\n\nScoped OAuth requires: `contextual_data.write`\n',
      operationId: 'createServiceNowIntegration',
    },
  })
  .get('/enrichment/integrations/servicenow/:integration_id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: EnrichmentModel.getServiceNowIntegrationParams,
    headers: EnrichmentModel.getServiceNowIntegrationHeaders,
    response: {
      200: EnrichmentModel.getServiceNowIntegrationResponse200,
      401: EnrichmentModel.getServiceNowIntegrationResponse401,
      403: EnrichmentModel.getServiceNowIntegrationResponse403,
      404: EnrichmentModel.getServiceNowIntegrationResponse404,
      429: EnrichmentModel.getServiceNowIntegrationResponse429,
      500: EnrichmentModel.getServiceNowIntegrationResponse500,
    },
    detail: {
      tags: ['Enrichment Integrations'],
      summary: 'Get a ServiceNow integration',
      description:
        'Retrieves a single ServiceNow enrichment integration by ID, including its CMDB tables, field mappings, the current sync status of each table, and credentials.\n\n<!-- theme: warning -->\n\n> ### Early Access\n> This API is in Early Access and may change at any time. Contact your PagerDuty account team to request access.\n\nScoped OAuth requires: `contextual_data.read`\n',
      operationId: 'getServiceNowIntegration',
    },
  })
  .delete('/enrichment/integrations/servicenow/:integration_id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: EnrichmentModel.deleteServiceNowIntegrationParams,
    headers: EnrichmentModel.deleteServiceNowIntegrationHeaders,
    response: {
      204: t.Void(),
      401: EnrichmentModel.deleteServiceNowIntegrationResponse401,
      403: EnrichmentModel.deleteServiceNowIntegrationResponse403,
      404: EnrichmentModel.deleteServiceNowIntegrationResponse404,
      429: EnrichmentModel.deleteServiceNowIntegrationResponse429,
      500: EnrichmentModel.deleteServiceNowIntegrationResponse500,
    },
    detail: {
      tags: ['Enrichment Integrations'],
      summary: 'Delete a ServiceNow integration',
      description:
        'Deletes a ServiceNow enrichment integration, including all of its CMDB table configurations and their generated enrichment schemas, and disables any associated data synchronization.\n\n<!-- theme: warning -->\n\n> ### Early Access\n> This API is in Early Access and may change at any time. Contact your PagerDuty account team to request access.\n\nScoped OAuth requires: `contextual_data.write`\n',
      operationId: 'deleteServiceNowIntegration',
    },
  })
  .post(
    '/enrichment/integrations/servicenow/:integration_id/tables',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: EnrichmentModel.addServiceNowTableParams,
      headers: EnrichmentModel.addServiceNowTableHeaders,
      body: EnrichmentModel.addServiceNowTableBody,
      response: {
        201: EnrichmentModel.addServiceNowTableResponse201,
        400: EnrichmentModel.addServiceNowTableResponse400,
        401: EnrichmentModel.addServiceNowTableResponse401,
        403: EnrichmentModel.addServiceNowTableResponse403,
        404: EnrichmentModel.addServiceNowTableResponse404,
        429: EnrichmentModel.addServiceNowTableResponse429,
        500: EnrichmentModel.addServiceNowTableResponse500,
      },
      detail: {
        tags: ['Enrichment Integrations'],
        summary: 'Add a CMDB table',
        description:
          'Adds a new ServiceNow CMDB table configuration to an existing integration. An integration may contain at most 8 tables. New tables are created with `status: disabled`; enable synchronization separately once the configuration has been validated.\n\n<!-- theme: warning -->\n\n> ### Early Access\n> This API is in Early Access and may change at any time. Contact your PagerDuty account team to request access.\n\nScoped OAuth requires: `contextual_data.write`\n',
        operationId: 'addServiceNowTable',
      },
    },
  )
  .put(
    '/enrichment/integrations/servicenow/:integration_id/tables/:table_id',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: EnrichmentModel.updateServiceNowTableParams,
      headers: EnrichmentModel.updateServiceNowTableHeaders,
      body: EnrichmentModel.updateServiceNowTableBody,
      response: {
        200: EnrichmentModel.updateServiceNowTableResponse200,
        400: EnrichmentModel.updateServiceNowTableResponse400,
        401: EnrichmentModel.updateServiceNowTableResponse401,
        403: EnrichmentModel.updateServiceNowTableResponse403,
        404: EnrichmentModel.updateServiceNowTableResponse404,
        429: EnrichmentModel.updateServiceNowTableResponse429,
        500: EnrichmentModel.updateServiceNowTableResponse500,
      },
      detail: {
        tags: ['Enrichment Integrations'],
        summary: 'Update a CMDB table',
        description:
          'Replaces a ServiceNow CMDB table configuration. This is a full replacement — all fields, including `ci_table_name` and the complete `field_mappings` list, must be provided. A table can only be updated while its synchronization is disabled and before its initial backfill has started.\n\n<!-- theme: warning -->\n\n> ### Early Access\n> This API is in Early Access and may change at any time. Contact your PagerDuty account team to request access.\n\nScoped OAuth requires: `contextual_data.write`\n',
        operationId: 'updateServiceNowTable',
      },
    },
  )
  .delete(
    '/enrichment/integrations/servicenow/:integration_id/tables/:table_id',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: EnrichmentModel.deleteServiceNowTableParams,
      headers: EnrichmentModel.deleteServiceNowTableHeaders,
      response: {
        204: t.Void(),
        401: EnrichmentModel.deleteServiceNowTableResponse401,
        403: EnrichmentModel.deleteServiceNowTableResponse403,
        404: EnrichmentModel.deleteServiceNowTableResponse404,
        429: EnrichmentModel.deleteServiceNowTableResponse429,
        500: EnrichmentModel.deleteServiceNowTableResponse500,
      },
      detail: {
        tags: ['Enrichment Integrations'],
        summary: 'Remove a CMDB table',
        description:
          "Removes a ServiceNow CMDB table configuration from an integration. The table's generated enrichment schema is removed and its data synchronization is disabled.\n\n<!-- theme: warning -->\n\n> ### Early Access\n> This API is in Early Access and may change at any time. Contact your PagerDuty account team to request access.\n\nScoped OAuth requires: `contextual_data.write`\n",
        operationId: 'deleteServiceNowTable',
      },
    },
  )
  .post(
    '/enrichment/integrations/servicenow/:integration_id/tables/:table_id/enable',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: EnrichmentModel.enableServiceNowTableSyncParams,
      headers: EnrichmentModel.enableServiceNowTableSyncHeaders,
      response: {
        200: EnrichmentModel.enableServiceNowTableSyncResponse200,
        401: EnrichmentModel.enableServiceNowTableSyncResponse401,
        403: EnrichmentModel.enableServiceNowTableSyncResponse403,
        404: EnrichmentModel.enableServiceNowTableSyncResponse404,
        429: EnrichmentModel.enableServiceNowTableSyncResponse429,
        500: EnrichmentModel.enableServiceNowTableSyncResponse500,
      },
      detail: {
        tags: ['Enrichment Integrations'],
        summary: 'Enable CMDB table sync',
        description:
          "Enables data synchronization for a ServiceNow CMDB table configuration. Once enabled, the table's enrichment schema is populated with CI data from ServiceNow and kept up to date with periodic syncs. This operation is idempotent — enabling an already-enabled table succeeds.\n\n<!-- theme: warning -->\n\n> ### Early Access\n> This API is in Early Access and may change at any time. Contact your PagerDuty account team to request access.\n\nScoped OAuth requires: `contextual_data.write`\n",
        operationId: 'enableServiceNowTableSync',
      },
    },
  )
  .get(
    '/enrichment/integrations/servicenow/:integration_id/tables/:table_id/test',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: EnrichmentModel.testServiceNowTableParams,
      headers: EnrichmentModel.testServiceNowTableHeaders,
      response: {
        200: EnrichmentModel.testServiceNowTableResponse200,
        400: EnrichmentModel.testServiceNowTableResponse400,
        401: EnrichmentModel.testServiceNowTableResponse401,
        403: EnrichmentModel.testServiceNowTableResponse403,
        404: EnrichmentModel.testServiceNowTableResponse404,
        429: EnrichmentModel.testServiceNowTableResponse429,
        500: EnrichmentModel.testServiceNowTableResponse500,
      },
      detail: {
        tags: ['Enrichment Integrations'],
        summary: 'Test a CMDB table',
        description:
          'Validates a ServiceNow CMDB table configuration by running a live query against ServiceNow and returning up to 10 sample records. Use this before enabling synchronization to confirm that the credentials, table name, query filter, and mapped fields are correct. Records are returned keyed by ServiceNow field name.\n\n<!-- theme: warning -->\n\n> ### Early Access\n> This API is in Early Access and may change at any time. Contact your PagerDuty account team to request access.\n\nScoped OAuth requires: `contextual_data.read`\n',
        operationId: 'testServiceNowTable',
      },
    },
  )
  .post('/enrichment/integrations/servicenow/credentials', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: EnrichmentModel.createServiceNowCredentialsHeaders,
    body: EnrichmentModel.createServiceNowCredentialsBody,
    response: {
      201: EnrichmentModel.createServiceNowCredentialsResponse201,
      400: EnrichmentModel.createServiceNowCredentialsResponse400,
      401: EnrichmentModel.createServiceNowCredentialsResponse401,
      403: EnrichmentModel.createServiceNowCredentialsResponse403,
      429: EnrichmentModel.createServiceNowCredentialsResponse429,
      500: EnrichmentModel.createServiceNowCredentialsResponse500,
    },
    detail: {
      tags: ['Enrichment Integrations'],
      summary: 'Create ServiceNow credentials',
      description:
        "Creates the ServiceNow API credentials used to authenticate synchronization and test requests. Only one credential set is allowed per account, and it is shared across the account's ServiceNow integration. The password is never returned in responses.\n\n<!-- theme: warning -->\n\n> ### Early Access\n> This API is in Early Access and may change at any time. Contact your PagerDuty account team to request access.\n\nScoped OAuth requires: `contextual_data.write`\n",
      operationId: 'createServiceNowCredentials',
    },
  })
  .get(
    '/enrichment/integrations/servicenow/credentials/:credentials_id',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: EnrichmentModel.getServiceNowCredentialsParams,
      headers: EnrichmentModel.getServiceNowCredentialsHeaders,
      response: {
        200: EnrichmentModel.getServiceNowCredentialsResponse200,
        401: EnrichmentModel.getServiceNowCredentialsResponse401,
        403: EnrichmentModel.getServiceNowCredentialsResponse403,
        404: EnrichmentModel.getServiceNowCredentialsResponse404,
        429: EnrichmentModel.getServiceNowCredentialsResponse429,
        500: EnrichmentModel.getServiceNowCredentialsResponse500,
      },
      detail: {
        tags: ['Enrichment Integrations'],
        summary: 'Get ServiceNow credentials',
        description:
          'Retrieves the ServiceNow credentials by ID. The password is never returned.\n\n<!-- theme: warning -->\n\n> ### Early Access\n> This API is in Early Access and may change at any time. Contact your PagerDuty account team to request access.\n\nScoped OAuth requires: `contextual_data.read`\n',
        operationId: 'getServiceNowCredentials',
      },
    },
  )
  .put(
    '/enrichment/integrations/servicenow/credentials/:credentials_id',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: EnrichmentModel.updateServiceNowCredentialsParams,
      headers: EnrichmentModel.updateServiceNowCredentialsHeaders,
      body: EnrichmentModel.updateServiceNowCredentialsBody,
      response: {
        200: EnrichmentModel.updateServiceNowCredentialsResponse200,
        400: EnrichmentModel.updateServiceNowCredentialsResponse400,
        401: EnrichmentModel.updateServiceNowCredentialsResponse401,
        403: EnrichmentModel.updateServiceNowCredentialsResponse403,
        404: EnrichmentModel.updateServiceNowCredentialsResponse404,
        429: EnrichmentModel.updateServiceNowCredentialsResponse429,
        500: EnrichmentModel.updateServiceNowCredentialsResponse500,
      },
      detail: {
        tags: ['Enrichment Integrations'],
        summary: 'Update ServiceNow credentials',
        description:
          'Updates the ServiceNow credentials. Supports partial updates — only the fields provided in the request are changed. If a password is provided, it replaces the stored password. The password is never returned.\n\n<!-- theme: warning -->\n\n> ### Early Access\n> This API is in Early Access and may change at any time. Contact your PagerDuty account team to request access.\n\nScoped OAuth requires: `contextual_data.write`\n',
        operationId: 'updateServiceNowCredentials',
      },
    },
  )
  .delete(
    '/enrichment/integrations/servicenow/credentials/:credentials_id',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: EnrichmentModel.deleteServiceNowCredentialsParams,
      headers: EnrichmentModel.deleteServiceNowCredentialsHeaders,
      response: {
        204: t.Void(),
        400: EnrichmentModel.deleteServiceNowCredentialsResponse400,
        401: EnrichmentModel.deleteServiceNowCredentialsResponse401,
        403: EnrichmentModel.deleteServiceNowCredentialsResponse403,
        404: EnrichmentModel.deleteServiceNowCredentialsResponse404,
        429: EnrichmentModel.deleteServiceNowCredentialsResponse429,
        500: EnrichmentModel.deleteServiceNowCredentialsResponse500,
      },
      detail: {
        tags: ['Enrichment Integrations'],
        summary: 'Delete ServiceNow credentials',
        description:
          'Deletes the ServiceNow credentials. Credentials cannot be deleted while they are associated with an existing ServiceNow integration; delete the integration first.\n\n<!-- theme: warning -->\n\n> ### Early Access\n> This API is in Early Access and may change at any time. Contact your PagerDuty account team to request access.\n\nScoped OAuth requires: `contextual_data.write`\n',
        operationId: 'deleteServiceNowCredentials',
      },
    },
  )
  .post('/enrichment/query', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: EnrichmentModel.queryEnrichmentDataHeaders,
    body: EnrichmentModel.queryEnrichmentDataBody,
    response: {
      200: EnrichmentModel.queryEnrichmentDataResponse200,
      400: EnrichmentModel.queryEnrichmentDataResponse400,
      401: EnrichmentModel.queryEnrichmentDataResponse401,
      403: EnrichmentModel.queryEnrichmentDataResponse403,
      404: EnrichmentModel.queryEnrichmentDataResponse404,
      429: EnrichmentModel.queryEnrichmentDataResponse429,
      500: EnrichmentModel.queryEnrichmentDataResponse500,
    },
    detail: {
      tags: ['Enrichment Schemas'],
      summary: 'Query enrichment data',
      description:
        'Query an enrichment schema for records matching a set of field values. Supply up to 3 query fields; all must match. Returns at most one record for standard schemas, or multiple records for schemas that use a discriminator field.\n\n<!-- theme: warning -->\n\n> ### Early Access\n> This API is in Early Access and may change at any time. Contact your PagerDuty account team to request access.\n\nScoped OAuth requires: `contextual_data.read`\n',
      operationId: 'queryEnrichmentData',
    },
  })
  .get('/enrichment/schemas', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: EnrichmentModel.listEnrichmentSchemasHeaders,
    response: {
      200: EnrichmentModel.listEnrichmentSchemasResponse200,
      401: EnrichmentModel.listEnrichmentSchemasResponse401,
      403: EnrichmentModel.listEnrichmentSchemasResponse403,
      429: EnrichmentModel.listEnrichmentSchemasResponse429,
      500: EnrichmentModel.listEnrichmentSchemasResponse500,
    },
    detail: {
      tags: ['Enrichment Schemas'],
      summary: 'List enrichment schemas',
      description:
        'Lists all enrichment schemas for the account.\n\n<!-- theme: warning -->\n\n> ### Early Access\n> This API is in Early Access and may change at any time. Contact your PagerDuty account team to request access.\n\nScoped OAuth requires: `contextual_data.read`\n',
      operationId: 'listEnrichmentSchemas',
    },
  })
  .post('/enrichment/schemas', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: EnrichmentModel.createEnrichmentSchemaQuery,
    headers: EnrichmentModel.createEnrichmentSchemaHeaders,
    body: EnrichmentModel.createEnrichmentSchemaBody,
    response: {
      201: EnrichmentModel.createEnrichmentSchemaResponse201,
      202: EnrichmentModel.createEnrichmentSchemaResponse202,
      400: EnrichmentModel.createEnrichmentSchemaResponse400,
      401: EnrichmentModel.createEnrichmentSchemaResponse401,
      403: EnrichmentModel.createEnrichmentSchemaResponse403,
      429: EnrichmentModel.createEnrichmentSchemaResponse429,
      500: EnrichmentModel.createEnrichmentSchemaResponse500,
    },
    detail: {
      tags: ['Enrichment Schemas'],
      summary: 'Create an enrichment schema',
      description:
        "Creates an enrichment schema. Provide a JSON body to define the schema explicitly (returns `201`), or upload a CSV file as `multipart/form-data` or `text/csv` to auto-generate a schema from the file's columns — the first column becomes a query field and the rest become enriched fields (returns `202` once the file is accepted for processing). A schema must include 1-3 query fields and at least one enriched field, up to 25 fields total, with unique (case-insensitive) field names. Schemas created through the API are always `CSV`, and an account may have at most 25 CSV schemas. CSV uploads are limited to 10 MB.\n\n<!-- theme: warning -->\n\n> ### Early Access\n> This API is in Early Access and may change at any time. Contact your PagerDuty account team to request access.\n\nScoped OAuth requires: `contextual_data.write`\n",
      operationId: 'createEnrichmentSchema',
    },
  })
  .get('/enrichment/schemas/:schema_id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: EnrichmentModel.getEnrichmentSchemaParams,
    headers: EnrichmentModel.getEnrichmentSchemaHeaders,
    response: {
      200: EnrichmentModel.getEnrichmentSchemaResponse200,
      401: EnrichmentModel.getEnrichmentSchemaResponse401,
      403: EnrichmentModel.getEnrichmentSchemaResponse403,
      404: EnrichmentModel.getEnrichmentSchemaResponse404,
      429: EnrichmentModel.getEnrichmentSchemaResponse429,
      500: EnrichmentModel.getEnrichmentSchemaResponse500,
    },
    detail: {
      tags: ['Enrichment Schemas'],
      summary: 'Get an enrichment schema',
      description:
        'Retrieves a specific enrichment schema by ID.\n\n<!-- theme: warning -->\n\n> ### Early Access\n> This API is in Early Access and may change at any time. Contact your PagerDuty account team to request access.\n\nScoped OAuth requires: `contextual_data.read`\n',
      operationId: 'getEnrichmentSchema',
    },
  })
  .put('/enrichment/schemas/:schema_id', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: EnrichmentModel.updateEnrichmentSchemaParams,
    headers: EnrichmentModel.updateEnrichmentSchemaHeaders,
    body: EnrichmentModel.updateEnrichmentSchemaBody,
    response: {
      200: EnrichmentModel.updateEnrichmentSchemaResponse200,
      400: EnrichmentModel.updateEnrichmentSchemaResponse400,
      401: EnrichmentModel.updateEnrichmentSchemaResponse401,
      403: EnrichmentModel.updateEnrichmentSchemaResponse403,
      404: EnrichmentModel.updateEnrichmentSchemaResponse404,
      429: EnrichmentModel.updateEnrichmentSchemaResponse429,
      500: EnrichmentModel.updateEnrichmentSchemaResponse500,
    },
    detail: {
      tags: ['Enrichment Schemas'],
      summary: 'Update an enrichment schema',
      description:
        'Updates the name and/or description of an enrichment schema. At least one of `name` or `description` must be provided. Schema fields cannot be changed after creation.\n\n<!-- theme: warning -->\n\n> ### Early Access\n> This API is in Early Access and may change at any time. Contact your PagerDuty account team to request access.\n\nScoped OAuth requires: `contextual_data.write`\n',
      operationId: 'updateEnrichmentSchema',
    },
  })
  .delete('/enrichment/schemas/:schema_id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: EnrichmentModel.deleteEnrichmentSchemaParams,
    headers: EnrichmentModel.deleteEnrichmentSchemaHeaders,
    response: {
      200: EnrichmentModel.deleteEnrichmentSchemaResponse200,
      400: EnrichmentModel.deleteEnrichmentSchemaResponse400,
      401: EnrichmentModel.deleteEnrichmentSchemaResponse401,
      403: EnrichmentModel.deleteEnrichmentSchemaResponse403,
      404: EnrichmentModel.deleteEnrichmentSchemaResponse404,
      429: EnrichmentModel.deleteEnrichmentSchemaResponse429,
      500: EnrichmentModel.deleteEnrichmentSchemaResponse500,
    },
    detail: {
      tags: ['Enrichment Schemas'],
      summary: 'Delete an enrichment schema',
      description:
        'Soft-deletes an enrichment schema and returns the deleted schema. Only `CSV` schemas can be deleted; `SERVICENOW` schemas are managed by the ServiceNow CMDB integration.\n\n<!-- theme: warning -->\n\n> ### Early Access\n> This API is in Early Access and may change at any time. Contact your PagerDuty account team to request access.\n\nScoped OAuth requires: `contextual_data.write`\n',
      operationId: 'deleteEnrichmentSchema',
    },
  })
  .get('/enrichment/schemas/:schema_id/records', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: EnrichmentModel.listEnrichmentRecordsParams,
    query: EnrichmentModel.listEnrichmentRecordsQuery,
    headers: EnrichmentModel.listEnrichmentRecordsHeaders,
    response: {
      200: EnrichmentModel.listEnrichmentRecordsResponse200,
      400: EnrichmentModel.listEnrichmentRecordsResponse400,
      401: EnrichmentModel.listEnrichmentRecordsResponse401,
      403: EnrichmentModel.listEnrichmentRecordsResponse403,
      404: EnrichmentModel.listEnrichmentRecordsResponse404,
      429: EnrichmentModel.listEnrichmentRecordsResponse429,
      500: EnrichmentModel.listEnrichmentRecordsResponse500,
    },
    detail: {
      tags: ['Enrichment Schemas'],
      summary: 'List enrichment records',
      description:
        'Retrieves a page of enrichment records for a schema. Results are cursor-paginated.\n\n<!-- theme: warning -->\n\n> ### Early Access\n> This API is in Early Access and may change at any time. Contact your PagerDuty account team to request access.\n\nScoped OAuth requires: `contextual_data.read`\n',
      operationId: 'listEnrichmentRecords',
    },
  })
  .post('/enrichment/schemas/:schema_id/records', ({ params, query, headers, body }) => { throw new Error('Not implemented') }, {
    params: EnrichmentModel.uploadEnrichmentCsvParams,
    query: EnrichmentModel.uploadEnrichmentCsvQuery,
    headers: EnrichmentModel.uploadEnrichmentCsvHeaders,
    body: EnrichmentModel.uploadEnrichmentCsvBody,
    response: {
      202: EnrichmentModel.uploadEnrichmentCsvResponse202,
      400: EnrichmentModel.uploadEnrichmentCsvResponse400,
      401: EnrichmentModel.uploadEnrichmentCsvResponse401,
      403: EnrichmentModel.uploadEnrichmentCsvResponse403,
      404: EnrichmentModel.uploadEnrichmentCsvResponse404,
      429: EnrichmentModel.uploadEnrichmentCsvResponse429,
      500: EnrichmentModel.uploadEnrichmentCsvResponse500,
    },
    detail: {
      tags: ['Enrichment Schemas'],
      summary: 'Upload CSV records',
      description:
        "Uploads a CSV file of enrichment records into an existing schema, as `multipart/form-data` or `text/csv`. The file is accepted for asynchronous processing (returns `202`) and is limited to 10 MB. The CSV columns must align with the schema's fields: missing columns result in empty values and extra columns are ignored. Records are keyed by their query-field values, so uploading a row whose query values match an existing record updates that record.\n\n<!-- theme: warning -->\n\n> ### Early Access\n> This API is in Early Access and may change at any time. Contact your PagerDuty account team to request access.\n\nScoped OAuth requires: `contextual_data.write`\n",
      operationId: 'uploadEnrichmentCsv',
    },
  })
  .delete('/enrichment/schemas/:schema_id/records/:record_id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: EnrichmentModel.deleteEnrichmentRecordParams,
    headers: EnrichmentModel.deleteEnrichmentRecordHeaders,
    response: {
      200: EnrichmentModel.deleteEnrichmentRecordResponse200,
      401: EnrichmentModel.deleteEnrichmentRecordResponse401,
      403: EnrichmentModel.deleteEnrichmentRecordResponse403,
      404: EnrichmentModel.deleteEnrichmentRecordResponse404,
      429: EnrichmentModel.deleteEnrichmentRecordResponse429,
      500: EnrichmentModel.deleteEnrichmentRecordResponse500,
    },
    detail: {
      tags: ['Enrichment Schemas'],
      summary: 'Delete an enrichment record',
      description:
        'Deletes a single enrichment record by ID and returns the deleted record.\n\n<!-- theme: warning -->\n\n> ### Early Access\n> This API is in Early Access and may change at any time. Contact your PagerDuty account team to request access.\n\nScoped OAuth requires: `contextual_data.write`\n',
      operationId: 'deleteEnrichmentRecord',
    },
  })
  .get('/enrichment/event_enrichments', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: EnrichmentModel.listEventEnrichmentsQuery,
    headers: EnrichmentModel.listEventEnrichmentsHeaders,
    response: {
      200: 'EventEnrichments',
      401: EnrichmentModel.listEventEnrichmentsResponse401,
      403: EnrichmentModel.listEventEnrichmentsResponse403,
      429: EnrichmentModel.listEventEnrichmentsResponse429,
      500: EnrichmentModel.listEventEnrichmentsResponse500,
    },
    detail: {
      tags: ['Event Enrichments'],
      summary: 'List Event Enrichments',
      description:
        "Event Enrichments allow you to automatically add contextual data to events as they're ingested, so that relevant information is available throughout the event, alert, and incident lifecycle. By leveraging the Contextual Data Platform (CDP), you can define rules that extract values from events or query enrichment schemas to populate event fields.\n\n<!-- theme: warning -->\n\n> ### Early Access\n> This API is in Early Access and may change at any time. Contact your PagerDuty account team to request access.\n\nRetrieve a list of all Event Enrichments in the account.\n",
      operationId: 'listEventEnrichments',
    },
  })
  .post('/enrichment/event_enrichments', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: EnrichmentModel.createEventEnrichmentHeaders,
    body: EnrichmentModel.createEventEnrichmentBody,
    response: {
      200: EnrichmentModel.createEventEnrichmentResponse200,
      400: EnrichmentModel.createEventEnrichmentResponse400,
      401: EnrichmentModel.createEventEnrichmentResponse401,
      403: EnrichmentModel.createEventEnrichmentResponse403,
      429: EnrichmentModel.createEventEnrichmentResponse429,
      500: EnrichmentModel.createEventEnrichmentResponse500,
    },
    detail: {
      tags: ['Event Enrichments'],
      summary: 'Create an Event Enrichment',
      description:
        "Event Enrichments allow you to automatically add contextual data to events as they're ingested, so that relevant information is available throughout the event, alert, and incident lifecycle. By leveraging the Contextual Data Platform (CDP), you can define rules that extract values from events or query enrichment schemas to populate event fields.\n\n<!-- theme: warning -->\n\n> ### Early Access\n> This API is in Early Access and may change at any time. Contact your PagerDuty account team to request access.\n\nCreate a new Event Enrichment.\n",
      operationId: 'createEventEnrichment',
    },
  })
  .get('/enrichment/event_enrichments/default', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: EnrichmentModel.getAccountDefaultEventEnrichmentHeaders,
    response: {
      200: 'EventEnrichmentDefault',
      401: EnrichmentModel.getAccountDefaultEventEnrichmentResponse401,
      403: EnrichmentModel.getAccountDefaultEventEnrichmentResponse403,
      429: EnrichmentModel.getAccountDefaultEventEnrichmentResponse429,
      500: EnrichmentModel.getAccountDefaultEventEnrichmentResponse500,
    },
    detail: {
      tags: ['Event Enrichments'],
      summary: 'Get the account default Event Enrichment',
      description:
        "Event Enrichments allow you to automatically add contextual data to events as they're ingested, so that relevant information is available throughout the event, alert, and incident lifecycle. By leveraging the Contextual Data Platform (CDP), you can define rules that extract values from events or query enrichment schemas to populate event fields.\n\nThe default Event Enrichment gets applied to every Event Orchestration or Service that is not already associated to any other Event Enrichment\n\n<!-- theme: warning -->\n\n> ### Early Access\n> This API is in Early Access and may change at any time. Contact your PagerDuty account team to request access.\n\nRetrieve the account default Event Enrichment.\n",
      operationId: 'getAccountDefaultEventEnrichment',
    },
  })
  .put('/enrichment/event_enrichments/default', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: EnrichmentModel.markEventEnrichmentAsDefaultHeaders,
    body: EnrichmentModel.markEventEnrichmentAsDefaultBody,
    response: {
      200: 'EventEnrichmentDefault',
      400: EnrichmentModel.markEventEnrichmentAsDefaultResponse400,
      401: EnrichmentModel.markEventEnrichmentAsDefaultResponse401,
      403: EnrichmentModel.markEventEnrichmentAsDefaultResponse403,
      404: EnrichmentModel.markEventEnrichmentAsDefaultResponse404,
      429: EnrichmentModel.markEventEnrichmentAsDefaultResponse429,
      500: EnrichmentModel.markEventEnrichmentAsDefaultResponse500,
    },
    detail: {
      tags: ['Event Enrichments'],
      summary: 'Mark an Event Enrichment as the account default',
      description:
        "Event Enrichments allow you to automatically add contextual data to events as they're ingested, so that relevant information is available throughout the event, alert, and incident lifecycle. By leveraging the Contextual Data Platform (CDP), you can define rules that extract values from events or query enrichment schemas to populate event fields.\n\nThe default Event Enrichment gets applied to every Event Orchestration or Service that is not already associated to any other Event Enrichment\n\n<!-- theme: warning -->\n\n> ### Early Access\n> This API is in Early Access and may change at any time. Contact your PagerDuty account team to request access.\n\nMark a specific Event Enrichment as the account default. Set the request body to `default: null` to clear the current default.\n",
      operationId: 'markEventEnrichmentAsDefault',
    },
  })
  .get('/enrichment/event_enrichments/:id', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: EnrichmentModel.getEventEnrichmentParams,
    query: EnrichmentModel.getEventEnrichmentQuery,
    headers: EnrichmentModel.getEventEnrichmentHeaders,
    response: {
      200: EnrichmentModel.getEventEnrichmentResponse200,
      401: EnrichmentModel.getEventEnrichmentResponse401,
      403: EnrichmentModel.getEventEnrichmentResponse403,
      404: EnrichmentModel.getEventEnrichmentResponse404,
      429: EnrichmentModel.getEventEnrichmentResponse429,
      500: EnrichmentModel.getEventEnrichmentResponse500,
    },
    detail: {
      tags: ['Event Enrichments'],
      summary: 'Get an Event Enrichment',
      description:
        "Event Enrichments allow you to automatically add contextual data to events as they're ingested, so that relevant information is available throughout the event, alert, and incident lifecycle. By leveraging the Contextual Data Platform (CDP), you can define rules that extract values from events or query enrichment schemas to populate event fields.\n\n<!-- theme: warning -->\n\n> ### Early Access\n> This API is in Early Access and may change at any time. Contact your PagerDuty account team to request access.\n\nRetrieve details of a specific Event Enrichment.\n",
      operationId: 'getEventEnrichment',
    },
  })
  .put('/enrichment/event_enrichments/:id', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: EnrichmentModel.updateEventEnrichmentParams,
    headers: EnrichmentModel.updateEventEnrichmentHeaders,
    body: EnrichmentModel.updateEventEnrichmentBody,
    response: {
      200: EnrichmentModel.updateEventEnrichmentResponse200,
      400: EnrichmentModel.updateEventEnrichmentResponse400,
      401: EnrichmentModel.updateEventEnrichmentResponse401,
      403: EnrichmentModel.updateEventEnrichmentResponse403,
      404: EnrichmentModel.updateEventEnrichmentResponse404,
      429: EnrichmentModel.updateEventEnrichmentResponse429,
      500: EnrichmentModel.updateEventEnrichmentResponse500,
    },
    detail: {
      tags: ['Event Enrichments'],
      summary: 'Update an Event Enrichment',
      description:
        "Event Enrichments allow you to automatically add contextual data to events as they're ingested, so that relevant information is available throughout the event, alert, and incident lifecycle. By leveraging the Contextual Data Platform (CDP), you can define rules that extract values from events or query enrichment schemas to populate event fields.\n\n<!-- theme: warning -->\n\n> ### Early Access\n> This API is in Early Access and may change at any time. Contact your PagerDuty account team to request access.\n\nUpdate an existing Event Enrichment.\n",
      operationId: 'updateEventEnrichment',
    },
  })
  .delete('/enrichment/event_enrichments/:id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: EnrichmentModel.deleteEventEnrichmentParams,
    headers: EnrichmentModel.deleteEventEnrichmentHeaders,
    response: {
      204: t.Void(),
      401: EnrichmentModel.deleteEventEnrichmentResponse401,
      403: EnrichmentModel.deleteEventEnrichmentResponse403,
      404: EnrichmentModel.deleteEventEnrichmentResponse404,
      429: EnrichmentModel.deleteEventEnrichmentResponse429,
      500: EnrichmentModel.deleteEventEnrichmentResponse500,
    },
    detail: {
      tags: ['Event Enrichments'],
      summary: 'Delete an Event Enrichment',
      description:
        'Event Enrichments allow you to automatically add contextual data to events as they\'re ingested, so that relevant information is available throughout the event, alert, and incident lifecycle. By leveraging the Contextual Data Platform (CDP), you can define rules that extract values from events or query enrichment schemas to populate event fields.\n\n<!-- theme: warning -->\n\n> ### Early Access\n> This API is in Early Access and may change at any time. Contact your PagerDuty account team to request access.\n\nDelete a specific Event Enrichment. The user must have "Delete" privileges for both the Event Enrichment and all of its associated items.\n',
      operationId: 'deleteEventEnrichment',
    },
  })
  .get('/enrichment/event_enrichments/:id/associations', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: EnrichmentModel.listEventEnrichmentAssociationsParams,
    query: EnrichmentModel.listEventEnrichmentAssociationsQuery,
    headers: EnrichmentModel.listEventEnrichmentAssociationsHeaders,
    response: {
      200: EnrichmentModel.listEventEnrichmentAssociationsResponse200,
      401: EnrichmentModel.listEventEnrichmentAssociationsResponse401,
      403: EnrichmentModel.listEventEnrichmentAssociationsResponse403,
      404: EnrichmentModel.listEventEnrichmentAssociationsResponse404,
      429: EnrichmentModel.listEventEnrichmentAssociationsResponse429,
      500: EnrichmentModel.listEventEnrichmentAssociationsResponse500,
    },
    detail: {
      tags: ['Event Enrichments'],
      summary: 'List Event Enrichment associations',
      description:
        "Event Enrichments allow you to automatically add contextual data to events as they're ingested, so that relevant information is available throughout the event, alert, and incident lifecycle. By leveraging the Contextual Data Platform (CDP), you can define rules that extract values from events or query enrichment schemas to populate event fields.\n\nAssociating an Event Orchestration or Service with an Event Enrichment allows for the enrichment to be evaluated when events are ingested for that Event Orchestration or Service\n\n<!-- theme: warning -->\n\n> ### Early Access\n> This API is in Early Access and may change at any time. Contact your PagerDuty account team to request access.\n\nRetrieve all items (Services or Event Orchestrations) associated with an Event Enrichment. If the API key lacks view access to an associated target, that item will not be returned in the results.\n",
      operationId: 'listEventEnrichmentAssociations',
    },
  })
  .post('/enrichment/event_enrichments/:id/associations', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: EnrichmentModel.addEventEnrichmentAssociationsParams,
    headers: EnrichmentModel.addEventEnrichmentAssociationsHeaders,
    body: EnrichmentModel.addEventEnrichmentAssociationsBody,
    response: {
      201: EnrichmentModel.addEventEnrichmentAssociationsResponse201,
      207: EnrichmentModel.addEventEnrichmentAssociationsResponse207,
      400: EnrichmentModel.addEventEnrichmentAssociationsResponse400,
      401: EnrichmentModel.addEventEnrichmentAssociationsResponse401,
      403: EnrichmentModel.addEventEnrichmentAssociationsResponse403,
      404: EnrichmentModel.addEventEnrichmentAssociationsResponse404,
      429: EnrichmentModel.addEventEnrichmentAssociationsResponse429,
      500: EnrichmentModel.addEventEnrichmentAssociationsResponse500,
    },
    detail: {
      tags: ['Event Enrichments'],
      summary: 'Add Event Enrichment associations',
      description:
        "Event Enrichments allow you to automatically add contextual data to events as they're ingested, so that relevant information is available throughout the event, alert, and incident lifecycle. By leveraging the Contextual Data Platform (CDP), you can define rules that extract values from events or query enrichment schemas to populate event fields.\n\nAssociating an Event Orchestration or Service with an Event Enrichment allows for the enrichment to be evaluated when events are ingested for that Event Orchestration or Service\n\n<!-- theme: warning -->\n\n> ### Early Access\n> This API is in Early Access and may change at any time. Contact your PagerDuty account team to request access.\n\nAdd new associations between an Event Enrichment and Services or Event Orchestrations.\n",
      operationId: 'addEventEnrichmentAssociations',
    },
  })
  .delete('/enrichment/event_enrichments/:id/associations', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: EnrichmentModel.deleteEventEnrichmentAssociationsParams,
    headers: EnrichmentModel.deleteEventEnrichmentAssociationsHeaders,
    body: EnrichmentModel.deleteEventEnrichmentAssociationsBody,
    response: {
      200: EnrichmentModel.deleteEventEnrichmentAssociationsResponse200,
      207: EnrichmentModel.deleteEventEnrichmentAssociationsResponse207,
      400: EnrichmentModel.deleteEventEnrichmentAssociationsResponse400,
      401: EnrichmentModel.deleteEventEnrichmentAssociationsResponse401,
      403: EnrichmentModel.deleteEventEnrichmentAssociationsResponse403,
      404: EnrichmentModel.deleteEventEnrichmentAssociationsResponse404,
      429: EnrichmentModel.deleteEventEnrichmentAssociationsResponse429,
      500: EnrichmentModel.deleteEventEnrichmentAssociationsResponse500,
    },
    detail: {
      tags: ['Event Enrichments'],
      summary: 'Delete Event Enrichment associations',
      description:
        "Event Enrichments allow you to automatically add contextual data to events as they're ingested, so that relevant information is available throughout the event, alert, and incident lifecycle. By leveraging the Contextual Data Platform (CDP), you can define rules that extract values from events or query enrichment schemas to populate event fields.\n\nAssociating an Event Orchestration or Service with an Event Enrichment allows for the enrichment to be evaluated when events are ingested for that Event Orchestration or Service\n\n<!-- theme: warning -->\n\n> ### Early Access\n> This API is in Early Access and may change at any time. Contact your PagerDuty account team to request access.\n\nRemove associations between an Event Enrichment and Services or Event Orchestrations.\n",
      operationId: 'deleteEventEnrichmentAssociations',
    },
  })
  .get('/enrichment/event_enrichments/:id/rules', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: EnrichmentModel.getEventEnrichmentRulesParams,
    headers: EnrichmentModel.getEventEnrichmentRulesHeaders,
    response: {
      200: EnrichmentModel.getEventEnrichmentRulesResponse200,
      401: EnrichmentModel.getEventEnrichmentRulesResponse401,
      403: EnrichmentModel.getEventEnrichmentRulesResponse403,
      404: EnrichmentModel.getEventEnrichmentRulesResponse404,
      429: EnrichmentModel.getEventEnrichmentRulesResponse429,
      500: EnrichmentModel.getEventEnrichmentRulesResponse500,
    },
    detail: {
      tags: ['Event Enrichments'],
      summary: 'Get Event Enrichment rules',
      description:
        "Event Enrichments allow you to automatically add contextual data to events as they're ingested, so that relevant information is available throughout the event, alert, and incident lifecycle. By leveraging the Contextual Data Platform (CDP), you can define rules that extract values from events or query enrichment schemas to populate event fields.\n\n<!-- theme: warning -->\n\n> ### Early Access\n> This API is in Early Access and may change at any time. Contact your PagerDuty account team to request access.\n\nGet the rules associated with an Event Enrichment.\n",
      operationId: 'getEventEnrichmentRules',
    },
  })
  .put('/enrichment/event_enrichments/:id/rules', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: EnrichmentModel.updateEventEnrichmentRulesParams,
    headers: EnrichmentModel.updateEventEnrichmentRulesHeaders,
    body: EnrichmentModel.updateEventEnrichmentRulesBody,
    response: {
      200: EnrichmentModel.updateEventEnrichmentRulesResponse200,
      400: EnrichmentModel.updateEventEnrichmentRulesResponse400,
      401: EnrichmentModel.updateEventEnrichmentRulesResponse401,
      403: EnrichmentModel.updateEventEnrichmentRulesResponse403,
      404: EnrichmentModel.updateEventEnrichmentRulesResponse404,
      429: EnrichmentModel.updateEventEnrichmentRulesResponse429,
      500: EnrichmentModel.updateEventEnrichmentRulesResponse500,
    },
    detail: {
      tags: ['Event Enrichments'],
      summary: 'Update Event Enrichment rules',
      description:
        "Event Enrichments allow you to automatically add contextual data to events as they're ingested, so that relevant information is available throughout the event, alert, and incident lifecycle. By leveraging the Contextual Data Platform (CDP), you can define rules that extract values from events or query enrichment schemas to populate event fields.\n\n<!-- theme: warning -->\n\n> ### Early Access\n> This API is in Early Access and may change at any time. Contact your PagerDuty account team to request access.\n\nUpdate the enrichment rules for a specific Event Enrichment. Performs a full replacement of the rules set.\n",
      operationId: 'updateEventEnrichmentRules',
    },
  })
