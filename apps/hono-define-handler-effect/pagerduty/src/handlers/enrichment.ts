import { Hono } from 'hono'
import {
  getEnrichmentIntegrationsServicenowHandler,
  postEnrichmentIntegrationsServicenowHandler,
  getEnrichmentIntegrationsServicenowIntegrationIdHandler,
  deleteEnrichmentIntegrationsServicenowIntegrationIdHandler,
  postEnrichmentIntegrationsServicenowIntegrationIdTablesHandler,
  putEnrichmentIntegrationsServicenowIntegrationIdTablesTableIdHandler,
  deleteEnrichmentIntegrationsServicenowIntegrationIdTablesTableIdHandler,
  postEnrichmentIntegrationsServicenowIntegrationIdTablesTableIdEnableHandler,
  getEnrichmentIntegrationsServicenowIntegrationIdTablesTableIdTestHandler,
  postEnrichmentIntegrationsServicenowCredentialsHandler,
  getEnrichmentIntegrationsServicenowCredentialsCredentialsIdHandler,
  putEnrichmentIntegrationsServicenowCredentialsCredentialsIdHandler,
  deleteEnrichmentIntegrationsServicenowCredentialsCredentialsIdHandler,
  postEnrichmentQueryHandler,
  getEnrichmentSchemasHandler,
  postEnrichmentSchemasHandler,
  getEnrichmentSchemasSchemaIdHandler,
  putEnrichmentSchemasSchemaIdHandler,
  deleteEnrichmentSchemasSchemaIdHandler,
  getEnrichmentSchemasSchemaIdRecordsHandler,
  postEnrichmentSchemasSchemaIdRecordsHandler,
  deleteEnrichmentSchemasSchemaIdRecordsRecordIdHandler,
  getEnrichmentEventEnrichmentsHandler,
  postEnrichmentEventEnrichmentsHandler,
  getEnrichmentEventEnrichmentsDefaultHandler,
  putEnrichmentEventEnrichmentsDefaultHandler,
  getEnrichmentEventEnrichmentsIdHandler,
  putEnrichmentEventEnrichmentsIdHandler,
  deleteEnrichmentEventEnrichmentsIdHandler,
  getEnrichmentEventEnrichmentsIdAssociationsHandler,
  postEnrichmentEventEnrichmentsIdAssociationsHandler,
  deleteEnrichmentEventEnrichmentsIdAssociationsHandler,
  getEnrichmentEventEnrichmentsIdRulesHandler,
  putEnrichmentEventEnrichmentsIdRulesHandler,
} from '../routes'

export const enrichmentHandler = new Hono()
  .get(
    '/enrichment/integrations/servicenow',
    getEnrichmentIntegrationsServicenowHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/enrichment/integrations/servicenow',
    postEnrichmentIntegrationsServicenowHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/enrichment/integrations/servicenow/:integration_id',
    getEnrichmentIntegrationsServicenowIntegrationIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/enrichment/integrations/servicenow/:integration_id',
    deleteEnrichmentIntegrationsServicenowIntegrationIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/enrichment/integrations/servicenow/:integration_id/tables',
    postEnrichmentIntegrationsServicenowIntegrationIdTablesHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/enrichment/integrations/servicenow/:integration_id/tables/:table_id',
    putEnrichmentIntegrationsServicenowIntegrationIdTablesTableIdHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/enrichment/integrations/servicenow/:integration_id/tables/:table_id',
    deleteEnrichmentIntegrationsServicenowIntegrationIdTablesTableIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/enrichment/integrations/servicenow/:integration_id/tables/:table_id/enable',
    postEnrichmentIntegrationsServicenowIntegrationIdTablesTableIdEnableHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/enrichment/integrations/servicenow/:integration_id/tables/:table_id/test',
    getEnrichmentIntegrationsServicenowIntegrationIdTablesTableIdTestHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/enrichment/integrations/servicenow/credentials',
    postEnrichmentIntegrationsServicenowCredentialsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/enrichment/integrations/servicenow/credentials/:credentials_id',
    getEnrichmentIntegrationsServicenowCredentialsCredentialsIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/enrichment/integrations/servicenow/credentials/:credentials_id',
    putEnrichmentIntegrationsServicenowCredentialsCredentialsIdHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/enrichment/integrations/servicenow/credentials/:credentials_id',
    deleteEnrichmentIntegrationsServicenowCredentialsCredentialsIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/enrichment/query',
    postEnrichmentQueryHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/enrichment/schemas',
    getEnrichmentSchemasHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/enrichment/schemas',
    postEnrichmentSchemasHandler(async (c, { query, header, form, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/enrichment/schemas/:schema_id',
    getEnrichmentSchemasSchemaIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/enrichment/schemas/:schema_id',
    putEnrichmentSchemasSchemaIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/enrichment/schemas/:schema_id',
    deleteEnrichmentSchemasSchemaIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/enrichment/schemas/:schema_id/records',
    getEnrichmentSchemasSchemaIdRecordsHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/enrichment/schemas/:schema_id/records',
    postEnrichmentSchemasSchemaIdRecordsHandler(async (c, { param, query, header, form }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/enrichment/schemas/:schema_id/records/:record_id',
    deleteEnrichmentSchemasSchemaIdRecordsRecordIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/enrichment/event_enrichments',
    getEnrichmentEventEnrichmentsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/enrichment/event_enrichments',
    postEnrichmentEventEnrichmentsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/enrichment/event_enrichments/default',
    getEnrichmentEventEnrichmentsDefaultHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/enrichment/event_enrichments/default',
    putEnrichmentEventEnrichmentsDefaultHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/enrichment/event_enrichments/:id',
    getEnrichmentEventEnrichmentsIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/enrichment/event_enrichments/:id',
    putEnrichmentEventEnrichmentsIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/enrichment/event_enrichments/:id',
    deleteEnrichmentEventEnrichmentsIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/enrichment/event_enrichments/:id/associations',
    getEnrichmentEventEnrichmentsIdAssociationsHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/enrichment/event_enrichments/:id/associations',
    postEnrichmentEventEnrichmentsIdAssociationsHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/enrichment/event_enrichments/:id/associations',
    deleteEnrichmentEventEnrichmentsIdAssociationsHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/enrichment/event_enrichments/:id/rules',
    getEnrichmentEventEnrichmentsIdRulesHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/enrichment/event_enrichments/:id/rules',
    putEnrichmentEventEnrichmentsIdRulesHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
